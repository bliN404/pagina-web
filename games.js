/* Playable AI-lab mini-games module for blin404.net */
const GAMES = [
  {
    id: "snake-404",
    title: "Serpiente 404",
    short: "S4",
    tint: "agentes",
    genre: "Arcade · Canvas",
    desc: "Clásico juego de serpiente adaptado al estilo de blin404.net. Usa las flechas, WASD o los controles táctiles.",
    type: "builtin",
    bestKey: "blin404_best_snake",
    bestLabel: "pts",
    higherIsBetter: true,
  },
  {
    id: "reflejos",
    title: "Reflejos",
    short: "ms",
    tint: "n8n",
    genre: "Habilidad · Precisión",
    desc: "Pulsa en cuanto el panel pase a verde y mide tu velocidad de reacción en milisegundos.",
    type: "builtin",
    bestKey: "blin404_best_reflex",
    bestLabel: "ms",
    higherIsBetter: false,
  },
  {
    id: "memoria-nodos",
    title: "Memoria de nodos",
    short: "M8",
    tint: "make",
    genre: "Puzzle · Parejas",
    desc: "Encuentra las 8 parejas de conceptos de automatización e IA en el menor número de movimientos.",
    type: "builtin",
    bestKey: "blin404_best_memory",
    bestLabel: "mov.",
    higherIsBetter: false,
  },
  // Para añadir un nuevo juego HTML propio creado con IA, agrega una entrada así:
  // {
  //   id: "mi-juego",
  //   title: "Mi juego IA",
  //   short: "AI",
  //   tint: "otras",
  //   genre: "WebGL / HTML5",
  //   desc: "Descripción corta del juego.",
  //   type: "iframe",
  //   src: "juegos/mi-juego/index.html",
  // },
];

let activeGameCleanup = null;

function stopActiveGame() {
  if (typeof activeGameCleanup === "function") {
    activeGameCleanup();
    activeGameCleanup = null;
  }
}

function getBestScore(game) {
  if (!game.bestKey) return null;
  const val = loadJson(game.bestKey, null);
  return typeof val === "number" ? val : null;
}

function saveBestScore(game, value) {
  if (!game.bestKey) return false;
  const current = getBestScore(game);
  const improved =
    current === null ||
    (game.higherIsBetter ? value > current : value < current);
  if (improved) {
    saveJson(game.bestKey, value);
  }
  return improved;
}

function renderGamesList() {
  stopActiveGame();
  const stage = document.getElementById("gameStage");
  const listWrap = document.getElementById("gamesGalleryWrap");
  if (!stage || !listWrap) return;
  stage.hidden = true;
  listWrap.hidden = false;

  const badge = document.getElementById("countJuegos");
  if (badge) badge.textContent = String(GAMES.length);

  document.getElementById("gamesGrid").innerHTML = GAMES.map((g) => {
    const best = getBestScore(g);
    const bestText = best !== null ? `Récord: ${best} ${g.bestLabel}` : "Sin récord aún";
    return `
      <div class="game-card">
        <div class="card-head">
          <span class="app-tile ${esc(g.tint)}">${esc(g.short)}</span>
          <span class="level-text">${esc(g.genre)}</span>
        </div>
        <h3>${esc(g.title)}</h3>
        <p>${esc(g.desc)}</p>
        <div class="card-foot">
          <span>${esc(bestText)}</span>
          <button class="mac-btn primary" type="button" data-play-game="${esc(g.id)}" style="padding:4px 12px;font-size:12px;">Jugar</button>
        </div>
      </div>
    `;
  }).join("");
}

