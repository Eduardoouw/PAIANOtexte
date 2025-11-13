// === VARIÁVEIS GLOBAIS ===
let context = null;
let baseNoteBuffer = null;
const BASE_NOTE = 'C4';
const BASE_NOTE_FILE_PATH = 'sons/69.ogg'; 
let baseNoteFrequency = 0;
let mainGainNode = null; 

// 🟢 NOVO: Variáveis para Música Automática
let musicPlaybackDelay = 300; // Tempo de espera entre as notas em ms (padrão)
let musicPlaybackTimeout = null;
let isPlayingMusic = false;
let currentMusicIndex = 0;
let isPaused = false; 

// Variáveis de Teclado/Notas (Mantidas)
const notes = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const keyMap = { 
    '1':'C1', '2':'D1', '3':'E1', '4':'F1', '5':'G1', '6':'A1', '7':'B1',
    '8':'C2', '9':'D2', '0':'E2', 'q':'F2', 'w':'G2', 'e':'A2', 'r':'B2', 
    't':'C3', 'y':'D3', 'u':'E3', 'i':'F3', 'o':'G3', 'p':'A3', 'a':'B3', 
    's':'C4', 'd':'D4', 'f':'E4', 'g':'F4', 'h':'G4', 'j':'A4', 'k':'B4', 
    'l':'C5', 'z':'D5', 'x':'E5', 'c':'F5', 'v':'G5', 'b':'A5', 'n':'B5', 
    'm':'C6' 
};
const noteLabelMap = { 
    'C4':'S', 'D4':'D', 'E4':'F', 'F4':'G', 'G4':'H', 'A4':'J', 'B4':'K', 
    'C#4':'W', 'D#4':'E', 'F#4':'T', 'G#4':'Y', 'A#4':'U',
    'C5':'L', 'D5':'Z', 'E5':'X', 'F5':'C', 'G5':'V', 'A5':'B', 'B5':'N',
    'C#5':'Z', 'D#5':'C', 'F#5':'V', 'G#5':'B'
};

let currentSequence = []; // Mantida para o visualizador

// === USUÁRIOS (LOGIN SIMULADO) ===
const USERS = [
    { email: "ana@gmail.com", password: "1234", name: "Ana Silva" },
    { email: "XD@gmail.com", password: "XDXDXD", name: "XD" },
    { email: "lucas@gmail.com", password: "dev2025", name: "Lucas Mendes" },
    { email: "bea@gmail.com", password: "musica123", name: "Beatriz Costa" },
    { email: "rita@gmail.com", password: "12345", name: "Rita Steyer" }
];

