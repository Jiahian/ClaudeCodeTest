/* ── Pixel-art helpers ─────────────────────────────────────────────────────── */

function _px(scene, key, data, scale) {
    const rows = data.length, cols = data[0].length;
    const cv = document.createElement('canvas');
    cv.width  = cols * scale;
    cv.height = rows * scale;
    const ctx = cv.getContext('2d');
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (!data[r][c]) continue;
            ctx.fillStyle = data[r][c];
            ctx.fillRect(c * scale, r * scale, scale, scale);
        }
    }
    scene.textures.addCanvas(key, cv);
}

function _sheet(scene, key, frames, scale) {
    const rows = frames[0].length, cols = frames[0][0].length;
    const fw = cols * scale, fh = rows * scale;
    const cv = document.createElement('canvas');
    cv.width  = fw * frames.length;
    cv.height = fh;
    const ctx = cv.getContext('2d');

    frames.forEach((fd, fi) => {
        const ox = fi * fw;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                if (!fd[r][c]) continue;
                ctx.fillStyle = fd[r][c];
                ctx.fillRect(ox + c * scale, r * scale, scale, scale);
            }
        }
    });

    const tex = scene.textures.addCanvas(key, cv);
    for (let i = 0; i < frames.length; i++) {
        tex.add(i, 0, i * fw, 0, fw, fh);
    }
}

/* ── Sprite data ───────────────────────────────────────────────────────────── */

const _  = null;

/* Player — 8×8, scale 4 → 32×32, gun pointing right */
const T = '#00ddcc', D = '#009988', W = '#ccffff', G = '#aaaaaa';
const PLAYER_F = [
    [
        [_,_,T,T,T,T,_,_],
        [_,T,D,D,D,D,T,_],
        [T,D,D,W,W,D,D,G],
        [T,D,W,W,W,W,D,G],
        [T,D,D,W,W,D,D,G],
        [_,T,D,D,D,D,T,_],
        [_,_,T,T,T,T,_,_],
        [_,_,_,_,_,_,_,_],
    ],
    [
        [_,_,D,D,D,D,_,_],
        [_,D,T,T,T,T,D,_],
        [D,T,T,W,W,T,T,G],
        [D,T,W,W,W,W,T,G],
        [D,T,T,W,W,T,T,G],
        [_,D,T,T,T,T,D,_],
        [_,_,D,D,D,D,_,_],
        [_,_,_,_,_,_,_,_],
    ],
];

/* Grunt — 8×8, scale 3 → 24×24 */
const gB = '#3a2008', gR = '#7a4020', gH = '#b06030', gE = '#ff3300';
const GRUNT_F = [
    [
        [_,  gB, gB, gB, gB, gB, gB, _],
        [gB, gR, gR, gR, gR, gR, gR, gB],
        [gB, gR, gE, gH, gH, gE, gR, gB],
        [gB, gR, gH, gR, gR, gH, gR, gB],
        [gB, gR, gH, gH, gH, gH, gR, gB],
        [gB, gR, gR, gH, gH, gR, gR, gB],
        [_,  gB, gB, gB, gB, gB, gB, _],
        [_,  _,  _,  _,  _,  _,  _,  _],
    ],
    [
        [_,  gB, gB, gB, gB, gB, gB, _],
        [gB, gR, gR, gR, gR, gR, gR, gB],
        [gB, gR, gH, gE, gE, gH, gR, gB],
        [gB, gR, gR, gH, gH, gR, gR, gB],
        [gB, gR, gH, gH, gH, gH, gR, gB],
        [gB, gR, gR, gR, gR, gR, gR, gB],
        [_,  gB, gB, gB, gB, gB, gB, _],
        [_,  _,  _,  _,  _,  _,  _,  _],
    ],
];

/* Runner — 6×8, scale 3 → 18×24 */
const rO = '#ff5500', rY = '#ffaa00', rD = '#cc3300', rW = '#ffffff';
const RUNNER_F = [
    [
        [_,  rO, rO, rO, rO, _],
        [rO, rY, rW, rW, rY, rO],
        [rO, rO, rO, rO, rO, rO],
        [_,  rO, rY, rY, rO, _],
        [_,  rO, rO, rO, rO, _],
        [_,  rD, rO, rO, rD, _],
        [_,  _,  rD, rD, _,  _],
        [_,  _,  _,  _,  _,  _],
    ],
    [
        [_,  rO, rO, rO, rO, _],
        [rO, rY, rW, rW, rY, rO],
        [rO, rO, rO, rO, rO, rO],
        [_,  rO, rO, rO, rO, _],
        [_,  rD, rO, rO, rD, _],
        [_,  rO, rY, rY, rO, _],
        [_,  _,  rD, rD, _,  _],
        [_,  _,  _,  _,  _,  _],
    ],
];