function launchGame(gameId) {
  const game = GAMES.find((g) => g.id === gameId);
  if (!game) return;

  stopActiveGame();
  const listWrap = document.getElementById("gamesGalleryWrap");
  const stage = document.getElementById("gameStage");
  const mount = document.getElementById("gameMount");

  listWrap.hidden = true;
  stage.hidden = false;
  document.getElementById("activeGameTitle").textContent = game.title;
  document.getElementById("activeGameSub").textContent = game.desc;
  updateStageScore(game, "—");

  const restartBtn = document.getElementById("restartGameBtn");
  restartBtn.hidden = game.type === "iframe";

  if (game.type === "iframe" && game.src) {
    mount.innerHTML = `<iframe class="game-iframe" src="${esc(game.src)}" title="${esc(game.title)}" sandbox="allow-scripts allow-same-origin"></iframe>`;
    return;
  }

  const startFn = {
    "snake-404": () => mountSnake(mount, game),
    "reflejos": () => mountReflex(mount, game),
    "memoria-nodos": () => mountMemory(mount, game),
  }[game.id];

  if (startFn) {
    activeGameCleanup = startFn();
    restartBtn.onclick = () => {
      stopActiveGame();
      activeGameCleanup = startFn();
    };
  }
}

function updateStageScore(game, currentText) {
  const best = getBestScore(game);
  document.getElementById("activeGameScore").textContent = currentText;
  document.getElementById("activeGameBest").textContent =
    best !== null ? `${best} ${game.bestLabel}` : "—";
}

/* 1. Serpiente 404 */
function mountSnake(mount, game) {
  const grid = 16;
  const size = 320;
  const cell = size / grid;

  mount.innerHTML = `
    <div class="snake-wrap">
      <canvas id="snakeCanvas" width="${size}" height="${size}" aria-label="Tablero de Serpiente 404"></canvas>
      <div id="snakeOverlay" class="snake-overlay">
        <strong id="snakeOverlayTitle">Serpiente 404</strong>
        <span id="snakeOverlayMsg">Usa flechas o WASD para empezar</span>
        <button id="snakeStartBtn" class="mac-btn primary" type="button">Empezar</button>
      </div>
    </div>
    <div class="touch-dpad" aria-label="Controles táctiles">
      <button type="button" data-dir="0,-1" aria-label="Arriba">↑</button>
      <div class="dpad-mid">
        <button type="button" data-dir="-1,0" aria-label="Izquierda">←</button>
        <button type="button" data-dir="0,1" aria-label="Abajo">↓</button>
        <button type="button" data-dir="1,0" aria-label="Derecha">→</button>
      </div>
    </div>
  `;

  const canvas = mount.querySelector("#snakeCanvas");
  const ctx = canvas.getContext("2d");
  const overlay = mount.querySelector("#snakeOverlay");
  const overlayTitle = mount.querySelector("#snakeOverlayTitle");
  const overlayMsg = mount.querySelector("#snakeOverlayMsg");
  const startBtn = mount.querySelector("#snakeStartBtn");

  let snake = [];
  let dir = { x: 1, y: 0 };
  let nextDir = { x: 1, y: 0 };
  let food = { x: 11, y: 8 };
  let score = 0;
  let running = false;
  let timer = null;

  function colors() {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    return dark
      ? { bg: "#1c1c1e", line: "rgba(255,255,255,0.06)", body: "#0a84ff", head: "#4ea8ff", food: "#ff7a59" }
      : { bg: "#f5f5f7", line: "rgba(0,0,0,0.055)", body: "#0071e3", head: "#0056b3", food: "#e85d3f" };
  }

  function placeFood() {
    let candidate;
    do {
      candidate = {
        x: Math.floor(Math.random() * grid),
        y: Math.floor(Math.random() * grid),
      };
    } while (snake.some((s) => s.x === candidate.x && s.y === candidate.y));
    food = candidate;
  }

  function draw() {
    const c = colors();
    ctx.fillStyle = c.bg;
    ctx.fillRect(0, 0, size, size);

    ctx.strokeStyle = c.line;
    ctx.lineWidth = 1;
    for (let i = 1; i < grid; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cell, 0);
      ctx.lineTo(i * cell, size);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cell);
      ctx.lineTo(size, i * cell);
      ctx.stroke();
    }

    ctx.fillStyle = c.food;
    ctx.beginPath();
    ctx.arc(food.x * cell + cell / 2, food.y * cell + cell / 2, cell * 0.36, 0, Math.PI * 2);
    ctx.fill();

    snake.forEach((seg, idx) => {
      ctx.fillStyle = idx === 0 ? c.head : c.body;
      const pad = 1.5;
      const x = seg.x * cell + pad;
      const y = seg.y * cell + pad;
      const w = cell - pad * 2;
      ctx.beginPath();
      if (ctx.roundRect) {
        ctx.roundRect(x, y, w, w, 4);
      } else {
        ctx.rect(x, y, w, w);
      }
      ctx.fill();
    });
  }

  function reset() {
    snake = [
      { x: 6, y: 8 },
      { x: 5, y: 8 },
      { x: 4, y: 8 },
    ];
    dir = { x: 1, y: 0 };
    nextDir = { x: 1, y: 0 };
    score = 0;
    placeFood();
    updateStageScore(game, "0 pts");
    draw();
  }

  function endGame() {
    running = false;
    clearInterval(timer);
    timer = null;
    const isNew = saveBestScore(game, score);
    updateStageScore(game, `${score} pts`);
    overlayTitle.textContent = isNew && score > 0 ? "¡Nuevo récord!" : "Fin de partida";
    overlayMsg.textContent = `Puntuación: ${score} pts`;
    startBtn.textContent = "Jugar otra vez";
    overlay.hidden = false;
  }

  function tick() {
    dir = nextDir;
    const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
    if (
      head.x < 0 ||
      head.x >= grid ||
      head.y < 0 ||
      head.y >= grid ||
      snake.some((s) => s.x === head.x && s.y === head.y)
    ) {
      endGame();
      return;
    }

    snake.unshift(head);
    if (head.x === food.x && head.y === food.y) {
      score += 10;
      updateStageScore(game, `${score} pts`);
      placeFood();
    } else {
      snake.pop();
    }
    draw();
  }

  function start() {
    clearInterval(timer);
    reset();
    running = true;
    overlay.hidden = true;
    timer = setInterval(tick, 130);
  }

  function setDirection(dx, dy) {
    if (dx === -dir.x && dy === -dir.y) return;
    nextDir = { x: dx, y: dy };
    if (!running) start();
  }

  function onKey(e) {
    const map = {
      ArrowUp: [0, -1],
      w: [0, -1],
      W: [0, -1],
      ArrowDown: [0, 1],
      s: [0, 1],
      S: [0, 1],
      ArrowLeft: [-1, 0],
      a: [-1, 0],
      A: [-1, 0],
      ArrowRight: [1, 0],
      d: [1, 0],
      D: [1, 0],
    };
    if (!map[e.key]) return;
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
    e.preventDefault();
    const [dx, dy] = map[e.key];
    setDirection(dx, dy);
  }

  startBtn.addEventListener("click", start);
  document.addEventListener("keydown", onKey);
  mount.querySelector(".touch-dpad").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-dir]");
    if (!btn) return;
    const [dx, dy] = btn.dataset.dir.split(",").map(Number);
    setDirection(dx, dy);
  });

  reset();
  return () => {
    running = false;
    clearInterval(timer);
    document.removeEventListener("keydown", onKey);
  };
}

