class MenuScene extends Phaser.Scene {
    constructor() { super('MenuScene'); }

    create() {
        /* Starfield state */
        this.stars = Array.from({ length: 90 }, () => ({
            x:     Phaser.Math.Between(0, 800),
            y:     Phaser.Math.Between(0, 600),
            speed: Phaser.Math.FloatBetween(0.4, 2.0),
            size:  Phaser.Math.Between(1, 3),
        }));
        this.bg = this.add.graphics();

        /* Title */
        this.add.text(400, 140, 'NEON SIEGE', {
            fontFamily: 'monospace',
            fontSize:   '72px',
            color:      '#00ffee',
            stroke:     '#003333',
            strokeThickness: 6,
        }).setOrigin(0.5).setDepth(1);

        this.add.text(400, 215, 'TOP-DOWN SHOOTER', {
            fontFamily: 'monospace',
            fontSize:   '18px',
            color:      '#00aaaa',
        }).setOrigin(0.5).setDepth(1);

        /* High score */
        const hi = localStorage.getItem('neonsiegeHi') || 0;
        this.add.text(400, 258, `HI-SCORE: ${hi}`, {
            fontFamily: 'monospace',
            fontSize:   '17px',
            color:      '#ffaa00',
        }).setOrigin(0.5).setDepth(1);

        /* Play button */
        const playBtn = this.add.text(400, 360, '[ PLAY ]', {
            fontFamily:      'monospace',
            fontSize:        '44px',
            color:           '#00ff88',
            stroke:          '#003322',
            strokeThickness: 5,
        }).setOrigin(0.5).setDepth(1).setInteractive({ useHandCursor: true });

        this.tweens.add({
            targets:  playBtn,
            alpha:    { from: 1, to: 0.25 },
            duration: 650,
            yoyo:     true,
            repeat:   -1,
        });

        playBtn.on('pointerover',  () => { playBtn.setAlpha(1); playBtn.setColor('#ffffff'); });
        playBtn.on('pointerout',   () => { playBtn.setColor('#00ff88'); });
        playBtn.on('pointerdown',  () => this._start());

        /* Controls hint */
        this.add.text(400, 480, 'ARROWS / WASD  ·  MOUSE to aim  ·  CLICK to shoot', {
            fontFamily: 'monospace',
            fontSize:   '13px',
            color:      '#336655',
        }).setOrigin(0.5).setDepth(1);

        this.add.text(400, 504, 'Survive all 5 sectors to win', {
            fontFamily: 'monospace',
            fontSize:   '13px',
            color:      '#225544',
        }).setOrigin(0.5).setDepth(1);

        /* Keyboard shortcut */
        this.input.keyboard.once('keydown-ENTER', () => this._start());
        this.input.keyboard.once('keydown-SPACE', () => this._start());
    }

    _start() {
        GS.state.score = 0;
        GS.state.level = 1;
        this.scene.start('GameScene', { level: 1, score: 0 });
    }

    update() {
        this.bg.clear();
        this.bg.fillStyle(0x08081a, 1);
        this.bg.fillRect(0, 0, 800, 600);
        for (const s of this.stars) {
            s.y += s.speed;
            if (s.y > 600) { s.y = -2; s.x = Phaser.Math.Between(0, 800); }
            this.bg.fillStyle(0xffffff, Math.min(1, s.speed / 2));
            this.bg.fillRect(s.x, s.y, s.size, s.size);
        }
    }
}