// === MÚSICAS PRÉ-CARREGADAS ===
const MUSICAS = [
    { nome: "Música 1 - MINECRAFT", seq: "[IP] - O [QY] - [QEI] -- [IP] - O [QY] - T [IP] - O [QY] - [EI] -- [IP] - O [QY] I T E [IP] - T [QY] - [EI] - [TO] [IP] - O [QYP] E [TS] [IP] - [OS] [QD] - [EOS] P O [IP] - O [QYP] - I [T] -- [QY] - [EI] -- [TO] - P [QI] TO" },
    { nome: "Música 2 - FUR ELISE", seq: "f - D - f - D - f - a - d - s - [6ep] - 0 - e - t - u - p - [3a] - 0 - W - u - O - a - [6s] - 0 - e - u - f - D - f - D - f - a - d - s - [6ep] - 0 - e - t - u - p - [3a] - 0 - W - u - s - a - [6p] - 0 - e - a - s - d - [8f] - w - t - o - g - f - [5d] - w - r - i - f - d - [6s] - 0 - e - u - d - s - [3a] - 0 - u - u - f - u - f - f - x - D - f - D - f - D - f - D - f - D - f - D - f - D - f - D - f - a - d - s - [6p] - 0 - e - t - u - p - [3a] - 0 - W - u - O - a - [6s] - 0 - e - u - f - D - f - D - f - a - d - s - [6p] - 0 - e - t - u - p - [3a] - 0 - W - u - s - a - [6p] - 0 - e - a - s - d - [8f] - w - t - o - g - f - [5d] - w - r - i - f - d - [6s] - 0 - e - u - d - s - [3a] - 0 - u - s - a - [pe6]" },
    { nome: "Música 3 - MINECRAFT 2", seq: "6 - 0 - e - r - T - r - e - 0 - 9 - Q - T - u - T - e - 6 - 0 - e - r - T - r - e - 0 - 9 - Q - T - u - T - e - O - 0 - e - r - T - r - [pe] - 0 - I - Q - T - u - T - e - u - I - O - 0 - e - r - T - r - [ea] - S - [QI] - T - u - T - e - S - f - [h5] - [GQ] - [ed] - [9p] - [7a] - 5 - 7 - 9 - Q - e - [h5] - G - [ed] - [9p] - [7a] - 5 - 7 - 9 - Q - e - p - [6u] - 0 - e - r - T - r - e - 0 - 6 - 0 - e - r - T - u - p - S - | - [7yd] - S - p - [uf] - [IG] - [9yd] - Q - e - T - p - S - [5d] - 7 - S - d - e - G - S - | - r - e - [3r] - % - 7 - 0 - W - 0 - 7 - % - 3 - % - 7 - 0 - W - 0 - 6 - 5 - 7 - 9 - Q - e - Q - 9 - 7 - 6 - (0 - e - T - r - e - 0 - 3 - % - 7 - 0 - W - 3 - % - 7 - 0 - W - d - d - D - d - s - d - o - s - P - o - P - s - s - s - d - s - P - s - d - P - o - o - P - o - P - o - [od] - d - D - d - [so] - P - d - s - d - o - o - P - p - p - d - d - [^P] - p - d - c - ^ - [g@] - d - s - P - s - d - P - [sp] - i - o - i - u - i - d - d - s - d - o - i - i - g - d - s - P - s - d - P - s - i - o - i - u - i - d - d - S - d - J - j - g - o - p - P - P - p - P - d - [spi] - s - P - s - p - [iP] - P - p - P - i - o - o - p - P - P - p - P - d - s - s - s - P - s - P - p - s - P - i - p - s - j - l - z - c - b - d - d - D - d - s - d - o - s - P - o - P - s - s - s - d - s - P - s - d - P - o - o - P - o - P - o - d - d - D - d - s - P - d - s - d - o - o - P - p - p - p - d - d - P - y - i - p - y - i - p - d - i - P - d - g - [^PJ] - J - J - J - J - J - J - J - J - J - J - J - J - J - j - j - k - l - z - x - c - v - b - n - l - z - x - c - v - b - n - l - J - J - -J - J - J - J - J - J - J - J - J - J - J - J - J" },
    { nome: "Música 4 - SUPER MARIO BROS", seq: "h - f - f - f - s - f - h - o - soupa - P - p - o - f - h -j - g - h - f - s - d - a - soupa - P - p - o - f - h - j - g - h - f - s - d - a - h - G - g - D - f - O - p - s - p - s - d - h - G - g - D - f - l - l - l - h - G - g - D - f - O - p - s - p - s - d - D - d - s - h - G - g - D - f - O - p - s - p - s - d - h - G - g - D - f - l - l - l - h - G - g - D - f - O - p - s - p - s - d - [DO] - [id] - [us] - s - s - s - s - d - f - s - p - o - s - s - s - s - d - f - s - s - s - s - d - f - s - p - o - f - f - f - s - f - h - o - soupa - P - p - o - f - h - j - g - h - f - s - d - a - soupa - P - p - o - f - h - j - g - h - f - s - d - a - h - G - g - D - f - O - p - s - p - s - d - h - G - g - D - f - l - l - l - h - G - g - D - f - O - p - s - p - s - d - [DO] - [id] - [us]"},
    { nome: "Música 5 - RUSH E", seq: "u - u - u - u - u - u - u - u - u - u - u - u - u - u - u - u - u - [uf] - [uf ] - [uf0] - [uf0] - [uf0x] - [uf0x] - [uf0x3] - [uf0x3] - 6 - [80] - 3 - [80] - 346 - [80] - 3 - [80] - u - u - u - u - u - u - u - u - u - u - u - u - u - u - u - u - u - i - u - Y - u - p - s - d - d - d - d - d - s - a - d - s - s - s - s - s - a - p - s - a - a - a - a - O - a - P -u - | - u -  u - u - u - u - u - u - u - u - u - u - u - u - u - u - u - u - i - u - Y - u - p - s - f - g - h - | - hgf - hgfd - gfdS - fdpiy - apoiuy -Tuy - u - u - u - u - u - u - u - u - u - u - u - u - u - u - u - u - u - i - u - Y - u - p - s - d - d - d - d - d - s - a - d - s - s - s - s - s - a - p - s - a - a - a - a - O - a - P - u - |u - u - u - u - u - u - u - u - u - u - u - u - u - u - u - u - u - i - u - Y - u - p - s - f - g - h - | - hgf - hgfd - gfdS - fdpiy - apoiuy -Tuy - u - o - I - o - p - a - p - o - a - p - o - i - o - p - | - i - u - Y - u - i - o - i - u - o - i - y - i - p - d - p - i - y - o - I - o - p - a - p - o - p - o - i - u - i - | - s - o - a - p - i - p - u - y - [et] - [pi]"},
    { nome: "Música 6 - CHANGES", seq: "[ua0] - a - a - a - [aT*] - a - a - a - [aW%] - a - a - a - a - a - a - k - k - Z - L - k - J - [uk0] - k - k - k - L - k - J - [kT*] - k - k - k - L - k - J - [kW%]  - k  - k - k - L - k - J - [ka] - k - a - k - [ka] - k - k - [aZ] - L - k - J - [uk0] - k - k - k - L - k - J - [kT*] - k - k - k - L - k - J - [kW%] - k - k - k - L - k - J - [ka] - k - a - k - [ka] - k - k - [aZ] - L - k - J - [u0] - k - k - k - L - Z - L - k - k - [T*] - k - k - k - L - Z - L - k - k - [W%] - k - k - k - L - Z - L - k - k - a - a - a - a - k - k - Z - L - k - J - [uk0] - k - k - k - L - k - J - [kT*] - k - k - k - L - k - J - [kW%] - k - k - k - L - k - J - k - k - k - k - k - k - Z - L - k - J - [uk0] - k - k - k - L - k - J - [kT*] - k - k - k - L - k - J - [kW%] - k - k - k - L - k - J - k - k - k - k - k - k - Z - L - k - J  -[u0] - k - k - k - L - Z - L - k - k - [T*] - k - k - k - L - Z - L - k  -k - [W%] - k - k - k - L - Z - L - k - k - a - a - a - a - a - a - a - a " },
    { nome: "Música 7 - MOONLIGHT SONATA (BETHOVEN)", seq: "[9e] - y - i - e - y - i - e - y - i - e - y - i - | - [8e] - y - i - e - y - i - e - y - i - e - y - i - E - y - i - E - y - i - E - Y - o - E - Y - o - [6e] - T - o - e - y - i - [6e] - y - u - w - T - u - [9q] - e - y - e - y - i - e - y - i - p - e - y - p - | - [*p] - u - o - e - u - o - e - u - o - p - u - o - p - [9p] - y - i - e - y - i - P - y - o - E - y - o - | - [8p] - t - i - e - t - i  - [8o] - t - u - s - u - o - [4i] - t - i - e - t - i - e - t - i - e - t - i - W - t - i - W - t - i - W - t - i - O - t - i - O - O - t - I - O - t - I - O - t - I - O - t - I - O - * - T - i - W - T - i - W - y - i - o - y - i - [8o] - t - Y - w - t - Y - W - t - y - W - t - y - | - [5o] - t - Y - w - t - Y - [wo] - r - y - w - r - y - [8t] - Y - o - t - Y - o - t - u - o - s - u - o - | - S - i - O - [qt] - i - O - W - i - O - [qa] - i - O - [8s] - u - o - t - u - o - t - u - o - s - u - o - | - S - i - O - [qt] - i - O -..."},
];


