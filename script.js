// ==================== GAME DATA ====================

const levels = [
    // Easy (1-20)
    { word: "APPLE", hint: "A common red or green fruit", category: "Food" },
    { word: "HOUSE", hint: "Where people live", category: "Places" },
    { word: "WATER", hint: "Essential liquid for life", category: "Nature" },
    { word: "PIANO", hint: "Musical instrument with keys", category: "Music" },
    { word: "OCEAN", hint: "Large body of salt water", category: "Nature" },
    { word: "TIGER", hint: "Large striped wild cat", category: "Animals" },
    { word: "ROBOT", hint: "Mechanical automated being", category: "Tech" },
    { word: "PIZZA", hint: "Italian dish with cheese and toppings", category: "Food" },
    { word: "SPACE", hint: "The final frontier", category: "Science" },
    { word: "DANCE", hint: "Move rhythmically to music", category: "Art" },
    { word: "FLAME", hint: "Hot burning gas", category: "Nature" },
    { word: "BREAD", hint: "Baked food made from dough", category: "Food" },
    { word: "CHAIR", hint: "Furniture for sitting", category: "Objects" },
    { word: "SMILE", hint: "Expression of happiness", category: "Emotions" },
    { word: "CLOCK", hint: "Device that tells time", category: "Objects" },
    { word: "PLANT", hint: "Living organism that grows in soil", category: "Nature" },
    { word: "SHOES", hint: "Footwear", category: "Clothing" },
    { word: "CLOUD", hint: "White fluffy sky formation", category: "Weather" },
    { word: "MOUSE", hint: "Small rodent or computer peripheral", category: "Animals" },
    { word: "PHONE", hint: "Device for communication", category: "Tech" },
    
    // Medium (21-40)
    { word: "BRAIN", hint: "Organ for thinking", category: "Body" },
    { word: "HEART", hint: "Organ that pumps blood", category: "Body" },
    { word: "LIGHT", hint: "Opposite of dark", category: "Physics" },
    { word: "MUSIC", hint: "Art of organized sound", category: "Art" },
    { word: "EARTH", hint: "Our home planet", category: "Space" },
    { word: "MONEY", hint: "Medium of exchange", category: "Economy" },
    { word: "SNAKE", hint: "Legless reptile", category: "Animals" },
    { word: "TRAIN", hint: "Transportation on rails", category: "Transport" },
    { word: "BEACH", hint: "Sandy shore by water", category: "Places" },
    { word: "SUGAR", hint: "Sweet crystalline substance", category: "Food" },
    { word: "GHOST", hint: "Spirit of a dead person", category: "Mythology" },
    { word: "KNIFE", hint: "Cutting utensil", category: "Objects" },
    { word: "ZEBRA", hint: "Striped African animal", category: "Animals" },
    { word: "LEMON", hint: "Sour yellow citrus", category: "Food" },
    { word: "DREAM", hint: "Series of thoughts during sleep", category: "Mind" },
    { word: "RIVER", hint: "Large natural stream", category: "Nature" },
    { word: "TABLE", hint: "Furniture with flat surface", category: "Objects" },
    { word: "FRUIT", hint: "Sweet edible plant product", category: "Food" },
    { word: "STORM", hint: "Severe weather condition", category: "Weather" },
    { word: "GRASS", hint: "Green ground cover", category: "Nature" },
    
    // Hard (41-60)
    { word: "BANANA", hint: "Long yellow curved fruit", category: "Food" },
    { word: "CASTLE", hint: "Fortified medieval building", category: "Places" },
    { word: "DOCTOR", hint: "Medical professional", category: "Jobs" },
    { word: "ELEVEN", hint: "Number after ten", category: "Numbers" },
    { word: "FOREST", hint: "Large area covered with trees", category: "Nature" },
    { word: "GARDEN", hint: "Outdoor space for growing plants", category: "Places" },
    { word: "HAMMER", hint: "Tool for hitting nails", category: "Tools" },
    { word: "ISLAND", hint: "Land surrounded by water", category: "Geography" },
    { word: "JUNGLE", hint: "Dense tropical forest", category: "Nature" },
    { word: "KITTEN", hint: "Young cat", category: "Animals" },
    { word: "LADDER", hint: "Climbing equipment with steps", category: "Objects" },
    { word: "MONKEY", hint: "Primate that loves bananas", category: "Animals" },
    { word: "NATURE", hint: "Physical world and its features", category: "Science" },
    { word: "ORANGE", hint: "Citrus fruit and color", category: "Food" },
    { word: "PALACE", hint: "Grand residence of royalty", category: "Places" },
    { word: "QUEEN", hint: "Female monarch", category: "People" },
    { word: "RABBIT", hint: "Small hopping mammal", category: "Animals" },
    { word: "SUMMER", hint: "Hottest season of the year", category: "Seasons" },
    { word: "TUNNEL", hint: "Underground passage", category: "Structures" },
    { word: "UNICORN", hint: "Mythical horse with one horn", category: "Fantasy" },
    
    // Expert (61-80)
    { word: "ADVENTURE", hint: "Exciting unusual experience", category: "Experience" },
    { word: "BUTTERFLY", hint: "Insect with colorful wings", category: "Animals" },
    { word: "COUNTRY", hint: "Nation with its own government", category: "Geography" },
    { word: "DIAMOND", hint: "Precious gemstone", category: "Minerals" },
    { word: "ECLIPSE", hint: "Blocking of light by celestial body", category: "Astronomy" },
    { word: "FREEDOM", hint: "State of being free", category: "Concepts" },
    { word: "GALAXY", hint: "System of millions of stars", category: "Space" },
    { word: "HISTORY", hint: "Study of past events", category: "Education" },
    { word: "ICEBERG", hint: "Large floating mass of ice", category: "Nature" },
    { word: "JOURNEY", hint: "Travel from one place to another", category: "Travel" },
    { word: "KINGDOM", hint: "Territory ruled by a king", category: "Politics" },
    { word: "LIBRARY", hint: "Place with collection of books", category: "Places" },
    { word: "MOUNTAIN", hint: "Large natural elevation", category: "Geography" },
    { word: "NOTEBOOK", hint: "Book for writing notes", category: "Objects" },
    { word: "OLYMPIC", hint: "International sports competition", category: "Sports" },
    { word: "PYRAMID", hint: "Ancient triangular structure", category: "History" },
    { word: "RAINBOW", hint: "Colorful arc in the sky", category: "Weather" },
    { word: "SILENCE", hint: "Complete absence of sound", category: "Concepts" },
    { word: "TELESCOPE", hint: "Instrument for viewing distant objects", category: "Science" },
    { word: "UNIVERSE", hint: "All existing matter and space", category: "Space" },
    
    // Master (81-100)
    { word: "ASTRONAUT", hint: "Person trained to travel in space", category: "Space" },
    { word: "BIRTHDAY", hint: "Annual celebration of birth", category: "Events" },
    { word: "CHOCOLATE", hint: "Sweet brown food made from cacao", category: "Food" },
    { word: "DINOSAUR", hint: "Extinct prehistoric reptile", category: "History" },
    { word: "ELEPHANT", hint: "Largest land mammal", category: "Animals" },
    { word: "FESTIVAL", hint: "Day of celebration", category: "Events" },
    { word: "GRAVITY", hint: "Force that attracts objects to Earth", category: "Physics" },
    { word: "HOSPITAL", hint: "Place for medical treatment", category: "Places" },
    { word: "JASMINE", hint: "Fragrant white flower", category: "Plants" },
    { word: "KANGAROO", hint: "Australian hopping marsupial", category: "Animals" },
    { word: "LIGHTNING", hint: "Electrical discharge in sky", category: "Weather" },
    { word: "MYSTERY", hint: "Something difficult to explain", category: "Concepts" },
    { word: "ORCHESTRA", hint: "Large group of musicians", category: "Music" },
    { word: "PAINTING", hint: "Art created with colors", category: "Art" },
    { word: "QUESTION", hint: "Sentence worded to get information", category: "Language" },
    { word: "RADIATION", hint: "Energy emitted as waves", category: "Physics" },
    { word: "SYMPHONY", hint: "Elaborate musical composition", category: "Music" },
    { word: "TELESCOPE", hint: "Instrument for viewing stars", category: "Science" },
    { word: "VOLCANO", hint: "Mountain that erupts lava", category: "Nature" },
    { word: "WHISPER", hint: "Speak very softly", category: "Communication" },
    
    // Legend (101-150)
    { word: "EXTRAORDINARY", hint: "Very unusual or remarkable", category: "Adjectives" },
    { word: "ARCHITECTURE", hint: "Art and science of building design", category: "Art" },
    { word: "BIODIVERSITY", hint: "Variety of life in the world", category: "Science" },
    { word: "CONSCIOUSNESS", hint: "State of being aware", category: "Mind" },
    { word: "DESTINATION", hint: "Place to which someone is going", category: "Travel" },
    { word: "ELECTRICITY", hint: "Form of energy from charged particles", category: "Physics" },
    { word: "FRIENDSHIP", hint: "Relationship between friends", category: "Emotions" },
    { word: "GENERATION", hint: "All people born at about the same time", category: "People" },
    { word: "HAPPINESS", hint: "State of being happy", category: "Emotions" },
    { word: "IMAGINATION", hint: "Ability to form mental images", category: "Mind" },
    { word: "JOURNALISM", hint: "Activity of writing news", category: "Career" },
    { word: "KNOWLEDGE", hint: "Information and skills acquired", category: "Education" },
    { word: "LABORATORY", hint: "Room for scientific experiments", category: "Science" },
    { word: "METROPOLIS", hint: "Very large city", category: "Places" },
    { word: "NAVIGATION", hint: "Process of planning and following a route", category: "Travel" },
    { word: "OBSERVATORY", hint: "Building for observing stars", category: "Science" },
    { word: "PHILOSOPHY", hint: "Study of fundamental questions", category: "Education" },
    { word: "QUANTUM", hint: "Discrete quantity of energy", category: "Physics" },
    { word: "REVOLUTION", hint: "Forcible overthrow of government", category: "History" },
    { word: "SATELLITE", hint: "Object orbiting a planet", category: "Space" },
    { word: "TECHNOLOGY", hint: "Application of scientific knowledge", category: "Tech" },
    { word: "UNDERWATER", hint: "Beneath the surface of water", category: "Nature" },
    { word: "VEGETATION", hint: "Plants of a particular region", category: "Nature" },
    { word: "WILDERNESS", hint: "Uncultivated uninhabited region", category: "Nature" },
    { word: "XENOPHOBIA", hint: "Fear of foreigners", category: "Psychology" },
    { word: "YESTERDAY", hint: "Day before today", category: "Time" },
    { word: "ZOOLOGICAL", hint: "Relating to the study of animals", category: "Science" },
    { word: "ATMOSPHERE", hint: "Gases surrounding Earth", category: "Science" },
    { word: "BRILLIANT", hint: "Exceptionally clever or talented", category: "Adjectives" },
    { word: "CELEBRATION", hint: "Act of celebrating", category: "Events" },
    { word: "DEMOCRACY", hint: "Government by the people", category: "Politics" },
    { word: "ECOSYSTEM", hint: "Biological community of organisms", category: "Science" },
    { word: "FREQUENCY", hint: "Rate at which something occurs", category: "Science" },
    { word: "GEOGRAPHY", hint: "Study of Earth's features", category: "Education" },
    { word: "HARMONY", hint: "Agreement or concord", category: "Music" },
    { word: "INFINITY", hint: "Endless or unlimited space", category: "Math" },
    { word: "JUSTICE", hint: "Quality of being fair", category: "Law" },
    { word: "KINGDOM", hint: "Territory ruled by a king", category: "Politics" },
    { word: "LANGUAGE", hint: "Method of human communication", category: "Communication" },
    { word: "MAGNIFICENT", hint: "Extremely beautiful or impressive", category: "Adjectives" },
    { word: "NUTRITION", hint: "Process of providing food", category: "Health" },
    { word: "OPPORTUNITY", hint: "Chance for advancement", category: "Business" },
    { word: "PERSEVERANCE", hint: "Continued effort despite difficulties", category: "Character" },
    { word: "RENAISSANCE", hint: "Revival of art and literature", category: "History" },
    { word: "SUSTAINABLE", hint: "Able to be maintained", category: "Environment" },
    { word: "TEMPERATURE", hint: "Degree of heat or cold", category: "Science" },
    { word: "UNDERSTANDING", hint: "Ability to comprehend", category: "Mind" },
    { word: "VIBRATION", hint: "Oscillation of a particle", category: "Physics" },
    { word: "WONDERFUL", hint: "Inspiring delight or pleasure", category: "Adjectives" },
    { word: "YOUNGSTER", hint: "Child or young person", category: "People" },
    { word: "ZEALOUS", hint: "Showing great energy", category: "Character" }
];

