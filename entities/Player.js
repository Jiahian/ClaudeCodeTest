class Player extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y) {
        super(scene, x, y, 'player', 0);
        scene.add.existing(this, true);
        scene.physics.add.existing(this);

        this.hp                  = 5;
        this.maxHp               = 5;
        this.speed               = 160;
        this.fireRate            = 180;
        this.nextFire            = 0;
        this.isInvincible        = false;
        this.invincibleTimer     = 0;
        this.invincibleDuration  = 1200;
        this.aimAngle            = 0;

        this.body.setCollideWorldBounds(true);
        this.body.setCircle(12, 4, 4);
        this.setDepth(10);
        this.setOrigin(0.5, 0.5);

        GS.state.playerHp = this.hp;
    }

    update(time, delta, cursors, wasd, pointer) {
        this.handleMovement(cursors, wasd);
        this.handleAiming(pointer);
        this.handleShooting(time, pointer);
        this.handleInvincibility(delta);
    }

    handleMovement(cursors, wasd) {
        let vx = 0, vy = 0;

        if (cursors.left.isDown  || wasd.A.isDown) vx -= 1;
        if (cursors.right.isDown || wasd.D.isDown) vx += 1;
        if (cursors.up.isDown    || wasd.W.isDown) vy -= 1;
        if (cursors.down.isDown  || wasd.S.isDown) vy += 1;

        const moving = vx !== 0 || vy !== 0;
        if (moving) {
            const len = Math.sqrt(vx * vx + vy * vy);
            this.setVelocity((vx / len) * this.speed, (vy / len) * this.speed);
            this.anims.play('player_walk', true);
        } else {
            this.setVelocity(0, 0);
            this.anims.stop();
            this.setFrame(0);
        }
    }

    handleAiming(pointer) {
        this.aimAngle = Phaser.Math.Angle.Between(this.x, this.y, pointer.worldX, pointer.worldY);
        this.setRotation(this.aimAngle);
    }

    handleShooting(time, pointer) {
        if (pointer.isDown && time > this.nextFire) {
            this.nextFire = time + this.fireRate;
            this.scene.spawnBullet(this.x, this.y, this.aimAngle);
            this.scene.spawnMuzzleFlash(this.x, this.y, this.aimAngle);
            this.scene.cameras.main.shake(25, 0.003);
        }
    }

    handleInvincibility(delta) {
        if (!this.isInvincible) return;
        this.invincibleTimer -= delta;
        this.setAlpha(Math.floor(this.invincibleTimer / 80) % 2 === 0 ? 1 : 0.25);
        if (this.invincibleTimer <= 0) {
            this.isInvincible = false;
            this.setAlpha(1);
        }
    }

    takeDamage(amount) {
        if (this.isInvincible) return;
        this.hp = Math.max(0, this.hp - amount);
        this.isInvincible      = true;
        this.invincibleTimer   = this.invincibleDuration;
        GS.state.playerHp      = this.hp;
        this.scene.cameras.main.shake(80, 0.01);
        if (this.hp <= 0) this.scene.onPlayerDeath();
    }
}