// === FUNÇÕES DE ÁUDIO E TECLAS (Mantidas) ===

function initializeAudioContext() {
    if (context) return;
    context = new (window.AudioContext || window.webkitAudioContext)();
    mainGainNode = context.createGain();
    mainGainNode.connect(context.destination);
    console.log("AudioContext inicializado e GainNode criado.");
}

function getFrequency(note) {
    const A4 = 440;
    const notesInOctave = 12;
    const noteMap = { 'C': -9, 'C#': -8, 'D': -7, 'D#': -6, 'E': -5, 'F': -4, 'F#': -3, 'G': -2, 'G#': -1, 'A': 0, 'A#': 1, 'B': 2 };

    const noteName = note.slice(0, -1);
    const octave = parseInt(note.slice(-1));

    let halfSteps = (octave - 4) * notesInOctave + noteMap[noteName];

    return A4 * Math.pow(2, halfSteps / notesInOctave);
}

function updateDisplay(note) {
    const freq = getFrequency(note);
    document.getElementById('current-note').textContent = note;
    document.getElementById('current-frequency').textContent = `${freq.toFixed(2)} Hz`;
}

function loadBaseSound() {
    initializeAudioContext();
    if (!context) return Promise.reject("AudioContext não inicializado");

    baseNoteFrequency = getFrequency(BASE_NOTE);
    const localPath = 'sons/69.ogg'; 
    const onlinePath = 'https://cdn.jsdelivr.net/gh/gleitz/midi-js-soundfonts@master/FluidR3_GM/piano-ogg/C4.ogg';

    return fetch(localPath)
        .then(response => {
            if (response.ok) return response.arrayBuffer();
            console.warn("Arquivo local não encontrado. Tentando online...");
            return fetch(onlinePath).then(r => r.arrayBuffer());
        })
        .then(arrayBuffer => context.decodeAudioData(arrayBuffer))
        .then(audioBuffer => {
            baseNoteBuffer = audioBuffer;
            console.log("Som base carregado com sucesso!");
            return audioBuffer;
        })
        .catch(error => {
            console.error("Falha ao carregar som:", error);
            alert("Erro: Não foi possível carregar o som do piano. Verifique o caminho 'sons/69.ogg'.");
            throw error;
        });
}

