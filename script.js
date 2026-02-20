// Timer State
const state = {
    currentMode: 'work', // 'work', 'short-break', 'long-break'
    timeRemaining: 25 * 60, // in seconds
    isRunning: false,
    intervalId: null,
    sessionCount: 0,
    settings: {
        workDuration: 25,
        shortBreakDuration: 5,
        longBreakDuration: 15,
        soundEnabled: true
    }
};

// DOM Elements
const timerDisplay = document.getElementById('timerDisplay');
const timerMode = document.getElementById('timerMode');
const sessionCount = document.getElementById('sessionCount');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const modeButtons = document.querySelectorAll('.mode-btn');
const timerCircle = document.querySelector('.timer-circle');
const progressCircle = document.querySelector('.progress-ring-circle');
const settingsPanel = document.getElementById('settingsPanel');
const settingsBtn = document.getElementById('settingsBtn');
const saveSettingsBtn = document.getElementById('saveSettings');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadSettings();
    loadSessionCount();
    updateTimerDisplay();
    setupEventListeners();
    updateProgressRing();
});

// Event Listeners
function setupEventListeners() {
    // Mode selection
    modeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            if (!state.isRunning) {
                switchMode(btn.dataset.mode);
            }
        });
    });

    // Control buttons
    startBtn.addEventListener('click', startTimer);
    pauseBtn.addEventListener('click', pauseTimer);
    resetBtn.addEventListener('click', resetTimer);

    // Settings
    settingsBtn.addEventListener('click', () => {
        settingsPanel.classList.add('show');
        populateSettings();
    });

    saveSettingsBtn.addEventListener('click', saveSettings);

    // Close settings on background click
    settingsPanel.addEventListener('click', (e) => {
        if (e.target === settingsPanel) {
            settingsPanel.classList.remove('show');
        }
    });
}

// Timer Functions
function startTimer() {
    if (state.isRunning) return;

    state.isRunning = true;
    startBtn.style.display = 'none';
    pauseBtn.style.display = 'flex';

    state.intervalId = setInterval(() => {
        state.timeRemaining--;

        if (state.timeRemaining <= 0) {
            completeTimer();
            return;
        }

        updateTimerDisplay();
        updateProgressRing();
    }, 1000);
}

function pauseTimer() {
    if (!state.isRunning) return;

    state.isRunning = false;
    clearInterval(state.intervalId);
    startBtn.style.display = 'flex';
    pauseBtn.style.display = 'none';
}

function resetTimer() {
    state.isRunning = false;
    clearInterval(state.intervalId);
    
    // Reset to current mode's duration
    const duration = getCurrentModeDuration();
    state.timeRemaining = duration * 60;
    
    updateTimerDisplay();
    updateProgressRing();
    startBtn.style.display = 'flex';
    pauseBtn.style.display = 'none';
}

function completeTimer() {
    state.isRunning = false;
    clearInterval(state.intervalId);
    
    // Play sound if enabled
    if (state.settings.soundEnabled) {
        playCompletionSound();
    }

    // Add pulse animation
    timerCircle.classList.add('completed');
    setTimeout(() => {
        timerCircle.classList.remove('completed');
    }, 500);

    // Increment session count if work session completed
    if (state.currentMode === 'work') {
        state.sessionCount++;
        saveSessionCount();
        updateSessionCount();
    }

    // Auto-switch to break after work, or work after break
    setTimeout(() => {
        if (state.currentMode === 'work') {
            // Switch to short break after 4 sessions, otherwise long break
            const breakMode = state.sessionCount % 4 === 0 ? 'long-break' : 'short-break';
            switchMode(breakMode);
        } else {
            switchMode('work');
        }
        resetTimer();
    }, 2000);
}

// Mode Functions
function switchMode(mode) {
    state.currentMode = mode;
    
    // Update active button
    modeButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.mode === mode);
    });

    // Update timer circle data attribute for color
    timerCircle.setAttribute('data-mode', mode);

    // Update mode text
    const modeTexts = {
        'work': 'Work Session',
        'short-break': 'Short Break',
        'long-break': 'Long Break'
    };
    timerMode.textContent = modeTexts[mode];

    // Reset timer to new mode's duration
    const duration = getCurrentModeDuration();
    state.timeRemaining = duration * 60;
    
    updateTimerDisplay();
    updateProgressRing();
}

