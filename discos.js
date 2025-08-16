const tabuleiro = ['', '', 'p', 'p', 'p', '', '',
                    '', '', 'p', 'p', 'p', '', '',
                    'p', 'p', 'p', 'p', 'p', 'p', 'p',
                    'p', 'p', 'p', 'v', 'p', 'p', 'p',
                    'p', 'p', 'p', 'p', 'p', 'p', 'p',
                    '', '', 'p', 'p', 'p', '', '',
                    '', '', 'p', 'p', 'p', '', '',
                    ];

function distancia(x1, y1, x2, y2) {
    return Math.max(Math.abs(x1 - x2), Math.abs(y1 - y2));
}

function getPecinha(x, y) {
    return tabuleiro[7*y + x];
}

function setPecinha(x, y, v) {
    tabuleiro[7*y + x] = v;
}

export function mover(origem, destino) {    

    const [x1, y1] = origem;
    const [x2, y2] = destino;

    if (getPecinha(x2, y2) === 'p') return;
    if (distancia(x1, y1, x2, y2) !== 2) return;
    if (x1 !== x2 && y1 !== y2) return;

    if (x1 === x2) {
        
        const desl = y2 - y1;

        const pecaEntre = getPecinha(x1, y1 + desl/Math.abs(desl));

        if (pecaEntre === 'v') return;

        setPecinha(x1, y1, 'v');
        setPecinha(x1, y1 + desl/Math.abs(desl), 'v');
        setPecinha(x2, y2, 'p');
    }
    else if (y1 === y2) {
        
        const desl = x2 - x1;

        const pecaEntre = getPecinha(x1 + desl/Math.abs(desl), y1);

        if (pecaEntre === 'v') return;

        setPecinha(x1, y1, 'v');
        setPecinha(x1 + desl/Math.abs(desl), y1, 'v');
        setPecinha(x2, y2, 'p');
    }
}

export function getTabuleiro() {
    return structuredClone(tabuleiro);
}