const dailyWords = [
    { word: "MYSTERIOUS", hint: "Difficult to understand", category: "Adjectives" },
    { word: "ADVENTUROUS", hint: "Willing to take risks", category: "Character" },
    { word: "BEAUTIFUL", hint: "Pleasing to the senses", category: "Adjectives" },
    { word: "CHALLENGE", hint: "Task testing abilities", category: "Concepts" },
    { word: "DETERMINATION", hint: "Firmness of purpose", category: "Character" },
    { word: "ENCHANTING", hint: "Delightfully charming", category: "Adjectives" },
    { word: "FASCINATING", hint: "Extremely interesting", category: "Adjectives" },
    { word: "GRATITUDE", hint: "Quality of being thankful", category: "Emotions" },
    { word: "HILARIOUS", hint: "Extremely amusing", category: "Emotions" },
    { word: "INSPIRATION", hint: "Process of being mentally stimulated", category: "Mind" },
    { word: "JUBILANT", hint: "Feeling great happiness", category: "Emotions" },
    { word: "KINDNESS", hint: "Quality of being friendly", category: "Character" },
    { word: "LUMINOUS", hint: "Full of or shedding light", category: "Physics" },
    { word: "MARVELOUS", hint: "Causing great wonder", category: "Adjectives" },
    { word: "NEBULA", hint: "Cloud of gas in space", category: "Space" },
    { word: "OPTIMISTIC", hint: "Hopeful about the future", category: "Character" },
    { word: "PASSIONATE", hint: "Showing intense emotion", category: "Emotions" },
    { word: "QUINTESSENTIAL", hint: "Perfect example of a class", category: "Adjectives" },
    { word: "RADIANT", hint: "Sending out light", category: "Physics" },
    { word: "SPECTACULAR", hint: "Beautiful in a dramatic way", category: "Adjectives" },
    { word: "TRANQUIL", hint: "Free from disturbance", category: "Nature" },
    { word: "UNSTOPPABLE", hint: "Impossible to stop", category: "Character" },
    { word: "VICTORIOUS", hint: "Having won a victory", category: "Achievement" },
    { word: "WISDOM", hint: "Quality of having experience", category: "Mind" },
    { word: "EXUBERANT", hint: "Filled with energy", category: "Emotions" },
    { word: "YOUTHFUL", hint: "Young or seeming young", category: "Adjectives" },
    { word: "ZESTFUL", hint: "Full of enthusiasm", category: "Character" },
    { word: "ASTRONOMICAL", hint: "Extremely large", category: "Science" },
    { word: "BREATHTAKING", hint: "Astonishing or awe-inspiring", category: "Adjectives" },
    { word: "CAPTIVATING", hint: "Attracting interest", category: "Adjectives" },
    { word: "DAZZLING", hint: "Extremely bright or impressive", category: "Adjectives" }
];

