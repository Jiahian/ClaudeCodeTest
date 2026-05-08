class Bullet extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y) {
        super(scene, x, y, 'bullet');
        this.speed  = 540;
        this.damage = 1;
        this.born   = 0;
        this.setActive(false).setVisible(false);
    }

    fire(x, y, angle, time) {
        this.setActive(true).setVisible(true);
        this.body.enable = true;
        this.body.reset(x, y);
        this.setRotation(angle);
        this.born = time;
        this.setVelocity(
            Math.cos(angle) * this.speed,
            Math.sin(angle) * this.speed
        );
    }

    preUpdate(time, delta) {
        super.preUpdate(time, delta);
        if (!this.active) return;

        const expired = time - this.born > 1600;
        const oob = this.x < -60 || this.x > 860 || this.y < -60 || this.y > 660;
        if (expired || oob) {
            this.setActive(false).setVisible(false);
            this.body.stop();
            this.body.enable = false;
        }
    }
}
