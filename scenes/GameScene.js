class GameScene extends Phaser.Scene {
    constructor() { super('GameScene'); }

    /* ── Init ─────────────────────────────────────────────────────── */
    init(data) {
        this.levelNum     = data.level || 1;
        this.score        = data.score || 0;
        this.playerDead   = false;
        this.levelDone    = false;

        GS.state.level      = this.levelNum;
        GS.state.score      = this.score;
        GS.state.playerHp   = 5;
        GS.state.waveNumber = 1;
    }

    /* ── Create ───────────────────────────────────────────────────── */
    create() {
        this.levelData = LEVELS[this.levelNum - 1];
        if (!this.levelData) {
            this.scene.start('GameOverScene', { score: this.score, victory: true });
            return;
        }

        this.drawBackground();

        /* Bullet pool */
        this.bullets = this.physics.add.group({
            classType: Bullet,
            maxSize:   60,
        });

        /* Enemy group (physics for overlap) */
        this.enemies = this.physics.add.group();

        /* Player */
        this.player  = new Player(this, 400, 300);

        /* Input */
        this.cursors = this.input.keyboard.createCursorKeys();
        this.wasd    = this.input.keyboard.addKeys('W,A,S,D');

        /* Collision / overlap */
        this.physics.add.overlap(
            this.bullets, this.enemies,
            this._onBulletHitEnemy, null, this
        );
        this.physics.add.overlap(
            this.player, this.enemies,
            this._onPlayerHitEnemy, null, this
        );

        /* Wave manager state */
        this.waveIndex    = 0;
        this.spawnedCount = 0;
        this.aliveCount   = 0;
        this.spawnTimer   = 0;
        this.wavePaused   = true;   // wait for intro

        GS.state.totalWaves = this.levelData.waves.length;
        GS.state.waveNumber = 1;

        /* Launch HUD as overlay scene */
        this.scene.launch('HUDScene');

        /* Show sector banner (2s), then wave 1 banner (1.2s), then start */
        this._showBanner(this.levelData.name, () => {
            this._showBanner('WAVE 1', () => {
                this.wavePaused = false;
            }, 1200);
        }, 2000);
    }

    /* ── Update loop ──────────────────────────────────────────────── */
    update(time, delta) {
        if (this.playerDead || this.levelDone) return;

        this.player.update(time, delta, this.cursors, this.wasd, this.input.activePointer);

        /* Update enemies (slice to avoid mutation issues if enemy destroys itself) */
        this.enemies.getChildren().slice().forEach(e => {
            if (e.active) e.update(time, delta);
        });

        /* Wave spawning */
        if (!this.wavePaused) {
            const wave = this.levelData.waves[this.waveIndex];
            if (wave && this.spawnedCount < wave.count) {
                this.spawnTimer += delta;
                if (this.spawnTimer >= wave.spawnInterval) {
                    this.spawnTimer = 0;
                    this._spawnEnemy(wave);
                    this.spawnedCount++;
                }
            }

            /* Wave complete? */
            if (this.spawnedCount >= (this.levelData.waves[this.waveIndex]?.count ?? 0)
                && this.aliveCount <= 0) {
                this._advanceWave();
            }
        }
    }

    /* ── Background grid ──────────────────────────────────────────── */
    drawBackground() {
        const ld    = this.levelData || LEVELS[0];
        const bg    = this.add.graphics().setDepth(-2);
        const bgCol = parseInt(ld.background.replace('#', ''), 16);
        const gcCol = parseInt(ld.gridColor.replace('#',  ''), 16);

        bg.fillStyle(bgCol, 1);
        bg.fillRect(0, 0, 800, 600);
        bg.lineStyle(1, gcCol, 0.6);
        for (let x = 0; x <= 800; x += 40) bg.lineBetween(x, 0, x, 600);
        for (let y = 0; y <= 600; y += 40) bg.lineBetween(0, y, 800, y);
    }

    /* ── Enemy spawning ───────────────────────────────────────────── */
    _spawnEnemy(wave) {
        let type = wave.type;
        if (wave.mixed && Math.random() < 0.35) {
            type = wave.mixed[Math.floor(Math.random() * wave.mixed.length)];
        }

        /* Pick edge */
        const edge = Phaser.Math.Between(0, 3);
        let x, y;
        if      (edge === 0) { x = Phaser.Math.Between(20, 780); y = -30;  }
        else if (edge === 1) { x = 830;  y = Phaser.Math.Between(20, 580); }
        else if (edge === 2) { x = Phaser.Math.Between(20, 780); y = 630;  }
        else                 { x = -30;  y = Phaser.Math.Between(20, 580); }

        let enemy;
        if      (type === 'grunt')  enemy = new Grunt(this, x, y);
        else if (type === 'runner') enemy = new Runner(this, x, y);
        else                        enemy = new Brute(this, x, y);

        enemy.player = this.player;
        this.enemies.add(enemy, false); // already added to scene in constructor
        this.aliveCount++;
    }

    /* ── Wave advancement ─────────────────────────────────────────── */
    _advanceWave() {
        if (this.wavePaused) return;
        this.wavePaused = true;
        this.waveIndex++;

        if (this.waveIndex >= this.levelData.waves.length) {
            this._onLevelComplete();
            return;
        }

        this.spawnedCount = 0;
        GS.state.waveNumber = this.waveIndex + 1;

        const waveNum  = this.waveIndex + 1;
        const breakMs  = this.levelData.waveBreak;
        this._showBanner(`WAVE ${waveNum}`, () => {
            this.wavePaused = false;
        }, breakMs);
    }

    /* ── Banner helper ────────────────────────────────────────────── */
    /* totalMs = total display time including fades (default 1400ms) */
    _showBanner(msg, onDone, totalMs) {
        totalMs = totalMs || 1400;
        const holdMs = Math.max(100, totalMs - 560);

        const t = this.add.text(400, 300, msg, {
            fontFamily:      'monospace',
            fontSize:        '52px',
            color:           '#00ffee',
            stroke:          '#003344',
            strokeThickness: 5,
        }).setOrigin(0.5).setAlpha(0).setDepth(30);

        this.tweens.add({
            targets:    t,
            alpha:      1,
            duration:   280,
            yoyo:       true,
            hold:       holdMs,
            onComplete: () => {
                t.destroy();
                if (onDone) onDone();
            },
        });
    }

    /* ── Bullet / muzzle flash ────────────────────────────────────── */
    spawnBullet(x, y, angle) {
        const b = this.bullets.get(x, y);
        if (b) b.fire(x, y, angle, this.time.now);
    }

    spawnMuzzleFlash(x, y, angle) {
        const d  = 22;
        const fx = x + Math.cos(angle) * d;
        const fy = y + Math.sin(angle) * d;
        const sp = this.add.sprite(fx, fy, 'muzzle_flash', 0);
        sp.setRotation(angle).setDepth(15);
        sp.play('muzzle_flash_anim');
        sp.once('animationcomplete', () => sp.destroy());
    }

    /* ── Death particles (tween-based) ───────────────────────────── */
    spawnDeathParticles(x, y, type) {
        const tints  = { grunt: 0xff4400, runner: 0xff8800, brute: 0xaa00ff };
        const color  = tints[type] || 0xffffff;
        const count  = type === 'brute' ? 14 : 7;

        for (let i = 0; i < count; i++) {
            const angle = (i / count) * Math.PI * 2 + Phaser.Math.FloatBetween(-0.4, 0.4);
            const dist  = Phaser.Math.Between(55, 170);
            const r     = this.add.rectangle(x, y, 5, 5, color).setDepth(8);
            this.tweens.add({
                targets:    r,
                x:          x + Math.cos(angle) * dist,
                y:          y + Math.sin(angle) * dist,
                alpha:      0,
                scaleX:     0,
                scaleY:     0,
                duration:   Phaser.Math.Between(280, 480),
                ease:       'Power2',
                onComplete: () => { if (r.scene) r.destroy(); },
            });
        }
    }

    /* ── Score / death callbacks ──────────────────────────────────── */
    onEnemyDeath(enemy) {
        this.aliveCount = Math.max(0, this.aliveCount - 1);
        this.score     += enemy.scoreValue;
        GS.state.score  = this.score;
    }

    onPlayerDeath() {
        if (this.playerDead) return;
        this.playerDead = true;

        this.cameras.main.shake(320, 0.022);
        this.scene.stop('HUDScene');

        this.time.delayedCall(1600, () => {
            this.scene.start('GameOverScene', { score: this.score, victory: false });
        });
    }

    _onLevelComplete() {
        if (this.levelDone) return;
        this.levelDone = true;
        this.scene.stop('HUDScene');

        this.time.delayedCall(600, () => {
            if (this.levelNum >= 5) {
                this.scene.start('GameOverScene', { score: this.score, victory: true });
            } else {
                this.scene.start('LevelCompleteScene', { level: this.levelNum, score: this.score });
            }
        });
    }

    /* ── Overlap callbacks ────────────────────────────────────────── */
    _onBulletHitEnemy(bullet, enemy) {
        if (!bullet.active || !enemy.active) return;
        bullet.setActive(false).setVisible(false);
        bullet.body.stop();
        bullet.body.enable = false;
        enemy.hit(bullet.damage);
    }

    _onPlayerHitEnemy(player, enemy) {
        if (!enemy.active || player.isInvincible) return;
        player.takeDamage(enemy.damage);
    }
}
