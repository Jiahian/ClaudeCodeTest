window.LEVELS = [
    {
        id:          1,
        name:        'SECTOR 1',
        background:  '#08081a',
        gridColor:   '#111133',
        waves: [
            { count: 6,  type: 'grunt',  spawnInterval: 2200 },
            { count: 8,  type: 'grunt',  spawnInterval: 1800 },
        ],
        waveBreak: 3000,
    },
    {
        id:          2,
        name:        'SECTOR 2',
        background:  '#0a1208',
        gridColor:   '#112200',
        waves: [
            { count: 6,  type: 'grunt',  spawnInterval: 1800 },
            { count: 5,  type: 'runner', spawnInterval: 1600 },
            { count: 8,  type: 'grunt',  spawnInterval: 1500, mixed: ['runner'] },
        ],
        waveBreak: 2500,
    },
    {
        id:          3,
        name:        'SECTOR 3',
        background:  '#120808',
        gridColor:   '#220000',
        waves: [
            { count: 8,  type: 'runner', spawnInterval: 1400 },
            { count: 4,  type: 'brute',  spawnInterval: 3000 },
            { count: 10, type: 'runner', spawnInterval: 1200, mixed: ['grunt'] },
        ],
        waveBreak: 2000,
    },
    {
        id:          4,
        name:        'SECTOR 4',
        background:  '#080a14',
        gridColor:   '#000033',
        waves: [
            { count: 10, type: 'grunt',  spawnInterval: 1200 },
            { count: 5,  type: 'brute',  spawnInterval: 2500 },
            { count: 8,  type: 'runner', spawnInterval: 1000 },
            { count: 6,  type: 'brute',  spawnInterval: 2200, mixed: ['runner'] },
        ],
        waveBreak: 1800,
    },
    {
        id:          5,
        name:        'SECTOR 5 — FINAL',
        background:  '#100008',
        gridColor:   '#200014',
        waves: [
            { count: 12, type: 'grunt',  spawnInterval: 1000 },
            { count: 8,  type: 'runner', spawnInterval: 900  },
            { count: 6,  type: 'brute',  spawnInterval: 2000 },
            { count: 10, type: 'runner', spawnInterval: 800,  mixed: ['grunt']  },
            { count: 8,  type: 'brute',  spawnInterval: 1800, mixed: ['runner'] },
        ],
        waveBreak: 1500,
    },
];