// ==================== GAME STATE ====================

let currentLevel = 1;
let currentWord = "";
let scrambledLetters = [];
let selectedLetters = [];
let score = 0;
let completedLevels = new Set();
let hintsUsed = 0;
let isDailyChallenge = false;
let dailyStreak = 0;
let lastPlayedDate = null;
let notificationPermission = false;
let countdownInterval = null;

// ==================== INITIALIZATION ====================

function init() {
    loadProgress();
    updateHomeScreen();
    checkDailyStatus();
    setupNotifications();
    startCountdownTimer();
}

function loadProgress() {
    const saved = localStorage.getItem('wordPuzzleProgress');
    if (saved) {
        const data = JSON.parse(saved);
        completedLevels = new Set(data.completed || []);
        currentLevel = data.currentLevel || 1;
        score = data.score || 0;
        dailyStreak = data.dailyStreak || 0;
        lastPlayedDate = data.lastPlayedDate || null;
    }
}

function saveProgress() {
    localStorage.setItem('wordPuzzleProgress', JSON.stringify({
        completed: Array.from(completedLevels),
        currentLevel: currentLevel,
        score: score,
        dailyStreak: dailyStreak,
        lastPlayedDate: lastPlayedDate
    }));
}

// ==================== NAVIGATION ====================

