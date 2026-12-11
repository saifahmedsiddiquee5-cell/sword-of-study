(function () {
  'use strict';

  const canvas = document.getElementById('raceCanvas');
  const ctx = canvas && canvas.getContext('2d');
  const overlay = document.getElementById('raceOverlay');
  const overlayKicker = document.getElementById('overlayKicker');
  const overlayTitle = document.getElementById('overlayTitle');
  const overlayCopy = document.getElementById('overlayCopy');
  const startButton = document.getElementById('raceStartBtn');
  const jumpButton = document.getElementById('jumpBtn');
  const status = document.getElementById('raceStatus');
  const timer = document.getElementById('raceTimer');
  const bestTime = document.getElementById('bestTime');
  const playerBar = document.getElementById('playerProgressBar');
  const rivalBar = document.getElementById('rivalProgressBar');
  const playerLabel = document.getElementById('playerProgressLabel');
  const rivalLabel = document.getElementById('rivalProgressLabel');

  if (!canvas || !ctx) {
    if (status) status.textContent = 'This browser could not open the game canvas.';
    return;
  }

  const COURSE_OBSTACLES = [12, 25, 38, 51, 64, 77, 89];
  const RIVAL_MISSES = new Set([2, 5]);
  const TRACK_START = 120;
  const TRACK_SPAN = 705;
  const FINISH_X = 876;
  const LANE_BASELINES = { player: 211, rival: 341 };
  const BEST_KEY = 'studySteadilyDinoDashBest';
  const JUMP_LENGTH = 0.82;

  const player = makeRacer('player', 3.25, '#58745d', '#45634c');
  const rival = makeRacer('rival', 3.2, '#bd5849', '#963c34');
  let gameState = 'ready';
  let countdown = 0;
  let previousFrame = 0;
  let elapsed = 0;
  let animationFrame = 0;
  let lastCountdownSpoken = 0;
  let animationClock = 0;

  function makeRacer(name, speed, color, shade) {
    return {
      name,
      speed,
      color,
      shade,
      progress: 0,
      jumpTimer: 0,
      stunTimer: 0,
      nextObstacle: 0
    };
  }

  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainder = (seconds % 60).toFixed(2).padStart(5, '0');
    return `${minutes}:${remainder}`;
  }

  function loadBestTime() {
    try {
      const stored = Number(window.localStorage.getItem(BEST_KEY));
      return Number.isFinite(stored) && stored > 0 ? stored : null;
    } catch (error) {
      return null;
    }
  }

  let best = loadBestTime();
  bestTime.textContent = best === null ? '—' : formatTime(best);

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    const pixelWidth = Math.round(rect.width * pixelRatio);
    const pixelHeight = Math.round(rect.height * pixelRatio);
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
    }
    ctx.setTransform(pixelWidth / 960, 0, 0, pixelHeight / 400, 0, 0);
    drawScene(0);
  }

  function roundedRect(x, y, width, height, radius, fill) {
    ctx.beginPath();
    ctx.roundRect(x, y, width, height, radius);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function drawCloud(x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = 'rgba(255,255,255,.68)';
    ctx.beginPath();
    ctx.arc(0, 11, 11, Math.PI, 0);
    ctx.arc(14, 7, 15, Math.PI, 0);
    ctx.arc(31, 12, 10, Math.PI, 0);
    ctx.lineTo(41, 20);
    ctx.lineTo(-11, 20);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawCactus(x, baseline, scale) {
    ctx.save();
    ctx.translate(x, baseline);
    ctx.scale(scale, scale);
    ctx.fillStyle = '#6a875c';
    roundedRect(-5, -32, 10, 32, 4, '#6a875c');
    roundedRect(-15, -24, 8, 15, 4, '#6a875c');
    roundedRect(-13, -25, 12, 7, 3, '#6a875c');
    roundedRect(7, -20, 8, 14, 4, '#6a875c');
    roundedRect(1, -21, 12, 7, 3, '#6a875c');
    ctx.restore();
  }

  function drawDino(x, baseline, runner, time) {
    const jumpProgress = runner.jumpTimer > 0 ? 1 - runner.jumpTimer / JUMP_LENGTH : 0;
    const jumpOffset = runner.jumpTimer > 0 ? Math.sin(jumpProgress * Math.PI) * 45 : 0;
    const y = baseline - jumpOffset;
    const legSwing = runner.jumpTimer > 0 ? 0 : Math.sin(time * 15 + (runner.name === 'rival' ? 1.4 : 0)) * 5;

    ctx.save();
    ctx.translate(x, y);

    ctx.fillStyle = 'rgba(20,35,24,.12)';
    ctx.beginPath();
    ctx.ellipse(20, 0, 27 - jumpOffset * .15, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Tail, body and little back plates give each runner a friendly dino shape.
    ctx.fillStyle = runner.shade;
    ctx.beginPath();
    ctx.moveTo(4, -25);
    ctx.lineTo(-12, -34);
    ctx.lineTo(-7, -21);
    ctx.lineTo(2, -16);
    ctx.closePath();
    ctx.fill();

    roundedRect(-1, -34, 32, 25, 9, runner.color);
    ctx.fillStyle = runner.shade;
    ctx.beginPath();
    ctx.moveTo(5, -32);
    ctx.lineTo(10, -41);
    ctx.lineTo(15, -32);
    ctx.lineTo(20, -42);
    ctx.lineTo(25, -32);
    ctx.closePath();
    ctx.fill();

    roundedRect(18, -48, 24, 22, 8, runner.color);
    roundedRect(33, -39, 13, 10, 5, runner.color);
    ctx.fillStyle = '#fffefa';
    ctx.beginPath();
    ctx.arc(34, -41, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#182436';
    ctx.beginPath();
    ctx.arc(35, -41, 1.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = runner.shade;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(19, -16);
    ctx.lineTo(23, -10);
    ctx.stroke();

    ctx.strokeStyle = runner.shade;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(9, -11);
    ctx.lineTo(9 + legSwing, -2);
    ctx.lineTo(4 + legSwing, 0);
    ctx.moveTo(25, -11);
    ctx.lineTo(25 - legSwing, -2);
    ctx.lineTo(30 - legSwing, 0);
    ctx.stroke();

    ctx.restore();
  }

  function drawLane(y, label, isRival) {
    roundedRect(38, y - 74, 884, 102, 15, isRival ? '#f8f4ed' : '#fbfaf3');
    ctx.fillStyle = '#d4d5c5';
    ctx.fillRect(46, y + 1, 868, 2);
    ctx.fillStyle = '#9da68e';
    ctx.font = '800 10px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(label, 52, y - 47);
    ctx.setLineDash([6, 8]);
    ctx.strokeStyle = 'rgba(165,171,151,.48)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(112, y - 7);
    ctx.lineTo(850, y - 7);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  function drawFinishLine() {
    ctx.fillStyle = '#334537';
    ctx.fillRect(FINISH_X, 130, 4, 219);
    const flagX = FINISH_X + 4;
    const flagY = 129;
    const square = 9;
    for (let row = 0; row < 4; row += 1) {
      for (let col = 0; col < 5; col += 1) {
        ctx.fillStyle = (row + col) % 2 === 0 ? '#334537' : '#fffefa';
        ctx.fillRect(flagX + col * square, flagY + row * square, square, square);
      }
    }
    ctx.fillStyle = 'rgba(51,69,55,.11)';
    ctx.fillRect(FINISH_X - 8, 202, 16, 4);
    ctx.fillRect(FINISH_X - 8, 332, 16, 4);
  }

  function drawScene(time) {
    ctx.clearRect(0, 0, 960, 400);
    ctx.fillStyle = '#edf0df';
    ctx.fillRect(0, 0, 960, 400);

    ctx.fillStyle = '#f1d687';
    ctx.beginPath();
    ctx.arc(836, 48, 25, 0, Math.PI * 2);
    ctx.fill();
    drawCloud(146, 43, .85);
    drawCloud(426, 61, .63);
    drawCloud(670, 28, .48);

    ctx.fillStyle = '#dce5cd';
    ctx.beginPath();
    ctx.moveTo(0, 142);
    ctx.quadraticCurveTo(155, 92, 325, 141);
    ctx.quadraticCurveTo(502, 96, 654, 143);
    ctx.quadraticCurveTo(817, 103, 960, 138);
    ctx.lineTo(960, 185);
    ctx.lineTo(0, 185);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#e6e9d8';
    ctx.beginPath();
    ctx.moveTo(0, 164);
    ctx.quadraticCurveTo(215, 129, 395, 165);
    ctx.quadraticCurveTo(610, 126, 775, 163);
    ctx.quadraticCurveTo(895, 139, 960, 160);
    ctx.lineTo(960, 195);
    ctx.lineTo(0, 195);
    ctx.closePath();
    ctx.fill();

    drawLane(LANE_BASELINES.player, 'YOU', false);
    drawLane(LANE_BASELINES.rival, 'REX', true);
    drawFinishLine();

    COURSE_OBSTACLES.forEach((obstacle) => {
      const x = TRACK_START + TRACK_SPAN * (obstacle / 100);
      drawCactus(x, LANE_BASELINES.player, 1);
      drawCactus(x, LANE_BASELINES.rival, .92);
    });

    const playerX = TRACK_START + TRACK_SPAN * (player.progress / 100);
    const rivalX = TRACK_START + TRACK_SPAN * (rival.progress / 100);
    drawDino(playerX, LANE_BASELINES.player, player, time);
    drawDino(rivalX, LANE_BASELINES.rival, rival, time + .1);

    ctx.fillStyle = 'rgba(91,108,85,.65)';
    ctx.font = '700 9px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('FINISH', FINISH_X + 22, 122);

    if (gameState === 'countdown') {
      const number = Math.max(1, Math.ceil(countdown));
      roundedRect(423, 153, 114, 84, 20, 'rgba(255,254,250,.9)');
      ctx.fillStyle = '#0a192f';
      ctx.font = '700 58px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(number), 480, 194);
      ctx.textBaseline = 'alphabetic';
    } else if (gameState === 'running') {
      roundedRect(424, 162, 112, 48, 13, 'rgba(255,254,250,.9)');
      ctx.fillStyle = '#0a192f';
      ctx.font = '700 20px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('RUN!', 480, 186);
      ctx.textBaseline = 'alphabetic';
    }
  }

  function updateProgress() {
    const playerProgress = Math.min(100, Math.floor(player.progress));
    const rivalProgress = Math.min(100, Math.floor(rival.progress));
    playerBar.style.width = `${Math.min(100, player.progress)}%`;
    rivalBar.style.width = `${Math.min(100, rival.progress)}%`;
    playerLabel.textContent = `${playerProgress}%`;
    rivalLabel.textContent = `${rivalProgress}%`;
  }

  function resetRacer(runner) {
    runner.progress = 0;
    runner.jumpTimer = 0;
    runner.stunTimer = 0;
    runner.nextObstacle = 0;
  }

  function showOverlay(kicker, title, copy, buttonText) {
    overlayKicker.textContent = kicker;
    overlayTitle.textContent = title;
    overlayCopy.textContent = copy;
    startButton.textContent = buttonText;
    overlay.classList.remove('is-hidden');
  }

  function startRace() {
    if (gameState === 'countdown' || gameState === 'running') return;
    cancelAnimationFrame(animationFrame);
    resetRacer(player);
    resetRacer(rival);
    elapsed = 0;
    countdown = 3;
    previousFrame = 0;
    lastCountdownSpoken = 0;
    gameState = 'countdown';
    overlay.classList.add('is-hidden');
    jumpButton.disabled = true;
    timer.textContent = '0:00.00';
    status.textContent = 'Get ready! The race starts in 3.';
    updateProgress();
    drawScene(0);
    animationFrame = requestAnimationFrame(tick);
  }

  function jump() {
    if (gameState !== 'running' || player.jumpTimer > 0.12) return;
    player.jumpTimer = JUMP_LENGTH;
    const nextObstacle = COURSE_OBSTACLES[player.nextObstacle];
    if (nextObstacle !== undefined && nextObstacle - player.progress < 4) {
      status.textContent = 'Nice jump! Keep racing.';
    } else {
      status.textContent = 'Big jump! Watch for the next cactus.';
    }
  }

  function updateRacer(runner, delta, isRival) {
    if (runner.stunTimer > 0) {
      runner.stunTimer = Math.max(0, runner.stunTimer - delta);
      runner.jumpTimer = Math.max(0, runner.jumpTimer - delta);
      return;
    }

    const obstacle = COURSE_OBSTACLES[runner.nextObstacle];
    if (isRival && obstacle !== undefined && !RIVAL_MISSES.has(runner.nextObstacle)
        && runner.jumpTimer <= 0 && obstacle - runner.progress <= 2.4
        && obstacle - runner.progress > 0.6) {
      runner.jumpTimer = JUMP_LENGTH;
    }

    runner.progress = Math.min(100, runner.progress + runner.speed * delta);

    while (runner.nextObstacle < COURSE_OBSTACLES.length
        && runner.progress >= COURSE_OBSTACLES[runner.nextObstacle] - 0.65) {
      if (runner.jumpTimer > 0) {
        runner.nextObstacle += 1;
      } else {
        runner.nextObstacle += 1;
        runner.stunTimer = 0.72;
        if (!isRival) status.textContent = 'Bonk! Try jumping a little sooner for the next cactus.';
        break;
      }
    }

    runner.jumpTimer = Math.max(0, runner.jumpTimer - delta);
  }

  function finishRace(winner) {
    gameState = 'finished';
    jumpButton.disabled = true;
    cancelAnimationFrame(animationFrame);
    timer.textContent = formatTime(elapsed);

    if (winner === 'player') {
      let copy = `You crossed in ${formatTime(elapsed)}. What a speedy dino!`;
      if (best === null || elapsed < best) {
        best = elapsed;
        bestTime.textContent = formatTime(best);
        copy = `You crossed in ${formatTime(elapsed)} and set a new personal best!`;
        try {
          window.localStorage.setItem(BEST_KEY, String(best));
        } catch (error) {
          // The race still works if this browser blocks local storage.
        }
      }
      status.textContent = 'You won the race!';
      showOverlay('FINISH LINE', 'You beat Rex!', copy, 'Race again');
    } else {
      status.textContent = 'Rex won this round. Fancy a rematch?';
      showOverlay('FINISH LINE', 'Rex got there first!', 'Jump a little closer to each cactus and give it another go.', 'Race again');
    }

    drawScene(elapsed);
  }

  function tick(timestamp) {
    if (gameState !== 'countdown' && gameState !== 'running') return;
    if (!previousFrame) previousFrame = timestamp;
    const delta = Math.min((timestamp - previousFrame) / 1000, 0.05);
    previousFrame = timestamp;
    animationClock += delta;

    if (gameState === 'countdown') {
      countdown -= delta;
      const spokenNumber = Math.max(1, Math.ceil(countdown));
      if (spokenNumber !== lastCountdownSpoken) {
        lastCountdownSpoken = spokenNumber;
        status.textContent = `Get ready! The race starts in ${spokenNumber}.`;
      }
      if (countdown <= 0) {
        gameState = 'running';
        countdown = 0;
        status.textContent = 'Race on! Jump with Space, ↑, or the Jump button.';
        jumpButton.disabled = false;
      }
    } else {
      elapsed += delta;
      updateRacer(player, delta, false);
      updateRacer(rival, delta, true);
      timer.textContent = formatTime(elapsed);
      if (player.progress >= 100 || rival.progress >= 100) {
        updateProgress();
        drawScene(animationClock);
        finishRace(player.progress >= rival.progress ? 'player' : 'rival');
        updateProgress();
        return;
      }
    }

    updateProgress();
    drawScene(animationClock);
    animationFrame = requestAnimationFrame(tick);
  }

  startButton.addEventListener('click', startRace);
  jumpButton.addEventListener('click', jump);
  window.addEventListener('keydown', (event) => {
    if (event.code !== 'Space' && event.code !== 'ArrowUp') return;
    event.preventDefault();
    if (event.repeat) return;
    if (gameState === 'ready' || gameState === 'finished') startRace();
    else jump();
  });
  window.addEventListener('resize', resizeCanvas);
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(resizeCanvas);
    observer.observe(canvas);
  }

  jumpButton.disabled = true;
  resizeCanvas();
  updateProgress();
})();
