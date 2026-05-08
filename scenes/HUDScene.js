class HUDScene extends Phaser.Scene {
    constructor() { super('HUDScene'); }

    create() {
        /* Score */
        this.scoreText = this.add.text(16, 14, 'SCORE: 0', {
            fontFamily: 'monospace',
            fontSize:   '18px',
            color:      '#00ffee',
        }).setDepth(20);

        /* Sector name */
        this.levelText = this.add.text(400, 14, '', {
            fontFamily: 'monospace',
            fontSize:   '18px',
            color:      '#ffcc00',
        }).setOrigin(0.5, 0).setDepth(20);

        /* Wave counter */
        this.waveText = this.add.text(400, 38, '', {
            fontFamily: 'monospace',
            fontSize:   '13px',
            color:      '#888888',
        }).setOrigin(0.5, 0).setDepth(20);

        /* HP label */
        this.add.text(14, 565, 'HP', {
            fontFamily: 'monospace',
            fontSize:   '14px',
            color:      '#ff4444',
        }).setDepth(20);

        /* Heart sprites */
        this.hearts = [];
        for (let i = 0; i < 5; i++) {
            const h = this.add.image(42 + i * 22, 572, 'heart').setDepth(20);
            this.hearts.push(h);
        }
    }

    update() {
        const s = GS.state;
        this.scoreText.setText('SCORE: ' + s.score);

        const lvl = LEVELS[s.level - 1];
        this.levelText.setText(lvl ? lvl.name : '');
        this.waveText.setText(`WAVE ${s.waveNumber} / ${s.totalWaves}`);

        this.hearts.forEach((h, i) => {
            const alive = i < s.playerHp;
            h.setTint(alive ? 0xff3333 : 0x331111);
            h.setAlpha(alive ? 1 : 0.3);
        });
    }
}