function playNote(note) {
    if (!context || !baseNoteBuffer || !mainGainNode) {
        initializeAudioContext();
        if (!baseNoteBuffer) {
             loadBaseSound().catch(() => {});
             return;
        }
        return;
    }

    const targetFrequency = getFrequency(note);
    const playbackRate = targetFrequency / baseNoteFrequency;

    const source = context.createBufferSource();
    source.buffer = baseNoteBuffer;
    source.connect(mainGainNode); 
    source.playbackRate.value = playbackRate;
    source.start(0);

    const keyEl = document.querySelector(`[data-note="${note}"]`);
    if (keyEl) {
        keyEl.classList.add('active');
        // Remove a classe 'active' após um breve período para visualização
        setTimeout(() => keyEl.classList.remove('active'), 200); 
    }

    createSpark(keyEl);
}

function playNoteFromChar(char, baseOctave = 4) {
    const allNotes = Object.keys(keyMap).find(k => k === char) ? keyMap[char] : null;

    if (allNotes) {
        playNote(allNotes);
        updateDisplay(allNotes);
    } else {
        // console.warn(`Caractere '${char}' não mapeado ou inválido.`);
    }
}

function renderPiano() {
    const piano = document.getElementById('piano');
    const noteMapWithLabels = Object.fromEntries(
        Object.entries(noteLabelMap).map(([note, label]) => [note, label])
    );
    let whiteIndex = 0;

    piano.innerHTML = '';

    for (let octave = 3; octave <= 6; octave++) {
        for (let i = 0; i < notes.length; i++) {
            const note = notes[i];
            const fullNote = note + octave;

            // Teclas Brancas
            if (!note.includes('#') && octave <= 6) {
                const white = document.createElement('div');
                white.className = 'key white-key';
                white.dataset.note = fullNote;
                white.innerHTML = `<span class="note-label">${noteMapWithLabels[fullNote] || ''}</span>`;
                white.style.left = `${whiteIndex * 36}px`;
                piano.appendChild(white);
                
                // Teclas Pretas
                if (notes[i + 1]?.includes('#') && octave < 6) { 
                    const blackNote = notes[i + 1] + octave;
                    const blackLabel = noteMapWithLabels[blackNote];
                    if (blackLabel) {
                        const black = document.createElement('div');
                        black.className = 'key black-key';
                        black.dataset.note = blackNote;
                        black.innerHTML = `<span class="note-label">${blackLabel}</span>`;
                        black.style.left = `${(whiteIndex * 36) + 24}px`;
                        piano.appendChild(black);
                    }
                }

                whiteIndex++;
            }
        }
    }

    piano.style.width = `${whiteIndex * 36}px`;

    // Adiciona Event Listeners para Mouse
    document.querySelectorAll('.key').forEach(key => {
        key.addEventListener('mousedown', () => {
            playNote(key.dataset.note);
            updateDisplay(key.dataset.note);
        });
    });
}

