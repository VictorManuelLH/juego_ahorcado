const questions = [
    {
        pregunta: "¿Qué es la ALU (Unidad Aritmético-Lógica)?",
        opciones: [
            "Componente del procesador que ejecuta operaciones aritméticas y lógicas",
            "Unidad que gestiona la comunicación con memoria y dispositivos de E/S",
            "Registro que almacena la dirección base de un segmento"
        ],
        correcta: 0,
        explicacion: "La ALU (Unidad Aritmético-Lógica) es el componente del procesador encargado de realizar todas las operaciones aritméticas (suma, resta, etc.) y lógicas (AND, OR, NOT, etc.).",
        categoria: "Arquitectura 8086"
    },
    {
        pregunta: "¿Qué función cumple la BIU (Bus Interface Unit) en el 8086?",
        opciones: [
            "Decodifica y ejecuta las instrucciones del programa",
            "Gestiona la comunicación con memoria y dispositivos de E/S",
            "Realiza operaciones de coma flotante"
        ],
        correcta: 1,
        explicacion: "La BIU (Bus Interface Unit) es la unidad del 8086 responsable de gestionar toda la comunicación entre el procesador, la memoria y los dispositivos de entrada/salida.",
        categoria: "Arquitectura 8086"
    },
    {
        pregunta: "¿Qué caracteriza a la arquitectura híbrida del 8086?",
        opciones: [
            "Solo utiliza registros de propósito general",
            "Combina características de máquinas de acumulador y de registros de propósito general",
            "Funciona exclusivamente en modo protegido"
        ],
        correcta: 1,
        explicacion: "La arquitectura híbrida del 8086 combina características de máquinas de acumulador (donde un registro principal acumula resultados) y de registros de propósito general.",
        categoria: "Arquitectura 8086"
    },
    {
        pregunta: "¿Qué es Big Endian?",
        opciones: [
            "Formato donde el byte menos significativo se almacena en la dirección más baja",
            "Formato donde el byte más significativo se guarda en la dirección más baja",
            "Orden en que se ejecutan las instrucciones del procesador"
        ],
        correcta: 1,
        explicacion: "Big Endian es un formato de almacenamiento donde el byte más significativo (MSB) se guarda en la dirección de memoria más baja. Es el opuesto a Little Endian.",
        categoria: "Memoria y Datos"
    },
    {
        pregunta: "¿Qué es un BYTE?",
        opciones: [
            "Unidad de 16 bits en arquitectura x86",
            "Unidad básica de memoria de 8 bits, mínima direccionable",
            "Unidad de 32 bits también llamada Double Word"
        ],
        correcta: 1,
        explicacion: "Un BYTE es la unidad básica de memoria compuesta por 8 bits. Es la unidad mínima direccionable en la mayoría de las arquitecturas de computadoras.",
        categoria: "Memoria y Datos"
    },
    {
        pregunta: "¿Qué hace un compilador?",
        opciones: [
            "Traduce y ejecuta código línea por línea sin generar ejecutable",
            "Convierte todo el código fuente a código máquina antes de la ejecución",
            "Convierte código ensamblador a código máquina únicamente"
        ],
        correcta: 1,
        explicacion: "Un compilador es un traductor que convierte todo el código fuente a código máquina antes de la ejecución, generando un archivo ejecutable independiente.",
        categoria: "Traductores"
    },
    {
        pregunta: "¿Qué es una directiva en lenguaje ensamblador?",
        opciones: [
            "Un comando ejecutable por la CPU como MOV o ADD",
            "Una pseudoinstrucción para el ensamblador que no genera código ejecutable",
            "Un identificador que marca una posición en el código"
        ],
        correcta: 1,
        explicacion: "Una directiva es una pseudoinstrucción dirigida al ensamblador (no a la CPU). No genera código ejecutable, sino que guía al ensamblador. Ejemplos: .DATA, DB, ORG.",
        categoria: "Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Qué es el Endianness?",
        opciones: [
            "El orden en que se almacenan los bytes de un dato multibyte en memoria",
            "La velocidad de acceso a la memoria principal",
            "El tamaño máximo de un registro del procesador"
        ],
        correcta: 0,
        explicacion: "Endianness se refiere al orden en que se almacenan los bytes de un dato multibyte en memoria. Los dos formatos principales son Big Endian y Little Endian.",
        categoria: "Memoria y Datos"
    },
    {
        pregunta: "¿Qué es EMU8086?",
        opciones: [
            "Un coprocesador matemático para operaciones de coma flotante",
            "Un sistema operativo basado en el procesador 8086",
            "Un emulador y entorno de desarrollo para el procesador Intel 8086"
        ],
        correcta: 2,
        explicacion: "EMU8086 es un emulador y entorno de desarrollo integrado (IDE) que permite escribir, depurar y ejecutar programas en lenguaje ensamblador para el procesador Intel 8086.",
        categoria: "Herramientas"
    },
    {
        pregunta: "¿Para qué sirve la directiva EQU?",
        opciones: [
            "Para duplicar valores en memoria",
            "Para definir constantes simbólicas que no ocupan memoria",
            "Para establecer la dirección de inicio del código"
        ],
        correcta: 1,
        explicacion: "La directiva EQU permite definir constantes simbólicas que no ocupan espacio en memoria. Son reemplazadas por su valor durante el ensamblado.",
        categoria: "Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Qué es una etiqueta en ensamblador?",
        opciones: [
            "Un comando ejecutable por la CPU",
            "Una constante numérica definida con EQU",
            "Un identificador que marca una posición en el código"
        ],
        correcta: 2,
        explicacion: "Una etiqueta es un identificador que marca una posición específica en el código, como 'inicio:'. Se usa para referirse a direcciones de memoria en saltos y llamadas.",
        categoria: "Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Qué es el registro FLAGS?",
        opciones: [
            "Un registro de 16 bits que indica el estado del procesador (ZF, CF, SF, OF, etc.)",
            "Un registro que contiene la próxima instrucción a ejecutar",
            "Un registro que almacena la dirección base del segmento de datos"
        ],
        correcta: 0,
        explicacion: "FLAGS es un registro de 16 bits que contiene banderas que indican el estado del procesador tras ejecutar operaciones, incluyendo Zero Flag (ZF), Carry Flag (CF), Sign Flag (SF) y Overflow Flag (OF).",
        categoria: "Registros"
    },
    {
        pregunta: "¿Qué es una instrucción en el contexto del 8086?",
        opciones: [
            "Una directiva que organiza los segmentos de memoria",
            "Un comando ejecutable por la CPU, como MOV, ADD o JMP",
            "Un comentario que documenta el código fuente"
        ],
        correcta: 1,
        explicacion: "Una instrucción es un comando ejecutable directamente por la CPU. Ejemplos comunes son MOV (mover datos), ADD (sumar) y JMP (saltar a otra dirección).",
        categoria: "Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Qué es INT 21h?",
        opciones: [
            "Un registro de propósito general del procesador 8086",
            "Una interrupción de software del DOS utilizada para E/S y control de programas",
            "Una directiva para definir datos de 16 bits"
        ],
        correcta: 1,
        explicacion: "INT 21h es una interrupción de software del sistema operativo DOS que proporciona servicios de entrada/salida y control de programas, como leer del teclado o mostrar texto en pantalla.",
        categoria: "Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Qué hace un intérprete?",
        opciones: [
            "Convierte todo el código fuente a ejecutable antes de correrlo",
            "Traduce y ejecuta código línea por línea sin generar ejecutable independiente",
            "Traduce código ensamblador a código máquina"
        ],
        correcta: 1,
        explicacion: "Un intérprete es un programa que traduce y ejecuta el código fuente línea por línea en tiempo real, sin generar un archivo ejecutable independiente. Ejemplo: Python.",
        categoria: "Traductores"
    },
    {
        pregunta: "¿Qué es el IP (Instruction Pointer)?",
        opciones: [
            "Un registro que almacena el resultado de la última operación aritmética",
            "Un registro que contiene el desplazamiento de la próxima instrucción a ejecutar",
            "Un registro que apunta al tope de la pila"
        ],
        correcta: 1,
        explicacion: "El IP (Instruction Pointer) es un registro que contiene el desplazamiento (offset) de la próxima instrucción que será ejecutada dentro del segmento de código.",
        categoria: "Registros"
    },
    {
        pregunta: "¿Qué es la compilación JIT (Just-In-Time)?",
        opciones: [
            "Compilación que se realiza antes de la distribución del software",
            "Compilación en tiempo de ejecución utilizada en máquinas virtuales como Java o .NET",
            "Compilación exclusiva para lenguajes de bajo nivel"
        ],
        correcta: 1,
        explicacion: "JIT (Just-In-Time) es una técnica de compilación en tiempo de ejecución utilizada en máquinas virtuales como Java (JVM) o .NET (CLR), combinando ventajas de compiladores e intérpretes.",
        categoria: "Traductores"
    },
    {
        pregunta: "¿Qué es un lenguaje de bajo nivel?",
        opciones: [
            "Un lenguaje con abstracciones complejas y alta portabilidad",
            "Un lenguaje que solo funciona en sistemas operativos modernos",
            "Un lenguaje con correspondencia directa con el hardware, como el ensamblador"
        ],
        correcta: 2,
        explicacion: "Un lenguaje de bajo nivel tiene correspondencia directa con el hardware de la máquina. El ejemplo principal es el lenguaje ensamblador, que usa mnemónicos cercanos al código máquina.",
        categoria: "Programación"
    },
    {
        pregunta: "¿Qué es el lenguaje máquina?",
        opciones: [
            "Código en mnemónicos que debe ser ensamblado antes de ejecutarse",
            "Código binario ejecutado directamente por el procesador",
            "Código de alto nivel interpretado línea por línea"
        ],
        correcta: 1,
        explicacion: "El lenguaje máquina es código binario (secuencias de 0s y 1s) que el procesador ejecuta directamente sin necesidad de traducción. Es el nivel más bajo de programación.",
        categoria: "Programación"
    },
    {
        pregunta: "¿Qué es Little Endian?",
        opciones: [
            "Formato donde el byte menos significativo se almacena en la dirección más baja, usado en x86",
            "Formato donde el byte más significativo se almacena en la dirección más baja",
            "Técnica de compresión de datos en memoria"
        ],
        correcta: 0,
        explicacion: "Little Endian es un formato de almacenamiento donde el byte menos significativo (LSB) se guarda en la dirección de memoria más baja. Es el formato usado en procesadores x86.",
        categoria: "Memoria y Datos"
    },
    {
        pregunta: "¿Qué es un mnemónico en ensamblador?",
        opciones: [
            "Un valor numérico que identifica una interrupción de software",
            "Una representación simbólica de una instrucción máquina, como MOV o ADD",
            "Una directiva que reserva espacio en memoria"
        ],
        correcta: 1,
        explicacion: "Un mnemónico es una representación simbólica (abreviatura legible) de una instrucción en lenguaje máquina. Por ejemplo, MOV para mover datos o ADD para sumar.",
        categoria: "Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Qué es el modo real del 8086?",
        opciones: [
            "Modo que permite multitarea y protección de memoria",
            "Modo de operación con direccionamiento segmentado de 1 MB",
            "Modo exclusivo para operaciones de coma flotante"
        ],
        correcta: 1,
        explicacion: "El modo real es el modo de operación original del 8086, con direccionamiento segmentado que permite acceder hasta 1 MB de memoria usando la fórmula: (Segmento x 16) + Desplazamiento.",
        categoria: "Arquitectura 8086"
    },
    {
        pregunta: "¿Qué es un Offset en el contexto del 8086?",
        opciones: [
            "La dirección base de un segmento de memoria",
            "El desplazamiento dentro de un segmento de memoria",
            "El tamaño total de la memoria disponible"
        ],
        correcta: 1,
        explicacion: "El Offset es el desplazamiento (distancia) dentro de un segmento de memoria. Junto con la dirección del segmento, forma la dirección física completa en el 8086.",
        categoria: "Memoria y Datos"
    },
    {
        pregunta: "¿Qué es un Opcode?",
        opciones: [
            "Un identificador creado por el programador para variables",
            "El código de operación en lenguaje máquina que identifica la instrucción",
            "Una directiva para definir constantes simbólicas"
        ],
        correcta: 1,
        explicacion: "El Opcode (Operation Code) es el código de operación en lenguaje máquina que identifica qué instrucción debe ejecutar el procesador. Es la parte binaria de cada instrucción.",
        categoria: "Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Qué es la Pila (Stack)?",
        opciones: [
            "Una estructura FIFO usada para colas de impresión",
            "Una estructura LIFO usada para almacenar direcciones de retorno y datos temporales",
            "Un tipo de registro del procesador para operaciones aritméticas"
        ],
        correcta: 1,
        explicacion: "La Pila (Stack) es una estructura de datos tipo LIFO (Last In, First Out) donde el último dato en entrar es el primero en salir. Se usa para guardar direcciones de retorno y datos temporales.",
        categoria: "Memoria y Datos"
    },
    {
        pregunta: "¿Qué es un registro en el procesador?",
        opciones: [
            "Memoria ultrarrápida dentro del procesador, como AX, BX, CX y DX",
            "Un área de almacenamiento permanente en el disco duro",
            "Una tabla que organiza los segmentos del programa"
        ],
        correcta: 0,
        explicacion: "Un registro es una pequeña cantidad de memoria ultrarrápida ubicada dentro del procesador. Ejemplos en el 8086: AX, BX, CX, DX (propósito general), SI, DI (índice).",
        categoria: "Registros"
    },
    {
        pregunta: "¿Qué es la segmentación en el 8086?",
        opciones: [
            "La división del código fuente en funciones independientes",
            "La técnica para direccionar hasta 1 MB usando segmento + desplazamiento",
            "El proceso de convertir mnemónicos a código máquina"
        ],
        correcta: 1,
        explicacion: "La segmentación es la técnica del 8086 para direccionar hasta 1 MB de memoria usando la fórmula: (Segmento x 16) + Desplazamiento, combinando un registro de segmento con un offset.",
        categoria: "Arquitectura 8086"
    },
    {
        pregunta: "¿Qué es el software base?",
        opciones: [
            "Aplicaciones de usuario como editores de texto y navegadores",
            "Conjunto de programas esenciales que permiten la operación del hardware (SO, compiladores, ensambladores)",
            "Código fuente de un programa antes de ser compilado"
        ],
        correcta: 1,
        explicacion: "El software base es el conjunto de programas esenciales que permiten la operación del hardware, incluyendo sistemas operativos, compiladores y ensambladores.",
        categoria: "Programación"
    },
    {
        pregunta: "¿Qué es un WORD en arquitectura x86?",
        opciones: [
            "Unidad de 8 bits, equivalente a un byte",
            "Unidad de 16 bits (2 bytes)",
            "Unidad de 64 bits utilizada en sistemas modernos"
        ],
        correcta: 1,
        explicacion: "Un WORD en arquitectura x86 es una unidad de datos de 16 bits, equivalente a 2 bytes. Un DWORD (Double Word) es de 32 bits y un QWORD (Quad Word) es de 64 bits.",
        categoria: "Memoria y Datos"
    },
    {
        pregunta: "¿Qué es la familia x86?",
        opciones: [
            "Una familia de sistemas operativos para servidores",
            "Un conjunto de lenguajes de programación de alto nivel",
            "Una familia de procesadores basada en el Intel 8086, dominante en computadoras personales"
        ],
        correcta: 2,
        explicacion: "x86 es la familia de procesadores que se originó con el Intel 8086 y ha sido dominante en computadoras personales. Incluye procesadores como 80286, 80386, Pentium y los modernos Intel y AMD.",
        categoria: "Arquitectura 8086"
    }
];

