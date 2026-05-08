class Enemy extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y, cfg) {
        super(scene, x, y, cfg.texture);
        scene.add.existing(this, true);
        scene.physics.add.existing(this);

        this.hp         = cfg.hp;
        this.baseSpeed  = cfg.speed;
        this.damage     = cfg.damage;
        this.scoreValue = cfg.scoreValue;
        this.type       = cfg.type;
        this.player     = null;

        this.body.setCircle(cfg.bodyRadius, cfg.bodyOffX, cfg.bodyOffY);
        this.setDepth(5);
        this.setOrigin(0.5, 0.5);

        if (cfg.anim) this.anims.play(cfg.anim, true);
    }

    update(time, delta) {
        if (!this.player || !this.active) return;
        this.facePlayer();
        this.move(time, delta);
    }

    facePlayer() {
        const angle = Phaser.Math.Angle.Between(this.x, this.y, this.player.x, this.player.y);
        this.setRotation(angle + Math.PI * 0.5);
    }

    moveTowardPlayer(spd) {
        const angle = Phaser.Math.Angle.Between(this.x, this.y, this.player.x, this.player.y);
        this.setVelocity(Math.cos(angle) * spd, Math.sin(angle) * spd);
    }

    move(time, delta) {
        this.moveTowardPlayer(this.baseSpeed);
    }

    hit(dmg) {
        this.hp -= dmg;
        if (this.hp <= 0) {
            this.die();
            return;
        }
        this.scene.tweens.add({
            targets:  this,
            alpha:    { from: 0.2, to: 1 },
            duration: 90,
            ease:     'Linear',
        });
    }

    die() {
        if (!this.active) return;
        this.setActive(false).setVisible(false);
        this.body.enable = false;
        this.scene.onEnemyDeath(this);
        this.scene.spawnDeathParticles(this.x, this.y, this.type);
        if (this.type === 'brute') {
            this.scene.cameras.main.shake(130, 0.009);
        }
        this.destroy();
    }
}

/* ── Grunt ────────────────────────────────────────────────────── */
class Grunt extends Enemy {
    constructor(scene, x, y) {
        super(scene, x, y, ENEMY_TYPES.grunt);
    }
}

/* ── Runner ───────────────────────────────────────────────────── */
class Runner extends Enemy {
    constructor(scene, x, y) {
        super(scene, x, y, ENEMY_TYPES.runner);
        this.swerveTimer = 0;
        this.swerveDir   = Phaser.Math.RND.pick([-1, 1]);
    }

    move(time, delta) {
        this.swerveTimer += delta;
        if (this.swerveTimer > 1100) {
            this.swerveTimer = 0;
            this.swerveDir  *= -1;
        }
        const base = Phaser.Math.Angle.Between(this.x, this.y, this.player.x, this.player.y);
        const perp = base + Math.PI * 0.5 * this.swerveDir;
        const sway = Math.sin((this.swerveTimer / 1100) * Math.PI) * 80;
        this.setVelocity(
            Math.cos(base) * this.baseSpeed + Math.cos(perp) * sway,
            Math.sin(base) * this.baseSpeed + Math.sin(perp) * sway
        );
    }
}

/* ── Brute ────────────────────────────────────────────────────── */
class Brute extends Enemy {
    constructor(scene, x, y) {
        super(scene, x, y, ENEMY_TYPES.brute);
        this.charging       = false;
        this.chargeTimer    = 0;
        this.chargeCooldown = 0;
    }

    move(time, delta) {
        if (this.charging) {
            this.chargeTimer -= delta;
            if (this.chargeTimer <= 0) {
                this.charging    = false;
                this.chargeCooldown = 2200;
            }
            return;
        }
        if (this.chargeCooldown > 0) this.chargeCooldown -= delta;

        const dist = Phaser.Math.Distance.Between(this.x, this.y, this.player.x, this.player.y);
        if (dist < 160 && this.chargeCooldown <= 0) {
            this.charging    = true;
            this.chargeTimer = 480;
            this.chargeCooldown = 2200;
            const angle = Phaser.Math.Angle.Between(this.x, this.y, this.player.x, this.player.y);
            this.setVelocity(Math.cos(angle) * 420, Math.sin(angle) * 420);
            this.setTint(0xff66ff);
            this.scene.time.delayedCall(300, () => { if (this.active) this.clearTint(); });
        } else {
            this.moveTowardPlayer(this.baseSpeed);
        }
    }
}
