/* ==========================================================================
   DESIGN THINKING LAB - DYNAMIC SCRIPT
   Core Playground Logic, Interactive Stage Challenges, & Particle Engine
   ========================================================================== */

// --- PARTICLE BACKGROUND ENGINE ---
class ParticleEngine {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.maxParticles = 55;
        this.resize();
        
        window.addEventListener('resize', () => this.resize());
        this.initParticles();
        this.animate();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    initParticles() {
        this.particles = [];
        for (let i = 0; i < this.maxParticles; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                radius: Math.random() * 2.5 + 0.5,
                vx: (Math.random() - 0.5) * 0.4,
                vy: (Math.random() - 0.5) * 0.4,
                alpha: Math.random() * 0.5 + 0.15,
                color: Math.random() > 0.5 ? '#a259ff' : '#00f2fe'
            });
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw connections
        for (let i = 0; i < this.particles.length; i++) {
            const p1 = this.particles[i];
            
            // Move particles
            p1.x += p1.vx;
            p1.y += p1.vy;
            
            // Boundary checks
            if (p1.x < 0 || p1.x > this.canvas.width) p1.vx *= -1;
            if (p1.y < 0 || p1.y > this.canvas.height) p1.vy *= -1;
            
            // Draw particle
            this.ctx.beginPath();
            this.ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
            this.ctx.fillStyle = p1.color;
            this.ctx.globalAlpha = p1.alpha;
            this.ctx.fill();
            
            // Find neighbors
            for (let j = i + 1; j < this.particles.length; j++) {
                const p2 = this.particles[j];
                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < 120) {
                    this.ctx.beginPath();
                    this.ctx.moveTo(p1.x, p1.y);
                    this.ctx.lineTo(p2.x, p2.y);
                    this.ctx.strokeStyle = '#a259ff';
                    this.ctx.globalAlpha = (1 - dist / 120) * 0.1;
                    this.ctx.stroke();
                }
            }
        }
        
        requestAnimationFrame(() => this.animate());
    }
}

// --- CONFETTI SUCCESS EFFECT ---
function triggerConfetti() {
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100vw';
    canvas.style.height = '100vh';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '999';
    document.body.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    let pieces = [];
    const colors = ['#a259ff', '#00f2fe', '#ff5e62', '#00e676', '#ffd740'];
    
    for (let i = 0; i < 100; i++) {
        pieces.push({
            x: Math.random() * canvas.width,
            y: Math.random() * -canvas.height,
            size: Math.random() * 8 + 5,
            color: colors[Math.floor(Math.random() * colors.length)],
            vx: (Math.random() - 0.5) * 4,
            vy: Math.random() * 4 + 4,
            rotation: Math.random() * 360,
            rotationSpeed: Math.random() * 8 - 4
        });
    }
    
    let animationFrame;
    function run() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        let finished = true;
        
        pieces.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.rotation += p.rotationSpeed;
            
            if (p.y < canvas.height) {
                finished = false;
            }
            
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation * Math.PI / 180);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
            ctx.restore();
        });
        
        if (!finished) {
            animationFrame = requestAnimationFrame(run);
        } else {
            document.body.removeChild(canvas);
        }
    }
    
    run();
}