function createSpark(keyEl) {
    if (!keyEl) return;
    const spark = document.createElement('div');
    spark.className = 'spark-effect';
    spark.style.left = `${keyEl.offsetLeft + keyEl.offsetWidth / 2}px`;
    spark.style.bottom = `${keyEl.offsetHeight + 10}px`; 
    document.getElementById('piano').appendChild(spark); 
    setTimeout(() => spark.remove(), 1000); 
}


// === FUNÇÕES DE CONFIGURAÇÕES (NOVAS) ===

function applyTheme(theme) {
    document.body.className = '';
    if (theme !== 'cyan') { // 'cyan' é o padrão que usa as variáveis root
        document.body.classList.add(`theme-${theme}`);
    }
    // Salva a preferência
    localStorage.setItem('pianoTheme', theme);

    // Atualiza o estado visual no modal
    document.querySelectorAll('.color-option').forEach(btn => {
        btn.classList.remove('active');
    });
    const activeBtn = document.querySelector(`.color-option[data-theme="${theme}"]`);
    if (activeBtn) activeBtn.classList.add('active');
}

function applyBackground(background) {
    const bgSelector = document.getElementById('background-selector');
    if (!bgSelector) return;
    
    if (background === 'none') {
        document.body.style.backgroundImage = 'none';
        document.body.style.backgroundColor = '#1e1e1e'; // Cor sólida
    } else {
        document.body.style.backgroundImage = `url(${background})`;
        document.body.style.backgroundColor = 'transparent';
    }
    localStorage.setItem('pianoBackground', background);
    bgSelector.value = background;
}

function updateSpeed(newSpeed) {
    musicPlaybackDelay = parseInt(newSpeed);
    const speedDisplay = document.getElementById('current-speed');
    if (speedDisplay) speedDisplay.textContent = `${musicPlaybackDelay}ms`;
    localStorage.setItem('pianoSpeed', musicPlaybackDelay);
}

// Inicializa as configurações salvas
function loadSettings() {
    const savedTheme = localStorage.getItem('pianoTheme') || 'cyan';
    const savedBackground = localStorage.getItem('pianoBackground') || 'Partitura.jpg';
    const savedSpeed = localStorage.getItem('pianoSpeed') || 300;

    applyTheme(savedTheme);
    applyBackground(savedBackground);
    
    // Configura o range e a variável de velocidade
    const speedRange = document.getElementById('speed-range');
    if(speedRange) {
        speedRange.value = savedSpeed;
        updateSpeed(savedSpeed);
    }
}


// === FUNÇÕES DE MÚSICA AUTOMÁTICA (ATUALIZADAS COM PAUSE/STOP) ===

function stopMusic() {
    clearTimeout(musicPlaybackTimeout);
    isPlayingMusic = false;
    isPaused = false;
    highlightKeyInSequence(-1); // Remove destaque
    document.getElementById('sequenceReader').style.display = 'none';
    
    // Remove o destaque do item selecionado na lista
    document.querySelectorAll('.music-item').forEach(i => i.classList.remove('selected'));
    currentMusicIndex = 0; // Reinicia a música para a primeira (ou zera a seleção)
    renderMusicList(); // Atualiza a lista para limpar a seleção
}

function pauseMusic() {
    if (isPlayingMusic && !isPaused) {
        clearTimeout(musicPlaybackTimeout);
        isPaused = true;
        console.log('Música Pausada.');
    }
}

function playMusic(index) {
    // Se estiver tocando e apenas pausado, resume.
    if (isPlayingMusic && isPaused) {
        isPaused = false;
        console.log('Música Resumida.');
    } else {
        stopMusic(); // Para qualquer música anterior ou zera se estiver parada.
        currentMusicIndex = index;
    }
    
    const music = MUSICAS[currentMusicIndex];
    if (!music) return;

    isPlayingMusic = true;
    isPaused = false;
    
    let seq = music.seq.split(' ');
    let currentNoteIndex = 0;
    
    // Renderiza a sequência visualmente (apenas se a música estiver começando)
    if (seq.length > 0) {
        updateVisualSequence(seq);
    }

    document.getElementById('sequenceReader').style.display = 'block';

    function playNextNote() {
        if (!isPlayingMusic || isPaused) {
            clearTimeout(musicPlaybackTimeout); 
            return;
        }

        if (currentNoteIndex >= seq.length) {
            stopMusic();
            console.log("Música Terminada.");
            return;
        }

        let note = seq[currentNoteIndex];
        currentNoteIndex++;

        highlightKeyInSequence(currentNoteIndex - 1); // Destaca a nota atual
        
        // 1. Verifica se é uma pausa
        if (note === "-" || note.includes("-")) {
            // A pausa é definida pelo musicPlaybackDelay. Nada para tocar.
        } 
        // 2. Verifica se é um acorde (Ex: [IP])
        else if (note.startsWith('[') && note.endsWith(']')) {
            const notesInChord = note.slice(1, -1).split('');
            notesInChord.forEach(char => playNoteFromChar(char, music.octave));
        } 
        // 3. Verifica se é uma nota simples (Ex: 'f', 'D')
        else if (note.length > 0) {
            playNoteFromChar(note, music.octave);
        }

        musicPlaybackTimeout = setTimeout(playNextNote, musicPlaybackDelay);
    }

    playNextNote();
}