function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
    window.scrollTo(0, 0);
}

function updateHomeScreen() {
    document.getElementById('homeLevelDisplay').textContent = currentLevel;
    document.getElementById('homeScoreDisplay').textContent = score;
    document.getElementById('homeCompletedDisplay').textContent = `${completedLevels.size}/${levels.length}`;
    document.getElementById('streakDisplay').textContent = `🔥 ${dailyStreak}`;
    
    const progress = (completedLevels.size / levels.length) * 100;
    document.getElementById('homeProgressBar').style.width = progress + '%';
    document.getElementById('homeProgressText').textContent = `${Math.round(progress)}% Complete`;
}

function startGame() {
    isDailyChallenge = false;
    showPage('gamePage');
    document.getElementById('gameSubtitle').textContent = "Unscramble the words, unlock the levels!";
    startLevel(currentLevel);
}

function goHome() {
    showPage('homePage');
    updateHomeScreen();
    checkDailyStatus();
    saveProgress();
}

function showLevelSelectFromHome() {
    showLevelSelect();
}

// ==================== DAILY CHALLENGE ====================

function setupNotifications() {
    const bannerDismissed = localStorage.getItem('notifBannerDismissed');
    const permission = Notification.permission;
    
    if (!bannerDismissed && permission === 'default') {
        setTimeout(() => {
            document.getElementById('notifBanner').style.display = 'flex';
        }, 1000);
    }
    
    if (permission === 'granted') {
        notificationPermission = true;
        scheduleDailyNotification();
    }
}