/* 2. Reflejos */
function mountReflex(mount, game) {
  mount.innerHTML = `
    <div class="reflex-box" id="reflexPad" role="button" tabindex="0" aria-label="Panel de prueba de reflejos">
      <strong id="reflexTitle">Pulsa para empezar</strong>
      <span id="reflexSub">Espera a que se ponga verde y haz clic lo antes posible</span>
    </div>
    <div id="reflexHistory" class="reflex-history"></div>
  `;

  const pad = mount.querySelector("#reflexPad");
  const title = mount.querySelector("#reflexTitle");
  const sub = mount.querySelector("#reflexSub");
  const historyEl = mount.querySelector("#reflexHistory");

  let phase = "idle"; // idle | waiting | go | result
  let timeoutId = null;
  let startTime = 0;
  const attempts = [];

  function renderHistory() {
    if (attempts.length === 0) {
      historyEl.innerHTML = "";
      return;
    }
    historyEl.innerHTML = attempts
      .slice(-5)
      .map((ms) => `<span class="count-pill">${ms} ms</span>`)
      .join("");
  }

  function trigger() {
    if (phase === "idle" || phase === "result") {
      phase = "waiting";
      pad.className = "reflex-box waiting";
      title.textContent = "Espera al verde…";
      sub.textContent = "No pulses antes de tiempo";
      const delay = 1400 + Math.random() * 2400;
      timeoutId = setTimeout(() => {
        phase = "go";
        startTime = performance.now();
        pad.className = "reflex-box go";
        title.textContent = "¡PULSA AHORA!";
        sub.textContent = "Clic o tecla Espacio";
      }, delay);
      return;
    }

    if (phase === "waiting") {
      clearTimeout(timeoutId);
      phase = "result";
      pad.className = "reflex-box early";
      title.textContent = "Demasiado pronto";
      sub.textContent = "Pulsa para intentarlo otra vez";
      return;
    }

    if (phase === "go") {
      const ms = Math.round(performance.now() - startTime);
      phase = "result";
      attempts.push(ms);
      const isNew = saveBestScore(game, ms);
      updateStageScore(game, `${ms} ms`);
      renderHistory();
      pad.className = "reflex-box done";
      title.textContent = `${ms} ms`;
      sub.textContent = isNew ? "Nuevo récord · pulsa para repetir" : "Pulsa para volver a medir";
    }
  }

  function onKey(e) {
    if (e.code !== "Space") return;
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
    e.preventDefault();
    trigger();
  }

  pad.addEventListener("click", trigger);
  document.addEventListener("keydown", onKey);
  updateStageScore(game, "Listo");

  return () => {
    clearTimeout(timeoutId);
    document.removeEventListener("keydown", onKey);
  };
}