function renderMusicList() {
    const container = document.getElementById('music-list-container');
    if (!container) return;

    container.innerHTML = MUSICAS.map((m, index) => {
        const isSelected = index === currentMusicIndex ? 'selected' : '';
        return `
            <div class="music-item ${isSelected}" data-index="${index}">
                <span class="music-title">${m.nome}</span>
                <i class="fas fa-compact-disc"></i>
            </div>
        `;
    }).join('');

    // Adiciona o listener de seleção
    container.querySelectorAll('.music-item').forEach(item => {
        item.addEventListener('click', () => {
            // Remove a seleção de todos
            container.querySelectorAll('.music-item').forEach(i => i.classList.remove('selected'));
            // Seleciona o item clicado
            item.classList.add('selected');
            currentMusicIndex = parseInt(item.dataset.index);
            // Parar a música atual ao selecionar uma nova
            stopMusic();
            console.log(`Música selecionada: ${MUSICAS[currentMusicIndex].nome}`);
        });
    });
}

function updateVisualSequence(seq) {
    const sequenceTrack = document.getElementById('sequenceTrack');
    if (!sequenceTrack) return;
    
    currentSequence = seq.map(item => {
        let display = item;
        let isBlack = item.length > 1; 
        let isChord = item.startsWith('[');
        if (isChord) { display = 'CHORD'; isBlack = false; }
        if (item.includes('-')) { display = '-'; isBlack = false; isChord = false; }

        return { display, isBlack, isChord };
    });

    sequenceTrack.innerHTML = '';
    currentSequence.forEach((item, i) => {
        const span = document.createElement('span');
        span.className = 'sequence-item';
        span.textContent = item.display;
        if (item.isBlack) span.classList.add('black'); 
        else if (item.isChord) span.classList.add('chord'); 
        else span.classList.add('white');
        span.dataset.index = i;
        sequenceTrack.appendChild(span);
    });

    scrollToCurrentNote(-1);
}

function highlightKeyInSequence(index) {
    const sequenceItems = document.querySelectorAll('.sequence-item');
    sequenceItems.forEach(item => item.classList.remove('playing'));

    if (index >= 0 && index < sequenceItems.length) {
        sequenceItems[index].classList.add('playing');
        scrollToCurrentNote(index);
    }
}

function scrollToCurrentNote(index) {
    const sequenceTrack = document.getElementById('sequenceTrack');
    const sequenceReader = document.getElementById('sequenceReader');
    if (!sequenceTrack || !sequenceReader || index < 0) return;

    const itemWidth = sequenceTrack.querySelector('.sequence-item')?.offsetWidth || 50;
    const itemMargin = 7 * 2; 

    // Calcula o deslocamento necessário para centralizar a nota no pointer
    const scrollAmount = (index * (itemWidth + itemMargin)) - (sequenceReader.offsetWidth / 2) + (itemWidth / 2);

    sequenceTrack.style.transform = `translateX(${-scrollAmount}px)`;
}

// === LOGIN FUNCTIONS (Mantidas) ===

function handleLogin(email, password) {
    const user = USERS.find(u => u.email === email && u.password === password);
    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        document.getElementById('loginModal').classList.remove('open');
        updateUserState();
    } else {
        document.getElementById('loginError').style.display = 'block';
        setTimeout(() => document.getElementById('loginError').style.display = 'none', 3000);
    }
}

function handleLogout() {
    localStorage.removeItem('currentUser');
    updateUserState();
}