function requestNotificationPermission() {
    if (!("Notification" in window)) {
        showToast("❌ Notifications not supported");
        dismissNotifBanner();
        return;
    }
    
    Notification.requestPermission().then(permission => {
        if (permission === "granted") {
            notificationPermission = true;
            showToast("✅ Daily reminders enabled!");
            scheduleDailyNotification();
            setTimeout(() => {
                new Notification("Word Puzzle Quest", {
                    body: "🔥 Your daily challenge is ready! Come back every day to build your streak!",
                    icon: "📅"
                });
            }, 2000);
        } else {
            showToast("❌ Notifications disabled");
        }
        dismissNotifBanner();
    });
}

function dismissNotifBanner() {
    document.getElementById('notifBanner').style.display = 'none';
    localStorage.setItem('notifBannerDismissed', 'true');
}

function scheduleDailyNotification() {
    if (!notificationPermission) return;
    
    setInterval(() => {
        const now = new Date();
        if (now.getHours() === 9 && now.getMinutes() === 0) {
            sendDailyNotification();
        }
    }, 60000);
}

function sendDailyNotification() {
    if (lastPlayedDate !== new Date().toDateString()) {
        new Notification("🔥 Daily Challenge Ready!", {
            body: `${dailyStreak > 0 ? dailyStreak + ' day streak! ' : ''}Your daily word puzzle is waiting!`,
            icon: "📅",
            requireInteraction: true
        });
    }
}