function getCurrentModeDuration() {
    switch (state.currentMode) {
        case 'work':
            return state.settings.workDuration;
        case 'short-break':
            return state.settings.shortBreakDuration;
        case 'long-break':
            return state.settings.longBreakDuration;
        default:
            return 25;
    }
}

// Display Functions
function updateTimerDisplay() {
    const minutes = Math.floor(state.timeRemaining / 60);
    const seconds = state.timeRemaining % 60;
    timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function updateProgressRing() {
    const duration = getCurrentModeDuration() * 60;
    const progress = (duration - state.timeRemaining) / duration;
    const circumference = 2 * Math.PI * 140; // radius = 140
    const offset = circumference * (1 - progress);
    
    progressCircle.style.strokeDashoffset = offset;
}

function updateSessionCount() {
    sessionCount.textContent = state.sessionCount;
}

// Sound Functions
function playCompletionSound() {
    // Create audio context for beep sound
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 800; // Frequency in Hz
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);

    // Play second beep after short delay
    setTimeout(() => {
        const oscillator2 = audioContext.createOscillator();
        const gainNode2 = audioContext.createGain();

        oscillator2.connect(gainNode2);
        gainNode2.connect(audioContext.destination);

        oscillator2.frequency.value = 800;
        oscillator2.type = 'sine';

        gainNode2.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode2.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

        oscillator2.start(audioContext.currentTime);
        oscillator2.stop(audioContext.currentTime + 0.5);
    }, 300);
}

// Settings Functions
function populateSettings() {
    document.getElementById('workDuration').value = state.settings.workDuration;
    document.getElementById('shortBreakDuration').value = state.settings.shortBreakDuration;
    document.getElementById('longBreakDuration').value = state.settings.longBreakDuration;
    document.getElementById('soundEnabled').checked = state.settings.soundEnabled;
}

function saveSettings() {
    const workDuration = parseInt(document.getElementById('workDuration').value);
    const shortBreakDuration = parseInt(document.getElementById('shortBreakDuration').value);
    const longBreakDuration = parseInt(document.getElementById('longBreakDuration').value);
    const soundEnabled = document.getElementById('soundEnabled').checked;

    // Validate inputs
    if (workDuration < 1 || workDuration > 60) {
        alert('Work duration must be between 1 and 60 minutes');
        return;
    }
    if (shortBreakDuration < 1 || shortBreakDuration > 30) {
        alert('Short break must be between 1 and 30 minutes');
        return;
    }
    if (longBreakDuration < 1 || longBreakDuration > 60) {
        alert('Long break must be between 1 and 60 minutes');
        return;
    }

    state.settings = {
        workDuration,
        shortBreakDuration,
        longBreakDuration,
        soundEnabled
    };

    localStorage.setItem('pomodoroSettings', JSON.stringify(state.settings));
    
    // Update current timer if not running
    if (!state.isRunning) {
        const duration = getCurrentModeDuration();
        state.timeRemaining = duration * 60;
        updateTimerDisplay();
        updateProgressRing();
    }

    settingsPanel.classList.remove('show');
}

function loadSettings() {
    const saved = localStorage.getItem('pomodoroSettings');
    if (saved) {
        try {
            state.settings = { ...state.settings, ...JSON.parse(saved) };
        } catch (e) {
            console.error('Error loading settings:', e);
        }
    }

    // Initialize timer with loaded settings
    state.timeRemaining = state.settings.workDuration * 60;
}

function loadSessionCount() {
    const saved = localStorage.getItem('pomodoroSessionCount');
    if (saved) {
        try {
            state.sessionCount = parseInt(saved) || 0;
        } catch (e) {
            state.sessionCount = 0;
        }
    }
    updateSessionCount();
}

function saveSessionCount() {
    localStorage.setItem('pomodoroSessionCount', state.sessionCount.toString());
}

// Prevent page from closing during active timer (optional)
window.addEventListener('beforeunload', (e) => {
    if (state.isRunning) {
        e.preventDefault();
        e.returnValue = 'Timer is running. Are you sure you want to leave?';
    }
});
