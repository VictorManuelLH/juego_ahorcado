// ============================================================
//  BANCO DE PREGUNTAS  —  Solo términos del Glosario Parcial 2
// ============================================================
const questions = [
    {
        pregunta: "¿Qué hace la instrucción JMP?",
        opciones: [
            "Salta a otra dirección solo si el resultado es cero",
            "Transfiere la ejecución a otra dirección sin evaluar ninguna condición",
            "Llama a un procedimiento y guarda la dirección de retorno"
        ],
        correcta: 1,
        explicacion: "JMP es el salto incondicional: transfiere la ejecución a la dirección indicada sin evaluar ningún flag ni condición.",
        categoria: "Saltos y Control"
    },
    {
        pregunta: "¿Cuándo se ejecuta un salto condicional?",
        opciones: [
            "Siempre, sin importar el estado del procesador",
            "Solo si se cumple una condición basada en los flags del registro de estado",
            "Únicamente cuando el registro CX es distinto de cero"
        ],
        correcta: 1,
        explicacion: "Un salto condicional transfiere el control solo si se cumple la condición especificada según el estado de los flags (ZF, CF, SF, OF).",
        categoria: "Saltos y Control"
    },
    {
        pregunta: "¿Qué condición debe cumplirse para que JE / JZ salte?",
        opciones: [
            "El Carry Flag (CF) debe estar activado",
            "El resultado de la operación anterior debe ser cero (ZF = 1)",
            "El registro CX debe ser igual a cero"
        ],
        correcta: 1,
        explicacion: "JE (Jump if Equal) / JZ (Jump if Zero) salta cuando ZF = 1, es decir, cuando el resultado de la última operación fue cero.",
        categoria: "Saltos y Control"
    },
    {
        pregunta: "¿Qué hace JNE / JNZ?",
        opciones: [
            "Salta si el resultado es igual a cero (ZF = 1)",
            "Salta si el resultado NO es igual a cero (ZF = 0)",
            "Salta si hay desbordamiento aritmético (OF = 1)"
        ],
        correcta: 1,
        explicacion: "JNE (Jump if Not Equal) / JNZ (Jump if Not Zero) salta cuando ZF = 0, es decir, cuando el resultado de la última operación no fue cero.",
        categoria: "Saltos y Control"
    },
    {
        pregunta: "¿Cuál es la diferencia entre JG y JA en ensamblador 8086?",
        opciones: [
            "JG compara con signo (enteros con signo); JA compara sin signo (enteros sin signo)",
            "JG salta si es menor; JA salta si es mayor",
            "JG y JA son exactamente equivalentes, solo difieren en nombre"
        ],
        correcta: 0,
        explicacion: "JG (Jump if Greater) usa comparación con signo; JA (Jump if Above) usa comparación sin signo. Para comparar enteros sin signo siempre se usa JA/JB.",
        categoria: "Saltos y Control"
    },
    {
        pregunta: "¿Qué hace la instrucción CALL?",
        opciones: [
            "Salta incondicionalmente a otra dirección sin guardar nada",
            "Llama a un procedimiento guardando la dirección de retorno en la pila antes de saltar",
            "Decrementa CX y salta si CX ≠ 0"
        ],
        correcta: 1,
        explicacion: "CALL llama a un procedimiento: primero guarda la dirección de retorno en la pila (PUSH IP) y luego salta a la dirección del procedimiento.",
        categoria: "Saltos y Control"
    },
    {
        pregunta: "¿Qué hace la instrucción RET?",
        opciones: [
            "Reinicia el procesador al estado inicial",
            "Recupera la dirección de retorno desde la pila y regresa al punto de llamada",
            "Retorna el valor del registro AX al programa principal"
        ],
        correcta: 1,
        explicacion: "RET (Return) recupera la dirección de retorno guardada por CALL desde la pila (POP IP) y transfiere la ejecución de vuelta al punto de llamada.",
        categoria: "Saltos y Control"
    },
    {
        pregunta: "¿Cómo funciona la instrucción LOOP?",
        opciones: [
            "Ejecuta un bloque mientras el Zero Flag esté activo",
            "Decrementa CX y salta al destino si CX ≠ 0 tras el decremento",
            "Incrementa CX y salta si CX es mayor que cero"
        ],
        correcta: 1,
        explicacion: "LOOP decrementa automáticamente el registro CX; si CX ≠ 0 salta al destino indicado. Es la forma clásica de crear bucles contados en 8086.",
        categoria: "Saltos y Control"
    },
    {
        pregunta: "¿Cuándo salta LOOPE / LOOPZ?",
        opciones: [
            "Cuando CX ≠ 0 y ZF = 0",
            "Cuando CX ≠ 0 y ZF = 1",
            "Cuando CX = 0 sin importar ZF"
        ],
        correcta: 1,
        explicacion: "LOOPE / LOOPZ decrementa CX y salta solo si CX ≠ 0 Y además ZF = 1. Permite bucles que también dependen de una condición de igualdad.",
        categoria: "Saltos y Control"
    },
    {
        pregunta: "¿Qué hace JCXZ?",
        opciones: [
            "Salta si el Carry Flag es cero",
            "Salta si el registro CX es igual a cero",
            "Salta si el Zero Flag y el Carry Flag son ambos cero"
        ],
        correcta: 1,
        explicacion: "JCXZ (Jump if CX is Zero) salta a la dirección indicada si CX = 0. Es útil para evitar ejecutar un bucle LOOP cuando el contador ya es cero.",
        categoria: "Saltos y Control"
    },
    {
        pregunta: "¿Qué son los Flags en el procesador 8086?",
        opciones: [
            "Registros de 16 bits de propósito general como AX y BX",
            "Bits del registro de estado que indican el resultado de operaciones anteriores",
            "Segmentos de memoria usados para almacenar datos temporales"
        ],
        correcta: 1,
        explicacion: "Los Flags son bits dentro del registro FLAGS que indican el resultado de operaciones (cero, acarreo, signo, desbordamiento). Los saltos condicionales los consultan para decidir.",
        categoria: "Flags y Registros"
    },
    {
        pregunta: "¿Cuándo se activa el Zero Flag (ZF)?",
        opciones: [
            "Cuando hay acarreo en la operación aritmética",
            "Cuando el resultado de una operación es exactamente cero",
            "Cuando el resultado es un número negativo"
        ],
        correcta: 1,
        explicacion: "ZF (Zero Flag) se pone a 1 cuando el resultado de la última operación aritmética o lógica es cero. JE/JZ y JNE/JNZ lo consultan para saltar.",
        categoria: "Flags y Registros"
    },
    {
        pregunta: "¿Qué indica el Carry Flag (CF)?",
        opciones: [
            "Que el resultado fue cero",
            "Que el resultado es negativo",
            "Que hubo acarreo o préstamo en una operación aritmética"
        ],
        correcta: 2,
        explicacion: "CF (Carry Flag) se activa cuando hay acarreo (en suma) o préstamo (en resta) fuera del bit más significativo. Es clave en aritmética de precisión múltiple.",
        categoria: "Flags y Registros"
    },
    {
        pregunta: "¿Qué refleja el Sign Flag (SF)?",
        opciones: [
            "Si hubo desbordamiento en la operación",
            "El signo del resultado: 1 si es negativo, 0 si es positivo",
            "Si el resultado es igual al operando fuente"
        ],
        correcta: 1,
        explicacion: "SF (Sign Flag) copia el bit más significativo del resultado. SF = 1 indica resultado negativo; SF = 0 indica resultado positivo o cero.",
        categoria: "Flags y Registros"
    },
    {
        pregunta: "¿Cuándo se activa el Overflow Flag (OF)?",
        opciones: [
            "Cuando hay acarreo más allá del bit más significativo",
            "Cuando el resultado de una operación con signo desborda el rango representable",
            "Cuando el registro CX llega a cero durante un bucle LOOP"
        ],
        correcta: 1,
        explicacion: "OF (Overflow Flag) se activa cuando una operación aritmética con signo produce un resultado fuera del rango válido (ej. sumar dos positivos y obtener un negativo).",
        categoria: "Flags y Registros"
    },
    {
        pregunta: "¿Qué es el registro CS (Code Segment)?",
        opciones: [
            "Registro que apunta al tope actual de la pila",
            "Registro que contiene la dirección base del segmento donde reside el código del programa",
            "Registro contador usado en instrucciones de bucle"
        ],
        correcta: 1,
        explicacion: "CS (Code Segment) contiene la dirección del segmento de código. La dirección física de una instrucción se calcula como (CS × 16) + IP.",
        categoria: "Flags y Registros"
    },
    {
        pregunta: "¿Qué es un procedimiento en ensamblador 8086?",
        opciones: [
            "Una directiva que reserva espacio en el segmento de datos",
            "Un bloque de código reutilizable que se invoca con CALL y retorna con RET",
            "Una constante simbólica definida con EQU"
        ],
        correcta: 1,
        explicacion: "Un procedimiento (o subrutina) es un bloque de código reutilizable. Se llama con CALL (que guarda la dirección de retorno en la pila) y termina con RET.",
        categoria: "Saltos y Control"
    },
    {
        pregunta: "¿Qué es un salto relativo?",
        opciones: [
            "Un salto que siempre transfiere control a la dirección 0000h",
            "Un salto cuyo destino se especifica como un desplazamiento desde la dirección actual",
            "Un salto que depende del valor del registro AX"
        ],
        correcta: 1,
        explicacion: "Un salto relativo codifica el destino como un desplazamiento (offset) respecto a la instrucción siguiente. Esto hace el código reubicable en memoria.",
        categoria: "Saltos y Control"
    },
    {
        pregunta: "¿En qué se diferencia LOOPNE / LOOPNZ de LOOPE / LOOPZ?",
        opciones: [
            "LOOPNE salta cuando CX ≠ 0 y ZF = 0; LOOPE salta cuando CX ≠ 0 y ZF = 1",
            "LOOPNE usa el CF; LOOPE usa el OF",
            "Son idénticas pero LOOPNE trabaja con registros de 32 bits"
        ],
        correcta: 0,
        explicacion: "LOOPNE/LOOPNZ salta si CX ≠ 0 Y ZF = 0 (resultado no cero). LOOPE/LOOPZ salta si CX ≠ 0 Y ZF = 1 (resultado igual a cero). Son condiciones opuestas sobre ZF.",
        categoria: "Saltos y Control"
    },
    {
        pregunta: "¿Qué permite el modo de direccionamiento indexado en el 8086?",
        opciones: [
            "Ejecutar instrucciones fuera del segmento de código actual",
            "Implementar eficientemente arreglos y vectores usando registros índice",
            "Acceder directamente a los puertos de E/S sin instrucciones especiales"
        ],
        correcta: 1,
        explicacion: "El direccionamiento indexado usa registros como SI o DI más un desplazamiento para recorrer arreglos y vectores de forma eficiente.",
        categoria: "Modos de Direccionamiento"
    },
    {
        pregunta: "¿Para qué se usa el registro BP en el direccionamiento de pila?",
        opciones: [
            "Para apuntar al inicio del segmento de código",
            "Para gestionar marcos de pila (stack frames) en llamadas a funciones y variables locales",
            "Para almacenar temporalmente el resultado de operaciones aritméticas"
        ],
        correcta: 1,
        explicacion: "BP (Base Pointer) se usa junto con el segmento de pila SS para crear marcos de pila (stack frames), permitiendo acceder a parámetros y variables locales de funciones.",
        categoria: "Modos de Direccionamiento"
    },
    {
        pregunta: "¿Qué característica mantienen los procesadores x86 modernos respecto al 8086?",
        opciones: [
            "Usan un modelo de memoria completamente diferente sin segmentación",
            "Mantienen compatibilidad con los modos de direccionamiento del 8086, extendidos a 32 y 64 bits",
            "Eliminaron los registros de segmento CS, DS, SS y ES"
        ],
        correcta: 1,
        explicacion: "Los procesadores x86 actuales mantienen compatibilidad hacia atrás con el 8086: los modos de direccionamiento originales siguen disponibles, extendidos a 32 bits (IA-32) y 64 bits (x86-64).",
        categoria: "Modos de Direccionamiento"
    },
    {
        pregunta: "¿Cuál es la instrucción para saltar si el primer operando es MENOR QUE el segundo en comparación con signo?",
        opciones: [
            "JB (Jump if Below)",
            "JL / JNGE (Jump if Less)",
            "JNE (Jump if Not Equal)"
        ],
        correcta: 1,
        explicacion: "JL / JNGE (Jump if Less / Jump if Not Greater or Equal) salta cuando el resultado de una comparación con signo indica que el operando destino es menor que el fuente.",
        categoria: "Saltos y Control"
    }
];

