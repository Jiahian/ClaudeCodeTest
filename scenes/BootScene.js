class BootScene extends Phaser.Scene {
    constructor() { super('BootScene'); }

    create() {
        createAllTextures(this);

        /* Player walk */
        this.anims.create({
            key:       'player_walk',
            frames:    [{ key: 'player', frame: 0 }, { key: 'player', frame: 1 }],
            frameRate: 8,
            repeat:    -1,
        });

        /* Grunt walk */
        this.anims.create({
            key:       'grunt_walk',
            frames:    [{ key: 'enemy_grunt', frame: 0 }, { key: 'enemy_grunt', frame: 1 }],
            frameRate: 6,
            repeat:    -1,
        });

        /* Runner walk */
        this.anims.create({
            key:       'runner_walk',
            frames:    [{ key: 'enemy_runner', frame: 0 }, { key: 'enemy_runner', frame: 1 }],
            frameRate: 10,
            repeat:    -1,
        });

        /* Brute walk */
        this.anims.create({
            key:       'brute_walk',
            frames:    [{ key: 'enemy_brute', frame: 0 }, { key: 'enemy_brute', frame: 1 }],
            frameRate: 4,
            repeat:    -1,
        });

        /* Muzzle flash (plays once) */
        this.anims.create({
            key:       'muzzle_flash_anim',
            frames:    [
                { key: 'muzzle_flash', frame: 0 },
                { key: 'muzzle_flash', frame: 1 },
                { key: 'muzzle_flash', frame: 2 },
            ],
            frameRate: 30,
            repeat:    0,
        });

        this.scene.start('MenuScene');
    }
}