function getDailyWord() {
    const today = new Date();
    const index = (today.getFullYear() * 365 + today.getMonth() * 31 + today.getDate()) % dailyWords.length;
    return dailyWords[index];
}

function checkDailyStatus() {
    const today = new Date().toDateString();
    const dailyCard = document.getElementById('dailyCard');
    const dailyStatus = document.getElementById('dailyWordStatus');
    const badge = document.getElementById('dailyBadge');
    const countdownBox = document.getElementById('countdownBox');
    
    if (lastPlayedDate === today) {
        dailyCard.classList.add('disabled', 'completed');
        badge.classList.add('hidden');
        dailyStatus.textContent = "✓ Completed! Come back tomorrow!";
        countdownBox.style.display = 'block';
        document.querySelector('.daily-reward').style.display = 'none';
    } else {
        dailyCard.classList.remove('disabled', 'completed');
        badge.classList.remove('hidden');
        dailyStatus.textContent = "🔥 Tap to solve today's puzzle!";
        countdownBox.style.display = 'none';
        document.querySelector('.daily-reward').style.display = 'block';
    }
}

function startDailyChallenge() {
    const today = new Date().toDateString();
    if (lastPlayedDate === today) {
        showToast("⏳ Already completed today!");
        return;
    }
    
    isDailyChallenge = true;
    const dailyData = getDailyWord();
    currentWord = dailyData.word;
    selectedLetters = [];
    hintsUsed = 0;
    
    showPage('gamePage');
    document.getElementById('gameSubtitle').textContent = "Daily Challenge - Solve for 50 bonus points!";
    document.getElementById('levelDisplay').textContent = "DAILY";
    document.getElementById('hintBox').innerHTML = `
        <strong>Category:</strong> ${dailyData.category}<br>
        <span style="color: var(--text-muted);">${dailyData.hint}</span>
    `;
    
    scrambledLetters = currentWord.split('').sort(() => Math.random() - 0.5);
    renderLetterBank();
    renderWordSlots();
    updateProgress();
}

function startCountdownTimer() {
    updateCountdown();
    countdownInterval = setInterval(updateCountdown, 1000);
}

function updateCountdown() {
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);
    
    const diff = tomorrow - now;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    const timerText = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    document.getElementById('countdownTimer').textContent = timerText;
}

// ==================== GAME LOGIC ====================

function startLevel(level) {
    currentLevel = level;
    const levelData = levels[level - 1];
    currentWord = levelData.word;
    selectedLetters = [];
    hintsUsed = 0;
    
    document.getElementById('levelDisplay').textContent = `Level ${level}`;
    document.getElementById('hintBox').innerHTML = `
        <strong>Category:</strong> ${levelData.category}<br>
        <span style="color: var(--text-muted);">${levelData.hint}</span>
    `;
    
    scrambledLetters = currentWord.split('').sort(() => Math.random() - 0.5);
    renderLetterBank();
    renderWordSlots();
    updateProgress();
    
    document.getElementById('gameArea').classList.add('fade-in');
    setTimeout(() => document.getElementById('gameArea').classList.remove('fade-in'), 500);
}