/* Brute — 10×10, scale 3 → 30×30 */
const bP = '#1a0030', bV = '#5500aa', bM = '#9933dd', bC = '#cc44ff', bE = '#ff00aa';
const BRUTE_F = [
    [
        [_,  _,  bP, bP, bP, bP, bP, bP, _,  _],
        [_,  bP, bV, bV, bV, bV, bV, bV, bP, _],
        [bP, bV, bV, bM, bM, bM, bM, bV, bV, bP],
        [bP, bV, bM, bC, bE, bC, bC, bE, bM, bP],
        [bP, bV, bM, bC, bC, bC, bC, bC, bM, bP],
        [bP, bV, bM, bC, bC, bC, bC, bC, bM, bP],
        [bP, bV, bM, bC, bE, bC, bC, bE, bM, bP],
        [bP, bV, bV, bM, bM, bM, bM, bV, bV, bP],
        [_,  bP, bV, bV, bV, bV, bV, bV, bP, _],
        [_,  _,  bP, bP, bP, bP, bP, bP, _,  _],
    ],
    [
        [_,  _,  bP, bP, bP, bP, bP, bP, _,  _],
        [_,  bP, bV, bV, bV, bV, bV, bV, bP, _],
        [bP, bV, bM, bM, bM, bM, bM, bM, bV, bP],
        [bP, bV, bM, bC, bC, bC, bC, bC, bM, bP],
        [bP, bV, bM, bC, bE, bE, bE, bC, bM, bP],
        [bP, bV, bM, bC, bC, bC, bC, bC, bM, bP],
        [bP, bV, bM, bC, bE, bE, bE, bC, bM, bP],
        [bP, bV, bM, bM, bM, bM, bM, bM, bV, bP],
        [_,  bP, bV, bV, bV, bV, bV, bV, bP, _],
        [_,  _,  bP, bP, bP, bP, bP, bP, _,  _],
    ],
];

/* Bullet — 4×4, scale 2 → 8×8 */
const bY = '#ffff44', bW = '#ffffff';
const BULLET = [
    [_, bW, bW, _],
    [bW, bY, bY, bW],
    [bW, bY, bY, bW],
    [_, bW, bW, _],
];

/* Muzzle flash — 6×6, 3 frames, scale 2 → 12×12 */
const mW = '#ffffff', mY = '#ffff00', mO = '#ff8800';
const MFLASH_F = [
    [
        [_,  mW, mW, mW, mW, _],
        [mW, mW, mY, mY, mW, mW],
        [mW, mY, mY, mY, mY, mW],
        [mW, mY, mY, mY, mY, mW],
        [mW, mW, mY, mY, mW, mW],
        [_,  mW, mW, mW, mW, _],
    ],
    [
        [_,  _,  mY, mY, _,  _],
        [_,  mY, mO, mO, mY, _],
        [mY, mO, mY, mY, mO, mY],
        [mY, mO, mY, mY, mO, mY],
        [_,  mY, mO, mO, mY, _],
        [_,  _,  mY, mY, _,  _],
    ],
    [
        [_,  _,  _,  _,  _,  _],
        [_,  _,  mY, mY, _,  _],
        [_,  mY, _,  _,  mY, _],
        [_,  mY, _,  _,  mY, _],
        [_,  _,  mY, mY, _,  _],
        [_,  _,  _,  _,  _,  _],
    ],
];

/* Heart — 8×8, scale 2 → 16×16 */
const hR = '#ff3333', hD = '#cc0000';
const HEART = [
    [_,  hR, hR, _,  _,  hR, hR, _],
    [hR, hD, hD, hR, hR, hD, hD, hR],
    [hR, hD, hD, hD, hD, hD, hD, hR],
    [hR, hD, hD, hD, hD, hD, hD, hR],
    [_,  hR, hD, hD, hD, hD, hR, _],
    [_,  _,  hR, hD, hD, hR, _,  _],
    [_,  _,  _,  hR, hR, _,  _,  _],
    [_,  _,  _,  _,  _,  _,  _,  _],
];

/* Particle — 3×3, scale 2 → 6×6 */
const PARTICLE = [
    ['#ffffff', '#ffffff', '#ffffff'],
    ['#ffffff', '#ffffff', '#ffffff'],
    ['#ffffff', '#ffffff', '#ffffff'],
];

/* ── Public: called from BootScene ─────────────────────────────────────────── */
window.createAllTextures = function (scene) {
    _sheet(scene, 'player',       PLAYER_F,  4);
    _sheet(scene, 'enemy_grunt',  GRUNT_F,   3);
    _sheet(scene, 'enemy_runner', RUNNER_F,  3);
    _sheet(scene, 'enemy_brute',  BRUTE_F,   3);
    _sheet(scene, 'muzzle_flash', MFLASH_F,  2);
    _px(scene, 'bullet',    BULLET,   2);
    _px(scene, 'heart',     HEART,    2);
    _px(scene, 'particle',  PARTICLE, 2);
};