const HANGMAN_PARTS = [
    'hm-head',
    'hm-body',
    'hm-left-arm',
    'hm-right-arm',
    'hm-left-leg',
    'hm-right-leg'
];

const MAX_ERRORS = 6;

let currentQuestions = [];
let currentIndex = 0;
let errors = 0;
let correctCount = 0;
let answered = false;
let shuffledOptions = []; // indices de opciones mezcladas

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
    // Si es el último error, mostrar cara triste
    if (index === MAX_ERRORS - 1) {
        setTimeout(() => {
            document.getElementById('hm-face-sad').classList.add('visible', 'pop');
        }, 300);
    }
}

function startGame() {
    currentQuestions = shuffle(questions);
    currentIndex = 0;
    errors = 0;
    correctCount = 0;
    showScreen('game-screen');
    resetHangman();
    loadQuestion();
}

function loadQuestion() {
    answered = false;
    const q = currentQuestions[currentIndex];

    document.getElementById('progress-text').textContent = `Nivel ${currentIndex + 1} / ${currentQuestions.length}`;
    document.getElementById('errors-text').textContent = `Errores: ${errors} / ${MAX_ERRORS}`;

    document.getElementById('category-tag').textContent = q.categoria;
    document.getElementById('question-text').textContent = q.pregunta;

    // Mezclar opciones: crear un arreglo de indices [0,1,2] y mezclarlo
    shuffledOptions = shuffle([0, 1, 2]);

    for (let i = 0; i < 3; i++) {
        const btn = document.getElementById(`opt-${i}`);
        btn.textContent = q.opciones[shuffledOptions[i]];
        btn.disabled = false;
        btn.className = 'btn-option';
    }

    const exp = document.getElementById('explanation');
    exp.className = 'explanation';

    const btnNext = document.getElementById('btn-next');
    btnNext.classList.remove('show');
}