// ============================================================
//  CONSTANTES Y ESTADO
// ============================================================
const HANGMAN_PARTS = ['hm-head','hm-body','hm-left-arm','hm-right-arm','hm-left-leg','hm-right-leg'];
const MAX_ERRORS    = 6;
const TIMER_SECONDS = 20;
const BASE_POINTS   = 10;
const STREAK_BONUS  = 5;   // puntos extra por racha

let currentQuestions = [];
let currentIndex     = 0;
let errors           = 0;
let correctCount     = 0;
let answered         = false;
let shuffledOptions  = [];
let score            = 0;
let streak           = 0;
let bestStreak       = 0;
let timerInterval    = null;
let timeLeft         = TIMER_SECONDS;
let bestScore        = parseInt(localStorage.getItem('ahorcado_bestStreak') || '0');

// Web Audio context (lazy)
let audioCtx = null;
function getAudio() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    return audioCtx;
}

function playTone(freq, type, duration, gainVal = 0.18) {
    try {
        const ctx  = getAudio();
        const osc  = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = type;
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        gain.gain.setValueAtTime(gainVal, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + duration);
    } catch(_) {}
}

function soundCorrect() {
    playTone(523, 'sine', 0.12);
    setTimeout(() => playTone(659, 'sine', 0.15), 80);
    setTimeout(() => playTone(784, 'sine', 0.2),  160);
}
function soundWrong() {
    playTone(220, 'sawtooth', 0.18, 0.12);
    setTimeout(() => playTone(180, 'sawtooth', 0.22, 0.1), 100);
}
function soundTimeout() {
    playTone(330, 'square', 0.1, 0.08);
    setTimeout(() => playTone(294, 'square', 0.1, 0.07), 120);
    setTimeout(() => playTone(247, 'square', 0.2, 0.06), 240);
}
function soundWin() {
    [523,659,784,1047].forEach((f,i) => setTimeout(() => playTone(f,'sine',0.25),i*80));
}
function soundLose() {
    [330,294,247,196].forEach((f,i) => setTimeout(() => playTone(f,'sawtooth',0.3,0.12),i*100));
}