// --- DESIGN THINKING CHALLENGES DATA ---
const challengesData = {
    'cat-spaceship': {
        title: 'Spaceship Cockpit for Cats',
        empathize: {
            quotes: [
                { id: 'q1', text: '"I need a big window to watch space birds!"', quadrant: 'says' },
                { id: 'q2', text: '*Tries to scrape claws on controls, ignoring the touchscreens*', quadrant: 'does' },
                { id: 'q3', text: '"If I can\'t sleep for 18 hours, I will make pilot errors."', quadrant: 'thinks' },
                { id: 'q4', text: 'Feels terrified and runs under the pilot seat when alarms blare like vacuums.', quadrant: 'feels' }
            ]
        },
        define: {
            blocks: [
                { type: 'user', text: 'Feline Astronauts' },
                { type: 'need', text: 'intuitive claw-friendly controls' },
                { type: 'insight', text: 'they panic when alarms sound like vacuum cleaners' },
                // Decoys
                { type: 'user', text: 'Stray Puppies' },
                { type: 'need', text: 'highly complex mechanical switches' },
                { type: 'insight', text: 'they love taking long baths' }
            ],
            correct: {
                user: 'Feline Astronauts',
                need: 'intuitive claw-friendly controls',
                insight: 'they panic when alarms sound like vacuum cleaners'
            }
        },
        ideate: {
            ideas: [
                { text: 'Scratching-post warp drive lever', valid: true },
                { text: 'Calming catnip diffuser vent', valid: true },
                { text: 'Heated fleece captain\'s hammock', valid: true },
                { text: 'Laser pointer autopilot chase console', valid: true },
                { text: 'Loud, screeching emergency sirens', valid: false },
                { text: 'Touchscreen with tiny sub-pixel buttons', valid: false },
                { text: 'Cold stainless steel floor grates', valid: false },
                { text: 'Automatic water spray bottle reminder', valid: false }
            ]
        },
        prototype: {
            parts: [
                { name: 'Scratch Thruster', icon: '🪵' },
                { name: 'Laser Pilot', icon: '🔴' },
                { name: 'Catnip Diffuser', icon: '🍃' },
                { name: 'Heated Hammock', icon: '🛏️' },
                { name: 'Yarn Steering', icon: '🧶' },
                { name: 'Claw Screen', icon: '🖥️' }
            ]
        },
        test: {
            personas: [
                { name: 'Commander Whiskers', desc: 'Siberian Pilot', avatar: '🐱', rating: 9, speech: 'The scratching post lever is perfect! The heated seat made me fall asleep though. 9/10' },
                { name: 'Luna', desc: 'Anxious Science Officer', avatar: '😿', rating: 9.5, speech: 'No vacuum sounds! I feel so safe with the catnip diffuser running. 9.5/10' },
                { name: 'Prof. Paws', desc: 'Tech Lead', avatar: '😾', rating: 9, speech: 'Claw-proof screens hold up great against my scratch testing! 9/10' },
                { name: 'Ziggy', desc: 'Hyperactive Intern', avatar: '😸', rating: 8.5, speech: 'Chased the laser guidance cursor instead of flying, but loved it! 8.5/10' }
            ]
        }
    },
    'lazy-toothbrush': {
        title: 'Toothbrush for Sleepy Teens',
        empathize: {
            quotes: [
                { id: 'q1', text: '"Tooth brushing is so boring. I fall asleep standing at the sink."', quadrant: 'says' },
                { id: 'q2', text: 'Closes eyes, moves hand back and forth 3 times, then stops.', quadrant: 'does' },
                { id: 'q3', text: '"I wish I could scroll TikTok while doing this hygiene stuff."', quadrant: 'thinks' },
                { id: 'q4', text: 'Feels completely exhausted by the effort of moving their arm in the morning.', quadrant: 'feels' }
            ]
        },
        define: {
            blocks: [
                { type: 'user', text: 'Sleepy Teenagers' },
                { type: 'need', text: 'gamified hands-free hygiene tools' },
                { type: 'insight', text: 'they will only do it if they can scroll social media' },
                // Decoys
                { type: 'user', text: 'Dental Surgeons' },
                { type: 'need', text: 'super-hard steel bristles' },
                { type: 'insight', text: 'they wake up at 4 AM to jog' }
            ],
            correct: {
                user: 'Sleepy Teenagers',
                need: 'gamified hands-free hygiene tools',
                insight: 'they will only do it if they can scroll social media'
            }
        },
        ideate: {
            ideas: [
                { text: '10-Second Mouthguard Brush', valid: true },
                { text: 'Bluetooth speaker base playing hot tunes', valid: true },
                { text: 'AR Plaque Slicing game app', valid: true },
                { text: 'Mirror mount holder for smartphones', valid: true },
                { text: 'Extra long manual wooden brush handle', valid: false },
                { text: 'Ice water spray button to shock them awake', valid: false },
                { text: 'Daily paper tracking wall calendar', valid: false },
                { text: 'No-flavor bitter toothpaste formula', valid: false }
            ]
        },
        prototype: {
            parts: [
                { name: '10s Mouthguard', icon: '👄' },
                { name: 'AR Plaque App', icon: '👾' },
                { name: 'Phone Mirror Mount', icon: '📱' },
                { name: 'Music Vibrator', icon: '🎵' },
                { name: 'Score Sync Chip', icon: '🏆' },
                { name: 'Paste Injector', icon: '🧪' }
            ]
        },
        test: {
            personas: [
                { name: 'Lazy Leo', desc: 'Professional Gamer', avatar: '🎮', rating: 9.5, speech: 'Slicing plaque monsters in AR is epic! Brushed for 3 minutes! 9.5/10' },
                { name: 'Sleepy Sam', desc: 'Late Sleeper', avatar: '💤', rating: 9, speech: 'The 10-second mouthguard is a lifesaver. No arm movement required! 9/10' },
                { name: 'Influencer Tina', desc: 'Social Media Addict', avatar: '📸', rating: 8, speech: 'The phone mount works perfectly, but I need filter integration. 8/10' },
                { name: 'Dr. Clean', desc: 'Concerned Dentist', avatar: '👩‍⚕️', rating: 7.5, speech: 'Cleaned reasonably well. The gamification is a great hook for teens. 7.5/10' }
            ]
        }
    },
    'alien-lunchbox': {
        title: 'School Lunchbox for Alien Kids',
        empathize: {
            quotes: [
                { id: 'q1', text: '"My hot magma-soup cools down when it touches cold slime."', quadrant: 'says' },
                { id: 'q2', text: 'Shakes container violently to stun active squirmy foods.', quadrant: 'does' },
                { id: 'q3', text: '"I wish my toxic desert didn\'t dissolve the lunchbox walls."', quadrant: 'thinks' },
                { id: 'q4', text: 'Feels embarrassed when lunch leaks sulfuric gas in the lockers.', quadrant: 'feels' }
            ]
        },
        define: {
            blocks: [
                { type: 'user', text: 'Extraterrestrial Kids' },
                { type: 'need', text: 'multi-temperature containment cells' },
                { type: 'insight', text: 'some alien meals are alive and try to escape' },
                // Decoys
                { type: 'user', text: 'Space Librarians' },
                { type: 'need', text: 'flat, dry compartments for papers' },
                { type: 'insight', text: 'they cannot survive outside airlocks' }
            ],
            correct: {
                user: 'Extraterrestrial Kids',
                need: 'multi-temperature containment cells',
                insight: 'some alien meals are alive and try to escape'
            }
        },
        ideate: {
            ideas: [
                { text: 'Magnetic thermal forcefield dividers', valid: true },
                { text: 'Self-locking cage for escape-prone snacks', valid: true },
                { text: 'Active carbon sulfur exhaust filter', valid: true },
                { text: 'Anti-gravity hover stability pad', valid: true },
                { text: 'Standard single-compartment plastic box', valid: false },
                { text: 'Paper sandwich bag that tears instantly', valid: false },
                { text: 'Scent boosters that magnify sulfur gas', valid: false },
                { text: 'Edible container that tastes like rock', valid: false }
            ]
        },
        prototype: {
            parts: [
                { name: 'Magma heater cell', icon: '🔥' },
                { name: 'Cryo-slime cooler', icon: '❄️' },
                { name: 'Force Divider', icon: '⚡' },
                { name: 'Snack Laser Cage', icon: '🕸️' },
                { name: 'Scent Exhaust', icon: '💨' },
                { name: 'Hover Suspension', icon: '🛸' }
            ]
        },
        test: {
            personas: [
                { name: 'Zog', desc: 'Magma Devourer', avatar: '👾', rating: 9, speech: 'My magma stayed boiling hot! slimy snacks stayed freezing cold! 9/10' },
                { name: 'Xyla', desc: 'Shape-Shifter', avatar: '👽', rating: 9.5, speech: 'The snack cage successfully kept my hyper-slugs from eating my apples. 9.5/10' },
                { name: 'Gloop', desc: 'Acidic Toddler', avatar: '🟢', rating: 8, speech: 'I accidentally dissolved the corner, but the hover pad was fun to spin! 8/10' },
                { name: 'Principal Nebulon', desc: 'School Admin', avatar: '🛸', rating: 9.5, speech: 'No locker sulfur gas leaks today. The exhaust filter is standard code now. 9.5/10' }
            ]
        }
    }
};