function updateUserState() {
    const userInfo = document.getElementById('userInfo');
    const userEmailDisplay = document.getElementById('userEmailDisplay');
    const loginBtn = document.querySelector('.sidebar-menu button[data-modal="loginModal"]');

    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
        const user = JSON.parse(currentUser);
        userInfo.style.display = 'flex';
        userEmailDisplay.textContent = user.email;
        if (loginBtn) {
            loginBtn.innerHTML = '<i class="fas fa-sign-out-alt"></i> Sair';
            loginBtn.dataset.modal = 'logout';
        }
    } else {
        userInfo.style.display = 'none';
        if (loginBtn) {
            loginBtn.innerHTML = '<i class="fas fa-user-circle"></i> Login/Logout';
            loginBtn.dataset.modal = 'loginModal';
        }
    }
}


// === INICIALIZAÇÃO FINAL ===

document.addEventListener('DOMContentLoaded', () => {
    // 1. Inicialização do Piano e Áudio
    renderPiano();
    updateDisplay('C4'); 
    loadBaseSound().catch(() => {}); 

    // 2. Carrega Configurações (Tema, Fundo, Velocidade)
    loadSettings(); 
    renderMusicList();

    // 3. Login/Logout
    updateUserState(); 
    document.getElementById('loginForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        handleLogin(document.getElementById('loginEmail').value, document.getElementById('loginPassword').value);
    });
    document.getElementById('logoutBtn')?.addEventListener('click', handleLogout);

    // 4. Controles de Música Automática (NOVOS LISTENERS)
    document.getElementById('playMusicButton')?.addEventListener('click', () => {
        if (MUSICAS[currentMusicIndex]) {
            playMusic(currentMusicIndex);
        } else {
            alert('Por favor, selecione uma música primeiro no menu Repertório!');
        }
    });

    document.getElementById('pauseMusicButton')?.addEventListener('click', pauseMusic);
    document.getElementById('stopMusicButton')?.addEventListener('click', stopMusic);

    // 5. Listeners do Modal Configurações (NOVOS LISTENERS)
    document.getElementById('theme-selector')?.addEventListener('click', (e) => {
        if (e.target.classList.contains('color-option')) {
            const theme = e.target.dataset.theme;
            applyTheme(theme);
        }
    });

    document.getElementById('background-selector')?.addEventListener('change', (e) => {
        applyBackground(e.target.value);
    });

    document.getElementById('speed-range')?.addEventListener('input', (e) => {
        updateSpeed(e.target.value);
    });

    // 6. Configuração do Sidebar/Modais
    const sidebar = document.getElementById('sidebar');
    const menuButton = document.getElementById('menuButton');
    const closeSidebar = document.getElementById('closeSidebar');
    const sidebarOverlay = document.getElementById('sidebarOverlay');

    menuButton.addEventListener('click', () => {
        sidebar.classList.toggle('open');
        menuButton.classList.toggle('open');
        sidebarOverlay.classList.toggle('open');
    });

    closeSidebar.addEventListener('click', () => {
        sidebar.classList.remove('open');
        menuButton.classList.remove('open');
        sidebarOverlay.classList.remove('open');
    });

    sidebarOverlay.addEventListener('click', () => {
        sidebar.classList.remove('open');
        menuButton.classList.remove('open');
        sidebarOverlay.classList.remove('open');
    });

    document.querySelectorAll('.sidebar-menu button[data-modal]').forEach(btn => {
        btn.addEventListener('click', () => {
            const modalId = btn.dataset.modal;

            if (modalId === 'logout') {
                handleLogout();
                sidebar.classList.remove('open');
                menuButton.classList.remove('open');
                sidebarOverlay.classList.remove('open');
                return;
            }

            document.getElementById(modalId)?.classList.add('open');
            sidebar.classList.remove('open');
            menuButton.classList.remove('open');
            sidebarOverlay.classList.remove('open');
        });
    });

    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) e.target.classList.remove('open');
    });

    // 7. Eventos de Teclado (Mantidos)
    document.addEventListener('keydown', e => {
        const note = keyMap[e.key];
        if (note && !e.repeat) {
            playNote(note);
            updateDisplay(note);
        }
    });
    
    document.addEventListener('keyup', e => {
        const note = keyMap[e.key];
        if (note) {
            const keyEl = document.querySelector(`[data-note="${note}"]`);
            if (keyEl) {
                // Remove a classe 'active' no keyup (embora o timeout já faça isso)
                keyEl.classList.remove('active'); 
            }
        }
    });
});