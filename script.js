// ============================================
// Mobile Navigation
// ============================================
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');
const menuIcon = mobileMenuBtn.querySelector('.menu-icon');
const closeIcon = mobileMenuBtn.querySelector('.close-icon');

mobileMenuBtn.addEventListener('click', () => {
  const isOpen = !mobileNav.classList.contains('hidden');
  
  if (isOpen) {
    mobileNav.classList.add('hidden');
    menuIcon.classList.remove('hidden');
    closeIcon.classList.add('hidden');
  } else {
    mobileNav.classList.remove('hidden');
    menuIcon.classList.add('hidden');
    closeIcon.classList.remove('hidden');
  }
});

// Close mobile menu when clicking a link
mobileNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileNav.classList.add('hidden');
    menuIcon.classList.remove('hidden');
    closeIcon.classList.add('hidden');
  });
});

// ============================================
// Breathing Exercise
// ============================================
const breathingCircles = document.getElementById('breathingCircles');
const countdownEl = document.getElementById('countdown');
const phaseEl = document.getElementById('phase');
const cycleCountEl = document.getElementById('cycleCount');
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');

const phaseDurations = {
  inhale: 4,
  hold: 4,
  exhale: 4,
  rest: 2
};

const phaseMessages = {
  inhale: 'Breathe In',
  hold: 'Hold',
  exhale: 'Breathe Out',
  rest: 'Rest'
};

let isActive = false;
let currentPhase = 'inhale';
let countdown = 4;
let cycles = 0;
let breathingInterval = null;

function updateBreathingUI() {
  countdownEl.textContent = countdown;
  phaseEl.textContent = phaseMessages[currentPhase];
  cycleCountEl.textContent = cycles;
  
  // Update circle expansion
  if (isActive && (currentPhase === 'inhale' || currentPhase === 'hold')) {
    breathingCircles.classList.add('expanded');
  } else {
    breathingCircles.classList.remove('expanded');
  }
  
  if (isActive) {
    breathingCircles.classList.add('active');
  } else {
    breathingCircles.classList.remove('active');
  }
}

function getNextPhase(phase) {
  switch (phase) {
    case 'inhale': return 'hold';
    case 'hold': return 'exhale';
    case 'exhale': return 'rest';
    case 'rest': return 'inhale';
    default: return 'inhale';
  }
}

function startBreathing() {
  isActive = true;
  startBtn.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/></svg>
    Pause
  `;
  
  breathingInterval = setInterval(() => {
    countdown--;
    
    if (countdown <= 0) {
      if (currentPhase === 'rest') {
        cycles++;
      }
      currentPhase = getNextPhase(currentPhase);
      countdown = phaseDurations[currentPhase];
    }
    
    updateBreathingUI();
  }, 1000);
  
  updateBreathingUI();
}

function pauseBreathing() {
  isActive = false;
  clearInterval(breathingInterval);
  startBtn.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 3 20 12 6 21 6 3"/></svg>
    Start
  `;
  updateBreathingUI();
}

function resetBreathing() {
  pauseBreathing();
  currentPhase = 'inhale';
  countdown = 4;
  cycles = 0;
  updateBreathingUI();
}

startBtn.addEventListener('click', () => {
  if (isActive) {
    pauseBreathing();
  } else {
    startBreathing();
  }
});

resetBtn.addEventListener('click', resetBreathing);

// ============================================
// Affirmations
// ============================================
const affirmations = [
  "I am worthy of love and kindness.",
  "I choose peace over worry.",
  "I am stronger than my challenges.",
  "I release what I cannot control.",
  "I am exactly where I need to be.",
  "My mind is calm and my heart is at peace.",
  "I breathe in relaxation, I breathe out tension.",
  "I trust the journey of my life.",
  "I am grateful for this present moment.",
  "I deserve rest and self-care.",
  "I am becoming the best version of myself.",
  "My peace is more important than perfection.",
  "I let go of negative thoughts with each breath.",
  "I am capable of handling whatever comes my way.",
  "I choose joy and positivity today."
];

const affirmationText = document.getElementById('affirmationText');
const favoriteBtn = document.getElementById('favoriteBtn');
const nextAffirmationBtn = document.getElementById('nextAffirmationBtn');
const affirmationDots = document.getElementById('affirmationDots');
const favoritesCountEl = document.getElementById('favoritesCount');
const favoritesNumberEl = document.getElementById('favoritesNumber');

let currentAffirmationIndex = 0;
let favorites = [];

// Create dots
affirmations.forEach((_, index) => {
  const dot = document.createElement('div');
  dot.className = 'affirmation-dot' + (index === 0 ? ' active' : '');
  dot.dataset.index = index;
  affirmationDots.appendChild(dot);
});

function updateAffirmationUI() {
  affirmationText.textContent = `"${affirmations[currentAffirmationIndex]}"`;
  
  // Update favorite button
  if (favorites.includes(currentAffirmationIndex)) {
    favoriteBtn.classList.add('active');
  } else {
    favoriteBtn.classList.remove('active');
  }
  
  // Update dots
  document.querySelectorAll('.affirmation-dot').forEach((dot, index) => {
    dot.classList.remove('active', 'favorite');
    if (index === currentAffirmationIndex) {
      dot.classList.add('active');
    }
    if (favorites.includes(index)) {
      dot.classList.add('favorite');
    }
  });
  
  // Update favorites count
  if (favorites.length > 0) {
    favoritesCountEl.classList.remove('hidden');
    favoritesNumberEl.textContent = favorites.length;
  } else {
    favoritesCountEl.classList.add('hidden');
  }
}

nextAffirmationBtn.addEventListener('click', () => {
  affirmationText.classList.add('fade-out');
  
  setTimeout(() => {
    currentAffirmationIndex = (currentAffirmationIndex + 1) % affirmations.length;
    updateAffirmationUI();
    affirmationText.classList.remove('fade-out');
  }, 300);
});

favoriteBtn.addEventListener('click', () => {
  if (favorites.includes(currentAffirmationIndex)) {
    favorites = favorites.filter(i => i !== currentAffirmationIndex);
  } else {
    favorites.push(currentAffirmationIndex);
  }
  updateAffirmationUI();
});

// ============================================
// Feelings Journal
// ============================================
const moodOptions = document.getElementById('moodOptions');
const journalText = document.getElementById('journalText');
const charCountEl = document.getElementById('charCount');
const saveJournalBtn = document.getElementById('saveJournalBtn');

let selectedMood = null;

moodOptions.querySelectorAll('.mood-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    moodOptions.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    selectedMood = btn.dataset.mood;
  });
});

journalText.addEventListener('input', () => {
  const length = journalText.value.length;
  charCountEl.textContent = length;
  
  if (length > 500) {
    journalText.value = journalText.value.substring(0, 500);
    charCountEl.textContent = 500;
  }
});

saveJournalBtn.addEventListener('click', () => {
  const entry = {
    mood: selectedMood,
    text: journalText.value,
    timestamp: new Date().toISOString()
  };
  
  // Save to localStorage
  const entries = JSON.parse(localStorage.getItem('journalEntries') || '[]');
  entries.push(entry);
  localStorage.setItem('journalEntries', JSON.stringify(entries));
  
  // Show confirmation
  alert('Your journal entry has been saved! 🙏');
  
  // Reset form
  journalText.value = '';
  charCountEl.textContent = '0';
  moodOptions.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('selected'));
  selectedMood = null;
});

// ============================================
// Smooth Scroll for Anchor Links
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Initialize UI
updateBreathingUI();
updateAffirmationUI();