// --- CORE APP STATE CONTROLLER ---
class AppController {
    constructor() {
        this.currentChallenge = null;
        this.activeChallengeKey = '';
        this.currentPhase = 0; // 0 = selector, 1-5 = phases, 6 = success
        
        // Empathize phase state
        this.empathizeSelectedCard = null;
        this.empathizeProgress = {};
        
        // Define phase state
        this.defineSelectedBlock = null;
        this.defineSlotsFilled = { user: null, need: null, insight: null };
        
        // Ideate phase state
        this.ideateSelectedCount = 0;
        this.ideateStickyNotes = [];
        
        // Prototype phase state
        this.prototypePlacedCount = 0;
        
        // Test phase state
        this.testedCount = 0;
        this.totalScore = 0;
        this.testedPersonas = {};

        // DOM elements cache
        this.dom = {
            challengeScreen: document.getElementById('challenge-screen'),
            labStage: document.getElementById('lab-stage'),
            activeChallengeTitle: document.getElementById('active-challenge-title'),
            progressBar: document.getElementById('lab-progress-bar'),
            
            // Phase tabs
            tabs: [
                document.getElementById('tab-phase-1'),
                document.getElementById('tab-phase-2'),
                document.getElementById('tab-phase-3'),
                document.getElementById('tab-phase-4'),
                document.getElementById('tab-phase-5')
            ],
            
            // Phase contents
            contents: [
                document.getElementById('content-phase-1'),
                document.getElementById('content-phase-2'),
                document.getElementById('content-phase-3'),
                document.getElementById('content-phase-4'),
                document.getElementById('content-phase-5'),
                document.getElementById('content-success')
            ],
            
            // Phase next buttons
            nextButtons: {
                1: document.getElementById('empathize-next-btn'),
                2: document.getElementById('define-next-btn'),
                3: document.getElementById('ideate-next-btn'),
                4: document.getElementById('prototype-next-btn'),
                5: document.getElementById('test-next-btn')
            },
            
            // Empathize elements
            quotesPile: document.getElementById('empathy-quotes-pile'),
            quadrants: document.querySelectorAll('.empathy-quadrant'),
            
            // Define elements
            povBlocksPile: document.getElementById('pov-blocks-pile'),
            povSlots: document.querySelectorAll('.pov-slot'),
            
            // Ideation elements
            sparkBtn: document.getElementById('spark-idea-btn'),
            ideationBoard: document.getElementById('ideation-sticky-board'),
            ideateCount: document.getElementById('ideate-count'),
            
            // Prototype elements
            partsList: document.getElementById('proto-parts-list'),
            protoCanvas: document.getElementById('proto-canvas'),
            
            // Test elements
            personasGrid: document.getElementById('test-personas-grid'),
            gaugeFill: document.getElementById('gauge-fill'),
            gaugeLabel: document.getElementById('gauge-label'),
            feedbackFeed: document.getElementById('feedback-feed-log'),
            
            // Success Elements
            successQuest: document.getElementById('success-quest-name'),
            successSat: document.getElementById('success-satisfaction-val'),
            restartBtn: document.getElementById('restart-lab-btn')
        };
        
        this.init();
    }