// ============================================================
//  UTILIDADES
// ============================================================
function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

// ============================================================
//  TIMER
// ============================================================
function startTimer() {
    clearInterval(timerInterval);
    timeLeft = TIMER_SECONDS;
    updateTimerUI();

    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerUI();
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            onTimeout();
        }
    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
}

function updateTimerUI() {
    const pct    = (timeLeft / TIMER_SECONDS) * 100;
    const bar    = document.getElementById('timer-bar');
    const label  = document.getElementById('timer-label');
    bar.style.width = pct + '%';
    label.textContent = timeLeft;

    if (timeLeft <= 6) {
        bar.classList.add('urgent');
        label.classList.add('urgent');
    } else {
        bar.classList.remove('urgent');
        label.classList.remove('urgent');
    }
}

function onTimeout() {
    if (answered) return;
    soundTimeout();
    // treat as wrong answer — don't count as a user click
    answered = true;
    errors++;
    streak = 0;
    updateStreakUI();

    revealHangmanPart(errors - 1);
    document.getElementById('errors-text').textContent = `${errors} / ${MAX_ERRORS}`;

    // highlight correct answer
    const q = currentQuestions[currentIndex];
    for (let i = 0; i < 3; i++) {
        const btn = document.getElementById(`opt-${i}`);
        btn.disabled = true;
        if (shuffledOptions[i] === q.correcta) btn.classList.add('correct');
    }

    showExplanation(false, q.explicacion);
    scheduleNextButton();
}

