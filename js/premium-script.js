class PremiumMatrixClock {
  constructor() {
    this.timeElm = document.getElementById('time');
    this.dateElm = document.getElementById('dateDisplay');
    this.timezoneElm = document.getElementById('timezoneDisplay');
    this.matrixBg = document.getElementById('matrixBg');
    this.themeSelector = document.getElementById('themeSelector');
    
    this.currentTheme = 'matrix';
    this.soundEnabled = true;
    this.isFullscreen = false;
    
    this.digitPatterns = {
      0: [1,2,3,5,6,7],
      1: [3,7],
      2: [2,3,4,5,6],
      3: [2,3,4,6,7],
      4: [1,3,4,7],
      5: [1,2,4,6,7],
      6: [1,2,4,5,6,7],
      7: [2,3,7],
      8: [1,2,3,4,5,6,7],
      9: [1,2,3,4,6,7]
    };
    
    this.init();
  }
  
  init() {
    this.setupEventListeners();
    this.startClock();
    this.createMatrixBackground();
    this.updateDateTime();
    this.setupMouseTracking();
  }
  
  setupEventListeners() {
    // Theme button
    document.getElementById('themeBtn').addEventListener('click', () => {
      this.themeSelector.classList.toggle('active');
    });
    
    // Sound button
    document.getElementById('soundBtn').addEventListener('click', () => {
      this.toggleSound();
    });
    
    // Fullscreen button
    document.getElementById('fullscreenBtn').addEventListener('click', () => {
      this.toggleFullscreen();
    });
    
    // Theme options
    document.querySelectorAll('.theme-option').forEach(option => {
      option.addEventListener('click', (e) => {
        this.changeTheme(e.target.dataset.theme);
        this.themeSelector.classList.remove('active');
      });
    });
    
    // Close theme selector when clicking outside
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.controls') && !e.target.closest('.theme-selector')) {
        this.themeSelector.classList.remove('active');
      }
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      switch(e.key) {
        case 'f':
        case 'F':
          this.toggleFullscreen();
          break;
        case 't':
        case 'T':
          this.cycleTheme();
          break;
        case 's':
        case 'S':
          this.toggleSound();
          break;
      }
    });
  }
  
  setupMouseTracking() {
    const doc = document.documentElement;
    
    document.addEventListener('mousemove', (e) => {
      const { clientWidth, clientHeight } = doc;
      const x = (e.clientX - clientWidth / 2) / clientWidth;
      const y = (e.clientY - clientHeight / 2) / clientHeight;
      
      doc.style.setProperty('--mouse-x', x);
      doc.style.setProperty('--mouse-y', y);
    });
  }
  
  startClock() {
    this.updateTime();
    setInterval(() => this.updateTime(), 1000);
    setInterval(() => this.updateDateTime(), 60000);
  }
  
  updateTime() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    this.timeElm.setAttribute('data-hours', hours);
    this.timeElm.setAttribute('data-minutes', minutes);
    this.timeElm.setAttribute('data-seconds', seconds);
    
    this.updateDigitDisplay(hours, minutes, seconds);
    
    if (this.soundEnabled && seconds === '00') {
      this.playSound('tick');
    }
  }
  
  updateDigitDisplay(hours, minutes, seconds) {
    const timeString = hours + minutes + seconds;
    const digitGroups = this.timeElm.querySelectorAll('.digit-group');
    
    let digitIndex = 0;
    digitGroups.forEach(group => {
      const digits = group.querySelectorAll('.digit');
      digits.forEach(digit => {
        const number = parseInt(timeString[digitIndex]);
        this.setDigitPattern(digit, number);
        digitIndex++;
      });
    });
  }
  
  setDigitPattern(digitElm, number) {
    const lines = digitElm.querySelectorAll('.line');
    const pattern = this.digitPatterns[number] || [];
    
    lines.forEach((line, index) => {
      const lineNumber = index + 1;
      const isActive = pattern.includes(lineNumber);
      
      if (isActive) {
        line.style.opacity = '1';
        line.style.transform = 'translateZ(0)';
      } else {
        line.style.opacity = '0.1';
        line.style.transform = 'translateZ(-3vmin)';
      }
    });
  }
  
  updateDateTime() {
    const now = new Date();
    const dateOptions = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    
    this.dateElm.textContent = now.toLocaleDateString('en-US', dateOptions);
    this.timezoneElm.textContent = Intl.DateTimeFormat().resolvedOptions().timeZone;
  }
  
  changeTheme(theme) {
    this.currentTheme = theme;
    document.body.setAttribute('data-theme', theme);
    
    // Add theme-specific effects
    if (theme === 'hologram') {
      this.addHologramEffect();
    }
    
    this.playSound('beep');
  }
  
  cycleTheme() {
    const themes = ['matrix', 'cyber', 'neon', 'hologram'];
    const currentIndex = themes.indexOf(this.currentTheme);
    const nextIndex = (currentIndex + 1) % themes.length;
    this.changeTheme(themes[nextIndex]);
  }
  
  toggleSound() {
    this.soundEnabled = !this.soundEnabled;
    const soundIcon = document.querySelector('.icon-sound');
    const soundBtn = document.getElementById('soundBtn');
    
    if (this.soundEnabled) {
      soundIcon.classList.remove('muted');
      soundBtn.title = 'Mute Sound';
    } else {
      soundIcon.classList.add('muted');
      soundBtn.title = 'Enable Sound';
    }
  }
  
  toggleFullscreen() {
    if (!this.isFullscreen) {
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
    this.isFullscreen = !this.isFullscreen;
  }
  
  addHologramEffect() {
    const digits = document.querySelectorAll('.digit');
    digits.forEach(digit => {
      digit.style.animation = 'hologram 3s ease-in-out infinite';
    });
  }
  
  createMatrixBackground() {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    this.matrixBg.appendChild(canvas);
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
    const charArray = chars.split('');
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops = Array(Math.floor(columns)).fill(1);
    
    const drawMatrix = () => {
      ctx.fillStyle = 'rgba(13, 17, 23, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      ctx.fillStyle = getComputedStyle(document.documentElement)
        .getPropertyValue('--primary-color');
      ctx.font = `${fontSize}px monospace`;
      
      for (let i = 0; i < drops.length; i++) {
        const text = charArray[Math.floor(Math.random() * charArray.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };
    
    setInterval(drawMatrix, 50);
    
    // Resize handler
    window.addEventListener('resize', () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    });
  }
  
  playSound(type) {
    if (!this.soundEnabled) return;
    
    // Create audio context for sound effects
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    switch(type) {
      case 'tick':
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        break;
      case 'beep':
        oscillator.frequency.setValueAtTime(1000, audioContext.currentTime);
        gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
        break;
    }
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.2);
  }
}

// Initialize the premium clock when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new PremiumMatrixClock();
});

// Add some global enhancements
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    // Pause animations when tab is not visible
    document.body.style.animationPlayState = 'paused';
  } else {
    // Resume animations when tab becomes visible
    document.body.style.animationPlayState = 'running';
  }
});