    init() {
        // Challenge selection triggers
        document.querySelectorAll('.challenge-card').forEach(card => {
            card.addEventListener('click', () => {
                const key = card.getAttribute('data-challenge');
                this.startChallenge(key);
            });
        });
        
        // Navigation Tab triggers
        this.dom.tabs.forEach((tab, index) => {
            tab.addEventListener('click', () => {
                if (!tab.classList.contains('disabled')) {
                    this.switchPhase(index + 1);
                }
            });
        });
        
        // Reset and next buttons binding
        document.querySelectorAll('.reset-phase-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const phase = parseInt(btn.getAttribute('data-phase'));
                this.resetPhase(phase);
            });
        });
        
        this.dom.nextButtons[1].addEventListener('click', () => this.switchPhase(2));
        this.dom.nextButtons[2].addEventListener('click', () => this.switchPhase(3));
        this.dom.nextButtons[3].addEventListener('click', () => this.switchPhase(4));
        this.dom.nextButtons[4].addEventListener('click', () => this.switchPhase(5));
        this.dom.nextButtons[5].addEventListener('click', () => this.completeChallenge());
        
        // Phase 3 Spark button
        this.dom.sparkBtn.addEventListener('click', () => this.sparkIdea());
        
        // Success screen restart
        this.dom.restartBtn.addEventListener('click', () => this.restartSandbox());
        
        // Empathy Drag-and-Drop Event Bindings
        this.setupEmpathizeDnD();
        
        // Define Drag-and-Drop Event Bindings
        this.setupDefineDnD();
        
        // Scroll fade elements trigger
        this.setupScrollFade();
    }

    startChallenge(key) {
        this.activeChallengeKey = key;
        this.currentChallenge = challengesData[key];
        
        // Update header
        this.dom.activeChallengeTitle.textContent = this.currentChallenge.title;
        
        // Toggle screens
        this.dom.challengeScreen.classList.remove('active');
        this.dom.challengeScreen.classList.add('hidden');
        this.dom.labStage.classList.remove('hidden');
        
        // Reset phases
        for (let i = 1; i <= 5; i++) {
            this.resetPhase(i);
            if (i > 1) {
                this.dom.tabs[i-1].classList.add('disabled');
                this.dom.tabs[i-1].classList.remove('completed');
            }
        }
        
        // Switch to phase 1
        this.switchPhase(1);
    }

    switchPhase(phaseNum) {
        this.currentPhase = phaseNum;
        
        // Update progress bar
        const progressPercentage = ((phaseNum - 1) / 5) * 100;
        this.dom.progressBar.style.width = `${progressPercentage}%`;
        
        // Update tab styling
        this.dom.tabs.forEach((tab, index) => {
            tab.classList.remove('active');
            if (index === phaseNum - 1) {
                tab.classList.add('active');
            }
        });
        
        // Switch page display
        this.dom.contents.forEach((content, index) => {
            content.classList.add('hidden');
            if (index === phaseNum - 1) {
                content.classList.remove('hidden');
            }
        });
        
        // Initialize phase components specifically
        this.loadPhaseComponent(phaseNum);
    }

    loadPhaseComponent(phaseNum) {
        switch (phaseNum) {
            case 1:
                this.loadEmpathizeData();
                break;
            case 2:
                this.loadDefineData();
                break;
            case 3:
                this.loadIdeateData();
                break;
            case 4:
                this.loadPrototypeData();
                break;
            case 5:
                this.loadTestData();
                break;
        }
    }

    // ==========================================================================
    // PHASE 1: EMPATHIZE WIDGET LOGIC
    // ==========================================================================
    loadEmpathizeData() {
        // Clear pile and quadrants
        this.dom.quotesPile.innerHTML = '';
        this.dom.quadrants.forEach(quad => {
            const content = quad.querySelector('.quadrant-content');
            content.innerHTML = '';
        });
        this.empathizeProgress = {};
        this.dom.nextButtons[1].classList.add('disabled');
        
        const quotes = [...this.currentChallenge.empathize.quotes];
        // Shuffle quotes
        quotes.sort(() => Math.random() - 0.5);
        
        quotes.forEach(quote => {
            const card = document.createElement('div');
            card.classList.add('empathy-quote-card');
            card.setAttribute('draggable', 'true');
            card.setAttribute('id', quote.id);
            card.setAttribute('data-target', quote.quadrant);
            card.textContent = quote.text;
            
            // Generate minor random rotation for realistic paper post-it aesthetic
            const rotation = (Math.random() * 6 - 3).toFixed(1);
            card.style.transform = `rotate(${rotation}deg)`;
            
            // Dragstart binding
            card.addEventListener('dragstart', (e) => {
                e.dataTransfer.setData('text/plain', card.id);
                card.style.opacity = '0.5';
            });
            
            card.addEventListener('dragend', () => {
                card.style.opacity = '1';
            });
            
            // Support click-to-select mobile friendly fallback
            card.addEventListener('click', (e) => {
                e.stopPropagation();
                if (this.empathizeSelectedCard) {
                    this.empathizeSelectedCard.style.outline = 'none';
                }
                this.empathizeSelectedCard = card;
                card.style.outline = '3px solid var(--color-secondary)';
            });
            
            this.dom.quotesPile.appendChild(card);
        });
    }

    setupEmpathizeDnD() {
        this.dom.quadrants.forEach(quadrant => {
            const targetQuad = quadrant.getAttribute('data-quadrant');
            const contentArea = quadrant.querySelector('.quadrant-content');
            
            quadrant.addEventListener('dragover', (e) => {
                e.preventDefault();
                quadrant.classList.add('drag-over');
            });
            
            quadrant.addEventListener('dragleave', () => {
                quadrant.classList.remove('drag-over');
            });
            
            quadrant.addEventListener('drop', (e) => {
                e.preventDefault();
                quadrant.classList.remove('drag-over');
                const cardId = e.dataTransfer.getData('text/plain');
                const card = document.getElementById(cardId);
                if (card) {
                    this.placeEmpathyQuote(card, contentArea, targetQuad);
                }
            });
            
            // Mobile Click-to-place fallback trigger
            quadrant.addEventListener('click', () => {
                if (this.empathizeSelectedCard) {
                    const card = this.empathizeSelectedCard;
                    card.style.outline = 'none';
                    this.empathizeSelectedCard = null;
                    this.placeEmpathyQuote(card, contentArea, targetQuad);
                }
            });
        });
        
        // Double click/click on pile to return card back to pile
        this.dom.quotesPile.addEventListener('click', () => {
            if (this.empathizeSelectedCard) {
                const card = this.empathizeSelectedCard;
                card.style.outline = 'none';
                this.empathizeSelectedCard = null;
                // Return to pile
                card.style.transform = `rotate(${(Math.random() * 6 - 3).toFixed(1)}deg)`;
                this.dom.quotesPile.appendChild(card);
                delete this.empathizeProgress[card.id];
                this.validateEmpathizeCompletion();
            }
        });
    }

    placeEmpathyQuote(card, contentArea, targetQuad) {
        const correctQuad = card.getAttribute('data-target');
        
        // Remove card from rotation so it packs flat in the quadrant
        card.style.transform = 'none';
        contentArea.appendChild(card);
        
        // Record progress
        this.empathizeProgress[card.id] = (targetQuad === correctQuad);
        
        this.validateEmpathizeCompletion();
    }

    validateEmpathizeCompletion() {
        const quotesCount = this.currentChallenge.empathize.quotes.length;
        const placedCount = Object.keys(this.empathizeProgress).length;
        
        if (placedCount === quotesCount) {
            // Check if all are correct
            const allCorrect = Object.values(this.empathizeProgress).every(val => val === true);
            if (allCorrect) {
                this.dom.nextButtons[1].classList.remove('disabled');
                this.dom.tabs[0].classList.add('completed');
            } else {
                // Light feedback warning
                this.dom.nextButtons[1].classList.add('disabled');
            }
        } else {
            this.dom.nextButtons[1].classList.add('disabled');
        }
    }


    // ==========================================================================
    // PHASE 2: DEFINE WIDGET LOGIC
    // ==========================================================================
    loadDefineData() {
        this.dom.povBlocksPile.innerHTML = '';
        this.dom.povSlots.forEach(slot => {
            slot.textContent = `Drop ${slot.getAttribute('data-slot')} Here`;
            slot.classList.remove('filled');
            slot.removeAttribute('data-block-text');
        });
        
        this.defineSlotsFilled = { user: null, need: null, insight: null };
        this.dom.nextButtons[2].classList.add('disabled');
        
        const blocks = [...this.currentChallenge.define.blocks];
        blocks.sort(() => Math.random() - 0.5);
        
        blocks.forEach((block, index) => {
            const el = document.createElement('div');
            el.classList.add('pov-block');
            el.setAttribute('draggable', 'true');
            el.setAttribute('id', `block-${index}`);
            el.setAttribute('data-type', block.type);
            el.setAttribute('data-text', block.text);
            el.textContent = block.text;
            
            el.addEventListener('dragstart', (e) => {
                e.dataTransfer.setData('text/plain', el.id);
                el.style.opacity = '0.5';
            });
            
            el.addEventListener('dragend', () => {
                el.style.opacity = '1';
            });
            
            el.addEventListener('click', (e) => {
                e.stopPropagation();
                if (this.defineSelectedBlock) {
                    this.defineSelectedBlock.style.outline = 'none';
                }
                this.defineSelectedBlock = el;
                el.style.outline = '3px solid white';
            });
            
            this.dom.povBlocksPile.appendChild(el);
        });
    }

    setupDefineDnD() {
        this.dom.povSlots.forEach(slot => {
            const slotType = slot.getAttribute('data-slot');
            
            slot.addEventListener('dragover', (e) => {
                e.preventDefault();
                slot.classList.add('drag-over');
            });
            
            slot.addEventListener('dragleave', () => {
                slot.classList.remove('drag-over');
            });
            
            slot.addEventListener('drop', (e) => {
                e.preventDefault();
                slot.classList.remove('drag-over');
                const blockId = e.dataTransfer.getData('text/plain');
                const block = document.getElementById(blockId);
                if (block) {
                    this.placeDefineBlock(block, slot, slotType);
                }
            });
            
            slot.addEventListener('click', () => {
                if (this.defineSelectedBlock) {
                    const block = this.defineSelectedBlock;
                    block.style.outline = 'none';
                    this.defineSelectedBlock = null;
                    this.placeDefineBlock(block, slot, slotType);
                } else if (slot.classList.contains('filled')) {
                    // Return block back to pile
                    const blockText = slot.getAttribute('data-block-text');
                    const blockType = slot.getAttribute('data-slot');
                    
                    // Recreate block in pile
                    const blockIndex = Math.floor(Math.random() * 1000);
                    const block = document.createElement('div');
                    block.classList.add('pov-block');
                    block.setAttribute('draggable', 'true');
                    block.setAttribute('id', `block-${blockIndex}`);
                    block.setAttribute('data-type', blockType);
                    block.setAttribute('data-text', blockText);
                    block.textContent = blockText;
                    
                    // Bind events
                    block.addEventListener('dragstart', (e) => {
                        e.dataTransfer.setData('text/plain', block.id);
                    });
                    block.addEventListener('click', (e) => {
                        e.stopPropagation();
                        if (this.defineSelectedBlock) this.defineSelectedBlock.style.outline = 'none';
                        this.defineSelectedBlock = block;
                        block.style.outline = '3px solid white';
                    });
                    
                    this.dom.povBlocksPile.appendChild(block);
                    
                    slot.textContent = `Drop ${slotType} Here`;
                    slot.classList.remove('filled');
                    slot.removeAttribute('data-block-text');
                    this.defineSlotsFilled[slotType] = null;
                    this.validateDefineCompletion();
                }
            });
        });
        
        // Click container to cancel selection
        this.dom.povBlocksPile.addEventListener('click', () => {
            if (this.defineSelectedBlock) {
                this.defineSelectedBlock.style.outline = 'none';
                this.defineSelectedBlock = null;
            }
        });
    }

    placeDefineBlock(block, slot, slotType) {
        const blockType = block.getAttribute('data-type');
        const blockText = block.getAttribute('data-text');
        
        if (blockType !== slotType) {
            // Shake slot for feedback
            slot.style.borderColor = 'var(--color-accent)';
            setTimeout(() => {
                slot.style.borderColor = 'rgba(255,255,255,0.15)';
            }, 500);
            return;
        }
        
        // Clear block from pile
        block.parentNode.removeChild(block);
        
        // Fill slot
        slot.textContent = blockText;
        slot.classList.add('filled');
        slot.setAttribute('data-block-text', blockText);
        
        // Record progress
        this.defineSlotsFilled[slotType] = blockText;
        
        this.validateDefineCompletion();
    }

    validateDefineCompletion() {
        const correct = this.currentChallenge.define.correct;
        const check = this.defineSlotsFilled;
        
        if (check.user === correct.user && check.need === correct.need && check.insight === correct.insight) {
            this.dom.nextButtons[2].classList.remove('disabled');
            this.dom.tabs[1].classList.add('completed');
        } else {
            this.dom.nextButtons[2].classList.add('disabled');
        }
    }


    // ==========================================================================
    // PHASE 3: IDEATE WIDGET LOGIC
    // ==========================================================================
    loadIdeateData() {
        this.dom.ideationBoard.innerHTML = '';
        this.dom.ideationBoard.classList.remove('has-ideas');
        this.ideateStickyNotes = [...this.currentChallenge.ideate.ideas];
        this.ideateSelectedCount = 0;
        this.dom.ideateCount.textContent = '0';
        this.dom.nextButtons[3].classList.add('disabled');
        this.dom.sparkBtn.removeAttribute('disabled');
        this.dom.sparkBtn.classList.add('pulse');
    }

    sparkIdea() {
        if (this.ideateStickyNotes.length === 0) {
            this.dom.sparkBtn.setAttribute('disabled', 'true');
            this.dom.sparkBtn.classList.remove('pulse');
            return;
        }
        
        this.dom.ideationBoard.classList.add('has-ideas');
        
        // Take a random idea from pile
        const idx = Math.floor(Math.random() * this.ideateStickyNotes.length);
        const idea = this.ideateStickyNotes.splice(idx, 1)[0];
        
        // Create sticky note element
        const note = document.createElement('div');
        note.classList.add('sticky-note');
        
        // Random pastel color ranges
        const postItColors = ['#ff7675', '#74b9ff', '#ffeaa7', '#a29bfe', '#fd79a8', '#fab1a0'];
        const randomColor = postItColors[Math.floor(Math.random() * postItColors.length)];
        note.style.background = randomColor;
        
        // Random tilt angle
        const rotation = (Math.random() * 8 - 4).toFixed(1);
        note.style.setProperty('--rot', `${rotation}deg`);
        
        note.innerHTML = `
            <div class="sticky-note-text">${idea.text}</div>
            <div class="sticky-note-pin">${idea.valid ? 'Spark' : 'Wacky'}</div>
        `;
        
        // Selection binding
        note.addEventListener('click', () => {
            if (note.classList.contains('selected')) {
                note.classList.remove('selected');
                this.ideateSelectedCount--;
            } else {
                if (this.ideateSelectedCount < 3) {
                    note.classList.add('selected');
                    this.ideateSelectedCount++;
                } else {
                    // Maximum 3 selected alert flash
                    this.dom.ideateCount.style.color = 'var(--color-accent)';
                    setTimeout(() => {
                        this.dom.ideateCount.style.color = 'var(--color-secondary)';
                    }, 400);
                }
            }
            
            this.dom.ideateCount.textContent = this.ideateSelectedCount;
            this.validateIdeateCompletion();
        });
        
        this.dom.ideationBoard.appendChild(note);
        
        if (this.ideateStickyNotes.length === 0) {
            this.dom.sparkBtn.setAttribute('disabled', 'true');
            this.dom.sparkBtn.classList.remove('pulse');
        }
    }

    validateIdeateCompletion() {
        if (this.ideateSelectedCount === 3) {
            this.dom.nextButtons[3].classList.remove('disabled');
            this.dom.tabs[2].classList.add('completed');
        } else {
            this.dom.nextButtons[3].classList.add('disabled');
        }
    }


    // ==========================================================================
    // PHASE 4: PROTOTYPE WIDGET LOGIC
    // ==========================================================================
    loadPrototypeData() {
        this.dom.partsList.innerHTML = '';
        this.dom.protoCanvas.innerHTML = '<div class="canvas-placeholder-text">Blueprint Canvas<br><small>Click components on left to assemble</small></div>';
        this.prototypePlacedCount = 0;
        this.dom.nextButtons[4].classList.add('disabled');
        
        const parts = this.currentChallenge.prototype.parts;
        parts.forEach((part, index) => {
            const el = document.createElement('div');
            el.classList.add('proto-part');
            el.setAttribute('id', `part-${index}`);
            el.setAttribute('data-name', part.name);
            el.setAttribute('data-icon', part.icon);
            
            el.innerHTML = `
                <span class="proto-part-icon">${part.icon}</span>
                <span class="proto-part-name">${part.name}</span>
            `;
            
            // Click to spawn on blueprint canvas
            el.addEventListener('click', () => {
                this.spawnBlueprintPart(part.name, part.icon);
            });
            
            this.dom.partsList.appendChild(el);
        });
    }

    spawnBlueprintPart(name, icon) {
        // Clear placeholder text if first element
        const placeholder = this.dom.protoCanvas.querySelector('.canvas-placeholder-text');
        if (placeholder) {
            this.dom.protoCanvas.removeChild(placeholder);
        }
        
        const el = document.createElement('div');
        el.classList.add('blueprint-element');
        el.innerHTML = `
            <span>${icon}</span>
            <span>${name}</span>
            <button class="elem-remove">&times;</button>
        `;
        
        el.querySelector('.elem-remove').addEventListener('click', (e) => {
            e.stopPropagation();
            this.dom.protoCanvas.removeChild(el);
            this.prototypePlacedCount--;
            
            // Restore placeholder if empty
            if (this.prototypePlacedCount === 0) {
                this.dom.protoCanvas.innerHTML = '<div class="canvas-placeholder-text">Blueprint Canvas<br><small>Click components on left to assemble</small></div>';
            }
            
            this.validatePrototypeCompletion();
        });
        
        this.dom.protoCanvas.appendChild(el);
        this.prototypePlacedCount++;
        this.validatePrototypeCompletion();
    }

    validatePrototypeCompletion() {
        if (this.prototypePlacedCount >= 3) {
            this.dom.nextButtons[4].classList.remove('disabled');
            this.dom.tabs[3].classList.add('completed');
        } else {
            this.dom.nextButtons[4].classList.add('disabled');
        }
    }


    // ==========================================================================
    // PHASE 5: TEST WIDGET LOGIC
    // ==========================================================================
    loadTestData() {
        this.dom.personasGrid.innerHTML = '';
        this.dom.feedbackFeed.innerHTML = '<div class="feed-placeholder">Waiting for feedback... Click the testers above to launch.</div>';
        this.testedCount = 0;
        this.totalScore = 0;
        this.testedPersonas = {};
        this.dom.gaugeFill.style.height = '0%';
        this.dom.gaugeLabel.textContent = '0%';
        this.dom.nextButtons[5].classList.add('disabled');
        
        const personas = this.currentChallenge.test.personas;
        personas.forEach((p, idx) => {
            const card = document.createElement('div');
            card.classList.add('tester-card');
            card.setAttribute('data-index', idx);
            
            card.innerHTML = `
                <div class="tester-header">
                    <span class="tester-avatar">${p.avatar}</span>
                    <div class="tester-info">
                        <h5>${p.name}</h5>
                        <p>${p.desc}</p>
                    </div>
                </div>
                <div class="tester-status-tag" id="status-tag-${idx}">Not Tested</div>
                <div class="tester-speech" id="speech-${idx}">${p.speech}</div>
            `;
            
            card.addEventListener('click', () => {
                if (!this.testedPersonas[idx]) {
                    this.runUserTest(idx, card, p);
                }
            });
            
            this.dom.personasGrid.appendChild(card);
        });
    }

    runUserTest(index, card, persona) {
        this.testedPersonas[index] = true;
        this.testedCount++;
        this.totalScore += persona.rating;
        
        // Update Card Look
        card.classList.add('tested');
        const statusTag = document.getElementById(`status-tag-${index}`);
        statusTag.textContent = `Reviewed (${persona.rating}/10)`;
        
        // Remove feed placeholder
        const placeholder = this.dom.feedbackFeed.querySelector('.feed-placeholder');
        if (placeholder) {
            this.dom.feedbackFeed.innerHTML = '';
        }
        
        // Append to feedback feed log
        const feedEntry = document.createElement('div');
        feedEntry.classList.add('feed-entry');
        feedEntry.innerHTML = `<strong>${persona.name}:</strong> "${persona.speech}"`;
        this.dom.feedbackFeed.appendChild(feedEntry);
        
        // Scroll feed to bottom
        this.dom.feedbackFeed.scrollTop = this.dom.feedbackFeed.scrollHeight;
        
        // Update gauge satisfaction
        const maxPossibleScore = this.testedCount * 10;
        const satisfactionPercent = Math.round((this.totalScore / maxPossibleScore) * 100);
        this.dom.gaugeFill.style.height = `${satisfactionPercent}%`;
        this.dom.gaugeLabel.textContent = `${satisfactionPercent}%`;
        
        this.validateTestCompletion();
    }

    validateTestCompletion() {
        const totalPersonas = this.currentChallenge.test.personas.length;
        if (this.testedCount === totalPersonas) {
            this.dom.nextButtons[5].classList.remove('disabled');
            this.dom.tabs[4].classList.add('completed');
        }
    }


    // ==========================================================================
    // SUCCESS & SANDBOX RESET LOGIC
    // ==========================================================================
    completeChallenge() {
        this.currentPhase = 6;
        
        // Hide lab stage header & panels
        this.dom.contents.forEach(content => content.classList.add('hidden'));
        
        // Show success screen
        this.dom.contents[5].classList.remove('hidden');
        
        // Load details
        const finalSatisfaction = this.dom.gaugeLabel.textContent;
        this.dom.successQuest.textContent = this.currentChallenge.title;
        this.dom.successSat.textContent = finalSatisfaction;
        
        triggerConfetti();
    }

    restartSandbox() {
        // Go back to challenge selection screen
        this.dom.labStage.classList.add('hidden');
        this.dom.challengeScreen.classList.remove('hidden');
        this.dom.challengeScreen.classList.add('active');
        
        // Reset all tabs
        this.dom.tabs.forEach(tab => {
            tab.classList.add('disabled');
            tab.classList.remove('completed', 'active');
        });
        
        this.currentChallenge = null;
        this.activeChallengeKey = '';
        this.currentPhase = 0;
    }

    resetPhase(phaseNum) {
        if (this.activeChallengeKey) {
            this.loadPhaseComponent(phaseNum);
        }
    }

    // ==========================================================================
    // DECORATIVE SCROLL ENTRY UTILITIES
    // ==========================================================================
    setupScrollFade() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('appear');
                }
            });
        }, {
            threshold: 0.1
        });
        
        document.querySelectorAll('.scroll-fade').forEach(el => {
            observer.observe(el);
        });
    }
}

// Initialize components on load
document.addEventListener('DOMContentLoaded', () => {
    new ParticleEngine('particles-canvas');
    new AppController();
});