function answer(btnIndex) {
    if (answered) return;
    answered = true;

    const q = currentQuestions[currentIndex];
    const selectedOriginalIndex = shuffledOptions[btnIndex];
    const isCorrect = selectedOriginalIndex === q.correcta;

    // Deshabilitar todos los botones
    for (let i = 0; i < 3; i++) {
        document.getElementById(`opt-${i}`).disabled = true;
    }

    // Marcar la seleccion del usuario
    const clickedBtn = document.getElementById(`opt-${btnIndex}`);

    if (isCorrect) {
        correctCount++;
        clickedBtn.classList.add('correct');
    } else {
        errors++;
        clickedBtn.classList.add('incorrect');
        revealHangmanPart(errors - 1);

        // Mostrar la correcta
        for (let i = 0; i < 3; i++) {
            if (shuffledOptions[i] === q.correcta) {
                document.getElementById(`opt-${i}`).classList.add('correct');
                break;
            }
        }
    }

    document.getElementById('errors-text').textContent = `Errores: ${errors} / ${MAX_ERRORS}`;

    // Mostrar explicacion
    const exp = document.getElementById('explanation');
    const headerEl = document.getElementById('explanation-header');
    const textEl = document.getElementById('explanation-text');

    if (isCorrect) {
        exp.classList.add('correct-exp');
        headerEl.textContent = '¡Correcto!';
    } else {
        exp.classList.add('incorrect-exp');
        headerEl.textContent = 'Incorrecto';
    }
    textEl.textContent = q.explicacion;

    requestAnimationFrame(() => {
        exp.classList.add('show');
    });

    // Determinar si el juego termina
    const isLast = currentIndex >= currentQuestions.length - 1;
    const isGameOver = errors >= MAX_ERRORS;

    const btnNext = document.getElementById('btn-next');
    if (isGameOver) {
        btnNext.textContent = 'Ver resultados';
    } else if (isLast) {
        btnNext.textContent = 'Ver resultados';
    } else {
        btnNext.textContent = 'Siguiente';
    }
    setTimeout(() => btnNext.classList.add('show'), 300);
}