/* 3. Memoria de nodos */
function mountMemory(mount, game) {
  const symbols = ["IA", "n8n", "API", "RAG", "MCP", "JSON", "GIT", "BOT"];
  let deck = [];
  let flipped = [];
  let matched = new Set();
  let moves = 0;
  let lock = false;
  let timeoutId = null;

  function shuffle(arr) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  function build() {
    deck = shuffle([...symbols, ...symbols]);
    flipped = [];
    matched = new Set();
    moves = 0;
    lock = false;
    updateStageScore(game, "0 mov.");
    render();
  }

  function render() {
    mount.innerHTML = `
      <div class="memory-board" id="memoryBoard">
        ${deck
          .map((sym, idx) => {
            const isOpen = flipped.includes(idx) || matched.has(idx);
            const isDone = matched.has(idx);
            return `
              <button class="mem-card ${isOpen ? "open" : ""} ${isDone ? "matched" : ""}" type="button" data-mem-idx="${idx}" ${isDone ? "disabled" : ""} aria-label="Carta ${idx + 1}">
                <span>${isOpen ? esc(sym) : "·"}</span>
              </button>
            `;
          })
          .join("")}
      </div>
      <p id="memoryStatus" class="game-status-text">${matched.size === deck.length ? `Completado en ${moves} movimientos` : `Parejas: ${matched.size / 2} / ${symbols.length}`}</p>
    `;
  }

  function onClick(e) {
    const card = e.target.closest("[data-mem-idx]");
    if (!card || lock) return;
    const idx = Number(card.dataset.memIdx);
    if (flipped.includes(idx) || matched.has(idx)) return;

    flipped.push(idx);
    render();

    if (flipped.length === 2) {
      moves += 1;
      updateStageScore(game, `${moves} mov.`);
      const [a, b] = flipped;
      if (deck[a] === deck[b]) {
        matched.add(a);
        matched.add(b);
        flipped = [];
        if (matched.size === deck.length) {
          const isNew = saveBestScore(game, moves);
          updateStageScore(game, `${moves} mov.`);
          showToast(isNew ? "¡Nuevo récord en Memoria!" : `Completado en ${moves} mov.`);
        }
        render();
      } else {
        lock = true;
        timeoutId = setTimeout(() => {
          flipped = [];
          lock = false;
          render();
        }, 620);
      }
    }
  }

  mount.addEventListener("click", onClick);
  build();

  return () => {
    clearTimeout(timeoutId);
    mount.removeEventListener("click", onClick);
  };
}
