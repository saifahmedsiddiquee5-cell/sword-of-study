(() => {
  'use strict';

  const timerDisplay = document.getElementById('sessionTimer');
  const status = document.getElementById('sessionStatus');
  const startButton = document.getElementById('sessionStartBtn');
  const pauseButton = document.getElementById('sessionPauseBtn');
  const resetButton = document.getElementById('sessionResetBtn');
  const durationButtons = document.querySelectorAll('.session-duration');
  const sessionTaskList = document.getElementById('sessionTaskList');
  const sessionTaskEmpty = document.getElementById('sessionTaskEmpty');

  if (!timerDisplay || !status || !startButton || !pauseButton || !resetButton) return;

  let selectedSeconds = 25 * 60;
  let remainingSeconds = selectedSeconds;
  let endTime = null;
  let intervalId = null;

  function renderTime() {
    const minutes = Math.floor(remainingSeconds / 60);
    const seconds = remainingSeconds % 60;
    timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    timerDisplay.setAttribute('aria-label', `${minutes} minutes and ${String(seconds).padStart(2, '0')} seconds remaining`);
  }

  function setDurationButtonsDisabled(disabled) {
    durationButtons.forEach((button) => {
      button.disabled = disabled;
    });
  }

  function renderPlannedTasks() {
    if (!sessionTaskList || !sessionTaskEmpty) return;

    let tasks = [];
    try {
      const storedTasks = window.localStorage.getItem('hscTodoList');
      const parsedTasks = storedTasks ? JSON.parse(storedTasks) : [];
      if (Array.isArray(parsedTasks)) tasks = parsedTasks;
    } catch {
      tasks = [];
    }

    sessionTaskList.replaceChildren();
    sessionTaskList.hidden = tasks.length === 0;
    sessionTaskEmpty.hidden = tasks.length > 0;

    tasks.forEach((task) => {
      const item = document.createElement('li');
      item.className = `session-task-item${task.done ? ' is-complete' : ''}`;

      const title = document.createElement('span');
      title.className = 'session-task-title';
      title.textContent = task.chapterTitle || task.text || 'Study task';
      item.appendChild(title);

      const details = [task.subjectName, task.taskType];
      if (task.deadline) details.push(`Deadline: ${task.deadline}`);
      const meta = document.createElement('span');
      meta.className = 'session-task-meta';
      meta.textContent = details.filter(Boolean).join(' · ');
      item.appendChild(meta);

      sessionTaskList.appendChild(item);
    });
  }

  function stopTimer() {
    if (intervalId !== null) {
      window.clearInterval(intervalId);
      intervalId = null;
    }
    endTime = null;
  }

  function updateTimer() {
    remainingSeconds = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
    renderTime();

    if (remainingSeconds === 0) {
      stopTimer();
      startButton.disabled = false;
      startButton.textContent = 'Start again';
      pauseButton.disabled = true;
      setDurationButtonsDisabled(false);
      status.textContent = 'Session complete. Take a short break.';
    }
  }

  durationButtons.forEach((button) => {
    button.addEventListener('click', () => {
      if (intervalId !== null) return;
      const minutes = Number(button.dataset.minutes);
      if (!Number.isFinite(minutes) || minutes <= 0) return;

      selectedSeconds = minutes * 60;
      remainingSeconds = selectedSeconds;
      durationButtons.forEach((option) => {
        const isSelected = option === button;
        option.classList.toggle('active', isSelected);
        option.setAttribute('aria-pressed', String(isSelected));
      });
      startButton.textContent = 'Start session';
      pauseButton.disabled = true;
      status.textContent = 'Ready when you are.';
      renderTime();
    });
  });

  startButton.addEventListener('click', () => {
    if (intervalId !== null || remainingSeconds <= 0) return;
    endTime = Date.now() + remainingSeconds * 1000;
    intervalId = window.setInterval(updateTimer, 250);
    startButton.textContent = 'Session in progress';
    startButton.disabled = true;
    pauseButton.disabled = false;
    setDurationButtonsDisabled(true);
    status.textContent = 'Your focus block is in progress.';
    updateTimer();
  });

  pauseButton.addEventListener('click', () => {
    if (intervalId === null) return;
    updateTimer();
    if (intervalId === null) return;
    stopTimer();
    startButton.disabled = false;
    startButton.textContent = 'Resume session';
    pauseButton.disabled = true;
    setDurationButtonsDisabled(false);
    status.textContent = 'Session paused.';
  });

  resetButton.addEventListener('click', () => {
    stopTimer();
    remainingSeconds = selectedSeconds;
    startButton.disabled = false;
    startButton.textContent = 'Start session';
    pauseButton.disabled = true;
    setDurationButtonsDisabled(false);
    status.textContent = 'Timer reset. Ready when you are.';
    renderTime();
  });

  window.addEventListener('storage', (event) => {
    if (event.key === 'hscTodoList' || event.key === null) renderPlannedTasks();
  });
  window.addEventListener('pageshow', renderPlannedTasks);

  renderTime();
  renderPlannedTasks();
})();
