class LevelCompleteScene extends Phaser.Scene {
    constructor() { super('LevelCompleteScene'); }

    init(data) {
        this.levelNum = data.level || 1;
        this.score    = data.score  || 0;
    }

    create() {
        this.add.rectangle(400, 300, 800, 600, 0x000000, 0.78);

        /* Expanding ring effect */
        const ring = this.add.graphics();
        this.tweens.add({
            targets:   { r: 0 },
            r:         260,
            duration:  600,
            ease:      'Cubic.Out',
            onUpdate:  (tw, tgt) => {
                ring.clear();
                ring.lineStyle(3, 0x00ff88, 1 - tgt.r / 260);
                ring.strokeCircle(400, 300, tgt.r);
            },
        });

        const banner = this.add.text(400, 220, 'SECTOR CLEAR!', {
            fontFamily:      'monospace',
            fontSize:        '54px',
            color:           '#00ff88',
            stroke:          '#003322',
            strokeThickness: 6,
        }).setOrigin(0.5).setAlpha(0).setDepth(1);

        const scoreText = this.add.text(400, 300, `SCORE: ${this.score}`, {
            fontFamily: 'monospace',
            fontSize:   '28px',
            color:      '#ffcc00',
        }).setOrigin(0.5).setAlpha(0).setDepth(1);

        const nextText = this.add.text(400, 380, '[ NEXT SECTOR ]', {
            fontFamily:      'monospace',
            fontSize:        '34px',
            color:           '#00ffee',
            stroke:          '#003344',
            strokeThickness: 4,
        }).setOrigin(0.5).setAlpha(0).setDepth(1).setInteractive({ useHandCursor: true });

        this.tweens.add({
            targets:  [banner, scoreText, nextText],
            alpha:    1,
            duration: 400,
            delay:    250,
            ease:     'Power2',
        });

        nextText.on('pointerover',  () => nextText.setColor('#ffffff'));
        nextText.on('pointerout',   () => nextText.setColor('#00ffee'));
        nextText.on('pointerdown',  () => this._next());

        this.input.keyboard.once('keydown-ENTER', () => this._next());
        this.input.keyboard.once('keydown-SPACE', () => this._next());
    }

    _next() {
        this.scene.start('GameScene', { level: this.levelNum + 1, score: this.score });
    }
}
