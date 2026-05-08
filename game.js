window.GS = {
    state: {
        playerHp:   5,
        score:      0,
        level:      1,
        waveNumber: 1,
        totalWaves: 2,
    }
};

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#08081a',
    physics: {
        default: 'arcade',
        arcade: { debug: false, gravity: { x: 0, y: 0 } }
    },
    scene: [BootScene, MenuScene, GameScene, HUDScene, LevelCompleteScene, GameOverScene]
};

new Phaser.Game(config);