// ============================================================
//  HANGMAN
// ============================================================
function resetHangman() {
    HANGMAN_PARTS.forEach(id => {
        const el = document.getElementById(id);
        el.classList.remove('visible', 'pop');
    });
    document.getElementById('hm-face-sad').classList.remove('visible', 'pop');
}

function revealHangmanPart(index) {
    if (index < HANGMAN_PARTS.length) {
        const el = document.getElementById(HANGMAN_PARTS[index]);
        el.classList.add('visible', 'pop');
    }
    if (index === MAX_ERRORS - 1) {
        setTimeout(() => {
            document.getElementById('hm-face-sad').classList.add('visible', 'pop');
        }, 300);
    }
}

// ============================================================
//  STREAK UI
// ============================================================
function updateStreakUI() {
    const disp  = document.getElementById('streak-display');
    const count = document.getElementById('streak-count');
    count.textContent = streak;
    if (streak > 0) {
        disp.classList.remove('pop');
        void disp.offsetWidth;
        disp.classList.add('pop');
    }
}

function computePoints() {
    // Base + bonus por racha + bonus por tiempo restante
    const timeBonus = Math.floor(timeLeft * 0.5);
    const streakBonus = streak > 0 ? (streak - 1) * STREAK_BONUS : 0;
    return BASE_POINTS + timeBonus + streakBonus;
}