function nextQuestion() {
    const isGameOver = errors >= MAX_ERRORS;
    const isLast = currentIndex >= currentQuestions.length - 1;

    if (isGameOver || isLast) {
        showResults();
    } else {
        currentIndex++;
        loadQuestion();
    }
}

function showResults() {
    showScreen('results-screen');

    const won = errors < MAX_ERRORS;
    const levelReached = currentIndex + 1;

    document.getElementById('correct-count').textContent = correctCount;
    document.getElementById('incorrect-count').textContent = errors;
    document.getElementById('level-reached').textContent = levelReached;

    const titleEl = document.getElementById('results-title');
    const iconEl = document.getElementById('results-icon');
    const msgEl = document.getElementById('results-message');

    titleEl.className = 'results-title';

    if (won) {
        iconEl.textContent = '\u{1F389}';
        titleEl.textContent = '¡Ganaste!';
        titleEl.classList.add('win');

        if (errors === 0) {
            msgEl.textContent = '¡Perfecto! No cometiste ningún error. Eres un experto en informática.';
        } else if (errors <= 2) {
            msgEl.textContent = '¡Excelente! Sobreviviste con muy pocos errores. Dominas los conceptos técnicos.';
        } else {
            msgEl.textContent = '¡Lo lograste! Fue por poco, pero sobreviviste al ahorcado.';
        }
    } else {
        iconEl.textContent = '\u{1F480}';
        titleEl.textContent = '¡Perdiste!';
        titleEl.classList.add('lose');
        msgEl.textContent = `El ahorcado se completó en el nivel ${levelReached}. ¡Inténtalo de nuevo!`;
    }
}
