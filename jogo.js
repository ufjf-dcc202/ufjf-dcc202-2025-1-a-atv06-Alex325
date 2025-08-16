import { getTabuleiro, mover } from "./discos.js";

const jogo = document.querySelector('#jogo');

let origem = null;
let destino = null;

atualizarTabuleiro();

function atualizarTabuleiro() {

    const tabuleiroAntigo = document.querySelector('.tabuleiro');

    if (tabuleiroAntigo) {
        jogo.removeChild(tabuleiroAntigo);
    }

    const tabuleiroModel = getTabuleiro();

    const eTabuleiro = criarTabuleiro();    
    
    for (let i = 0; i < 7; i++) {
        for (let j = 0; j < 7; j++) {
            const pecinha = criarPecinha(tabuleiroModel[i*7 + j], j + 1, i + 1);
            eTabuleiro.append(pecinha);

            if (pecinha.dataset.tipo === '') continue;

            pecinha.addEventListener('click', onClickPecinha);
        }
    }
    
    jogo.append(eTabuleiro);
}

function onClickPecinha(e) {

    const { posicao, tipo } = e.target.dataset;

    if (origem) destino = posicao;

    if (tipo === 'p') {
        origem = posicao;
        destino = null;
    }

    if (!(origem && destino)) return;

    origem = origem.split(',').map(p => Number(p) - 1);
    destino = destino.split(',').map(p => Number(p) - 1);
    

    mover(origem, destino);
    
    origem = null;
    destino = null;

    atualizarTabuleiro();
}


function criarTabuleiro() {
    const tabuleiro = document.createElement('div');
    tabuleiro.classList.add('tabuleiro');

    return tabuleiro;
}

function criarPecinha(tipo, x, y) {
    const novaPecinha = document.createElement('div');
    novaPecinha.classList.add('pecinha');
    novaPecinha.dataset.tipo = tipo;
    novaPecinha.dataset.posicao = [x, y];
    novaPecinha.style.gridColumn = x;
    novaPecinha.style.gridRow = y;

    return novaPecinha;
}