// ============================================================
//  FLUJO PRINCIPAL
// ============================================================
function startGame() {
    currentQuestions = shuffle(questions);
    currentIndex     = 0;
    errors           = 0;
    correctCount     = 0;
    score            = 0;
    streak           = 0;

    showScreen('game-screen');
    resetHangman();
    updateStreakUI();
    loadQuestion();

    // Actualizar banner de mejor racha en pantalla de inicio
    if (bestScore > 0) {
        document.getElementById('best-score-banner').style.display = 'flex';
        document.getElementById('best-score-val').textContent = bestScore;
    }
}

function loadQuestion() {
    answered = false;
    const q  = currentQuestions[currentIndex];

    document.getElementById('progress-text').textContent = `${currentIndex + 1} / ${currentQuestions.length}`;
    document.getElementById('errors-text').textContent   = `${errors} / ${MAX_ERRORS}`;

    document.getElementById('category-tag').textContent = q.categoria;
    document.getElementById('question-text').textContent = q.pregunta;

    // Calcular puntos potenciales
    const pot = BASE_POINTS + Math.floor(TIMER_SECONDS * 0.5) + (streak > 0 ? streak * STREAK_BONUS : 0);
    document.getElementById('points-tag').textContent = `+${pot} pts`;

    shuffledOptions = shuffle([0, 1, 2]);

    for (let i = 0; i < 3; i++) {
        const btn = document.getElementById(`opt-${i}`);
        btn.textContent = q.opciones[shuffledOptions[i]];
        btn.disabled    = false;
        btn.className   = 'btn-option';
    }

    const exp = document.getElementById('explanation');
    exp.className = 'explanation';

    const btnNext = document.getElementById('btn-next');
    btnNext.classList.remove('show');
    btnNext.textContent = 'Siguiente ';
    const arrow = document.createElement('span');
    arrow.className = 'btn-next-arrow';
    arrow.textContent = '→';
    btnNext.appendChild(arrow);

    startTimer();
}

function answer(btnIndex) {
    if (answered) return;
    answered = true;
    stopTimer();

    const q = currentQuestions[currentIndex];
    const selectedOriginalIndex = shuffledOptions[btnIndex];
    const isCorrect = selectedOriginalIndex === q.correcta;

    for (let i = 0; i < 3; i++) {
        document.getElementById(`opt-${i}`).disabled = true;
    }

    const clickedBtn = document.getElementById(`opt-${btnIndex}`);

    if (isCorrect) {
        const pts = computePoints();
        score += pts;
        correctCount++;
        streak++;
        if (streak > bestStreak) bestStreak = streak;
        if (streak > bestScore) {
            bestScore = streak;
            localStorage.setItem('ahorcado_bestStreak', bestScore);
        }
        clickedBtn.classList.add('correct');
        soundCorrect();
    } else {
        errors++;
        streak = 0;
        clickedBtn.classList.add('incorrect');
        revealHangmanPart(errors - 1);
        soundWrong();
        // Mostrar la correcta
        for (let i = 0; i < 3; i++) {
            if (shuffledOptions[i] === q.correcta) {
                document.getElementById(`opt-${i}`).classList.add('correct');
                break;
            }
        }
    }

    updateStreakUI();
    document.getElementById('errors-text').textContent = `${errors} / ${MAX_ERRORS}`;
    showExplanation(isCorrect, q.explicacion);
    scheduleNextButton();
}