function renderLetterBank() {
    const bank = document.getElementById('letterBank');
    bank.innerHTML = '';
    
    scrambledLetters.forEach((letter, index) => {
        const tile = document.createElement('div');
        tile.className = 'letter-tile';
        tile.textContent = letter;
        tile.dataset.index = index;
        tile.onclick = () => selectLetter(index);
        bank.appendChild(tile);
    });
}

function renderWordSlots() {
    const display = document.getElementById('wordDisplay');
    display.innerHTML = '';
    
    for (let i = 0; i < currentWord.length; i++) {
        const slot = document.createElement('div');
        slot.className = 'letter-slot';
        slot.dataset.index = i;
        if (selectedLetters[i]) {
            slot.textContent = selectedLetters[i];
            slot.classList.add('filled');
        }
        slot.onclick = () => removeLetter(i);
        display.appendChild(slot);
    }
}

function selectLetter(bankIndex) {
    if (selectedLetters.length >= currentWord.length) return;
    
    const tiles = document.querySelectorAll('.letter-tile');
    if (tiles[bankIndex].classList.contains('used')) return;
    
    tiles[bankIndex].classList.add('used');
    selectedLetters.push(scrambledLetters[bankIndex]);
    renderWordSlots();
}

function removeLetter(slotIndex) {
    if (!selectedLetters[slotIndex]) return;
    
    const letter = selectedLetters[slotIndex];
    const tiles = document.querySelectorAll('.letter-tile');
    
    for (let i = 0; i < scrambledLetters.length; i++) {
        if (scrambledLetters[i] === letter && tiles[i].classList.contains('used')) {
            let usedCount = 0;
            for (let j = 0; j <= slotIndex; j++) {
                if (selectedLetters[j] === letter) usedCount++;
            }
            
            let bankUsedCount = 0;
            for (let j = 0; j <= i; j++) {
                if (scrambledLetters[j] === letter && tiles[j].classList.contains('used')) {
                    bankUsedCount++;
                }
            }
            
            if (bankUsedCount === usedCount) {
                tiles[i].classList.remove('used');
                break;
            }
        }
    }
    
    selectedLetters.splice(slotIndex, 1);
    renderWordSlots();
}

function clearWord() {
    selectedLetters = [];
    renderLetterBank();
    renderWordSlots();
}

function shuffleLetters() {
    const tiles = Array.from(document.querySelectorAll('.letter-tile:not(.used)'));
    const parent = document.getElementById('letterBank');
    
    for (let i = tiles.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        parent.insertBefore(tiles[j], tiles[i].nextSibling);
    }
}

function showHint() {
    if (hintsUsed >= 3) {
        showToast("❌ No more hints!");
        return;
    }
    
    const emptyIndices = [];
    for (let i = 0; i < currentWord.length; i++) {
        if (!selectedLetters[i] || selectedLetters[i] !== currentWord[i]) {
            emptyIndices.push(i);
        }
    }
    
    if (emptyIndices.length === 0) return;
    
    const revealIndex = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
    const correctLetter = currentWord[revealIndex];
    
    const tiles = document.querySelectorAll('.letter-tile');
    for (let i = 0; i < scrambledLetters.length; i++) {
        if (scrambledLetters[i] === correctLetter && !tiles[i].classList.contains('used')) {
            selectLetter(i);
            hintsUsed++;
            score = Math.max(0, score - 5);
            updateProgress();
            break;
        }
    }
}

function checkAnswer() {
    const answer = selectedLetters.join('');
    const slots = document.querySelectorAll('.letter-slot');
    
    if (answer === currentWord) {
        slots.forEach(slot => {
            slot.classList.remove('filled');
            slot.classList.add('correct');
        });
        
        createConfetti();
        
        if (isDailyChallenge) {
            handleDailySuccess();
        } else {
            handleRegularSuccess();
        }
    } else {
        slots.forEach(slot => slot.classList.add('wrong'));
        setTimeout(() => slots.forEach(slot => slot.classList.remove('wrong')), 500);
    }
}

