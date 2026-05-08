class GameOverScene extends Phaser.Scene {
    constructor() { super('GameOverScene'); }

    init(data) {
        this.score   = data.score   || 0;
        this.victory = data.victory || false;
    }

    create() {
        /* Update high score */
        const prev = parseInt(localStorage.getItem('neonsiegeHi') || '0', 10);
        const best = Math.max(prev, this.score);
        if (this.score > prev) localStorage.setItem('neonsiegeHi', this.score);

        this.add.rectangle(400, 300, 800, 600, 0x000000, 0.88);

        /* Main title */
        const title   = this.victory ? 'VICTORY!'  : 'GAME OVER';
        const titleCo = this.victory ? '#ffff00'   : '#ff3333';
        const titleSt = this.victory ? '#555500'   : '#550000';

        this.add.text(400, 170, title, {
            fontFamily:      'monospace',
            fontSize:        '72px',
            color:           titleCo,
            stroke:          titleSt,
            strokeThickness: 7,
        }).setOrigin(0.5).setDepth(1);

        if (this.victory) {
            this.add.text(400, 255, 'All sectors defeated!', {
                fontFamily: 'monospace',
                fontSize:   '20px',
                color:      '#cccc00',
            }).setOrigin(0.5).setDepth(1);
        }

        this.add.text(400, 300, `FINAL SCORE: ${this.score}`, {
            fontFamily: 'monospace',
            fontSize:   '28px',
            color:      '#ffcc00',
        }).setOrigin(0.5).setDepth(1);

        this.add.text(400, 340, `HI-SCORE: ${best}`, {
            fontFamily: 'monospace',
            fontSize:   '18px',
            color:      this.score >= prev && this.score > 0 ? '#00ff88' : '#666666',
        }).setOrigin(0.5).setDepth(1);

        if (this.score > prev && this.score > 0) {
            this.add.text(400, 368, '★ NEW RECORD ★', {
                fontFamily: 'monospace',
                fontSize:   '14px',
                color:      '#00ff88',
            }).setOrigin(0.5).setDepth(1);
        }

        /* Buttons */
        const retryBtn = this.add.text(400, 430, '[ RETRY ]', {
            fontFamily:      'monospace',
            fontSize:        '38px',
            color:           '#00ff88',
            stroke:          '#003322',
            strokeThickness: 4,
        }).setOrigin(0.5).setDepth(1).setInteractive({ useHandCursor: true });

        const menuBtn = this.add.text(400, 494, '[ MENU ]', {
            fontFamily: 'monospace',
            fontSize:   '26px',
            color:      '#007788',
        }).setOrigin(0.5).setDepth(1).setInteractive({ useHandCursor: true });

        retryBtn.on('pointerover',  () => retryBtn.setColor('#ffffff'));
        retryBtn.on('pointerout',   () => retryBtn.setColor('#00ff88'));
        retryBtn.on('pointerdown',  () => {
            this.scene.start('GameScene', { level: 1, score: 0 });
        });

        menuBtn.on('pointerover',  () => menuBtn.setColor('#ffffff'));
        menuBtn.on('pointerout',   () => menuBtn.setColor('#007788'));
        menuBtn.on('pointerdown',  () => this.scene.start('MenuScene'));

        this.input.keyboard.once('keydown-ENTER', () => {
            this.scene.start('GameScene', { level: 1, score: 0 });
        });
    }
}