function showExplanation(isCorrect, text) {
    const exp    = document.getElementById('explanation');
    const header = document.getElementById('explanation-header');
    const textEl = document.getElementById('explanation-text');

    exp.classList.remove('correct-exp','incorrect-exp');

    if (isCorrect) {
        exp.classList.add('correct-exp');
        header.textContent = '✓ ¡Correcto!';
    } else {
        exp.classList.add('incorrect-exp');
        header.textContent = '✗ Incorrecto';
    }
    textEl.textContent = text;

    requestAnimationFrame(() => exp.classList.add('show'));
}

function scheduleNextButton() {
    const isLast     = currentIndex >= currentQuestions.length - 1;
    const isGameOver = errors >= MAX_ERRORS;

    const btnNext = document.getElementById('btn-next');

    // Replace with fresh button to avoid arrow duplication
    btnNext.innerHTML = '';
    const label = document.createElement('span');
    label.textContent = (isGameOver || isLast) ? 'Ver resultados ' : 'Siguiente ';
    const arrow = document.createElement('span');
    arrow.className   = 'btn-next-arrow';
    arrow.textContent = '→';
    btnNext.appendChild(label);
    btnNext.appendChild(arrow);

    setTimeout(() => btnNext.classList.add('show'), 350);
}

function nextQuestion() {
    const isGameOver = errors >= MAX_ERRORS;
    const isLast     = currentIndex >= currentQuestions.length - 1;

    if (isGameOver || isLast) {
        showResults();
    } else {
        // Animate card transition
        const card = document.getElementById('question-card');
        card.classList.add('slide-out');
        setTimeout(() => {
            card.classList.remove('slide-out');
            currentIndex++;
            loadQuestion();
            card.classList.add('slide-in');
            setTimeout(() => card.classList.remove('slide-in'), 300);
        }, 250);
    }
}

function showResults() {
    stopTimer();
    showScreen('results-screen');

    const won         = errors < MAX_ERRORS;
    const levelReached = currentIndex + 1;

    document.getElementById('correct-count').textContent  = correctCount;
    document.getElementById('incorrect-count').textContent = errors;
    document.getElementById('score-display').textContent   = score;
    document.getElementById('level-reached').textContent   = levelReached;

    const titleEl = document.getElementById('results-title');
    const iconEl  = document.getElementById('results-icon');
    const msgEl   = document.getElementById('results-message');
    const streakEl = document.getElementById('best-streak-result');

    titleEl.className = 'results-title';

    if (won) {
        soundWin();
        iconEl.textContent = '🎉';
        titleEl.textContent = '¡Ganaste!';
        titleEl.classList.add('win');
        if (errors === 0)        msgEl.textContent = '¡Perfecto! Ningún error. Eres un experto en informática.';
        else if (errors <= 2)    msgEl.textContent = '¡Excelente! Completaste el reto con muy pocos errores.';
        else                     msgEl.textContent = '¡Lo lograste! Sobreviviste al ahorcado por poco.';
    } else {
        soundLose();
        iconEl.textContent = '💀';
        titleEl.textContent = '¡Perdiste!';
        titleEl.classList.add('lose');
        msgEl.textContent = `El ahorcado se completó en el nivel ${levelReached}. ¡Inténtalo de nuevo!`;
    }

    // Mostrar mejor racha de esta partida
    if (bestStreak >= 3) {
        streakEl.textContent = `🔥 Mejor racha esta partida: ${bestStreak} correctas seguidas`;
    } else {
        streakEl.textContent = '';
    }
}