function handleDailySuccess() {
    const today = new Date().toDateString();
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    
    if (lastPlayedDate === yesterday.toDateString()) {
        dailyStreak++;
    } else {
        dailyStreak = 1;
    }
    
    lastPlayedDate = today;
    score += 50;
    saveProgress();
    
    setTimeout(() => {
        document.getElementById('dailySuccessModal').classList.add('active');
    }, 800);
}

function handleRegularSuccess() {
    if (!completedLevels.has(currentLevel)) {
        completedLevels.add(currentLevel);
        score += calculateScore();
        saveProgress();
    }
    
    updateProgress();
    
    setTimeout(() => {
        document.getElementById('successModal').classList.add('active');
    }, 800);
}

function calculateScore() {
    if (currentLevel <= 20) return 10;
    if (currentLevel <= 40) return 15;
    if (currentLevel <= 60) return 20;
    if (currentLevel <= 80) return 25;
    if (currentLevel <= 100) return 30;
    return 40;
}

function nextLevel() {
    closeModal();
    if (currentLevel < levels.length) {
        currentLevel++;
        startLevel(currentLevel);
    } else {
        alert("🏆 LEGENDARY! You've completed all 150 levels!");
        goHome();
    }
}

function closeDailyModal() {
    document.getElementById('dailySuccessModal').classList.remove('active');
    checkDailyStatus();
    goHome();
}

function showLevelSelect() {
    const grid = document.getElementById('levelGrid');
    grid.innerHTML = '';
    
    levels.forEach((level, index) => {
        const btn = document.createElement('div');
        btn.className = 'level-btn';
        btn.textContent = index + 1;
        
        let difficulty = 'easy';
        if (index >= 100) difficulty = 'legend';
        else if (index >= 80) difficulty = 'master';
        else if (index >= 60) difficulty = 'expert';
        else if (index >= 40) difficulty = 'hard';
        else if (index >= 20) difficulty = 'medium';
        
        btn.dataset.difficulty = difficulty;
        
        if (completedLevels.has(index + 1)) {
            btn.classList.add('completed');
            btn.innerHTML += '<span class="star">★</span>';
        } else if (index + 1 === currentLevel) {
            btn.classList.add('current');
        } else if (index + 1 > Math.max(...completedLevels, 0) + 1) {
            btn.classList.add('locked');
        }
        
        btn.onclick = () => {
            if (!btn.classList.contains('locked')) {
                closeModal();
                currentLevel = index + 1;
                isDailyChallenge = false;
                if (!document.getElementById('gamePage').classList.contains('active')) {
                    showPage('gamePage');
                }
                startLevel(currentLevel);
            }
        };
        
        grid.appendChild(btn);
    });
    
    document.getElementById('levelModal').classList.add('active');
}

function closeModal() {
    document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
}

// ==================== UTILITIES ====================

function createConfetti() {
    const colors = ['#6366f1', '#ec4899', '#f59e0b', '#10b981', '#3b82f6'];
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 2 + 's';
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 3000);
    }
}

function showToast(message) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();
    
    const toast = document.createElement('div');
    toast.className = 'toast';
    const icon = message.split(' ')[0];
    const text = message.substring(message.indexOf(' ') + 1);
    toast.innerHTML = `<span>${icon}</span><span>${text}</span>`;
    document.body.appendChild(toast);
    
    setTimeout(() => toast.classList.add('show'), 100);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

function updateProgress() {
    const progress = (completedLevels.size / levels.length) * 100;
    document.getElementById('progressBar').style.width = progress + '%';
    document.getElementById('scoreDisplay').textContent = score;
}

// ==================== EVENT LISTENERS ====================

document.querySelectorAll('.modal').forEach(modal => {
    modal.onclick = (e) => {
        if (e.target === modal) closeModal();
    };
});

// Start the game
init();