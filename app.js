/* ==========================================================================
   INTERIOR DESIGN LAB - DYNAMIC SCRIPT
   Core Playground Logic, Spatial Challenges, & Connection Particle Engine
   ========================================================================== */

// --- PARTICLE BACKGROUND ENGINE ---
class ParticleEngine {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.maxParticles = 50;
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
                vx: (Math.random() - 0.5) * 0.35,
                vy: (Math.random() - 0.5) * 0.35,
                alpha: Math.random() * 0.4 + 0.15,
                color: Math.random() > 0.5 ? '#dfb86c' : '#81b29a' // Brass & Sage
            });
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw connections
        for (let i = 0; i < this.particles.length; i++) {
            const p1 = this.particles[i];
            
            p1.x += p1.vx;
            p1.y += p1.vy;
            
            if (p1.x < 0 || p1.x > this.canvas.width) p1.vx *= -1;
            if (p1.y < 0 || p1.y > this.canvas.height) p1.vy *= -1;
            
            this.ctx.beginPath();
            this.ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
            this.ctx.fillStyle = p1.color;
            this.ctx.globalAlpha = p1.alpha;
            this.ctx.fill();
            
            for (let j = i + 1; j < this.particles.length; j++) {
                const p2 = this.particles[j];
                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < 130) {
                    this.ctx.beginPath();
                    this.ctx.moveTo(p1.x, p1.y);
                    this.ctx.lineTo(p2.x, p2.y);
                    this.ctx.strokeStyle = '#dfb86c';
                    this.ctx.globalAlpha = (1 - dist / 130) * 0.08;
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
    const colors = ['#dfb86c', '#81b29a', '#e07a5f', '#f4a261', '#f4f1de'];
    
    for (let i = 0; i < 90; i++) {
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

// --- DYNAMIC INTERIOR CHALLENGE DATA ---
const challengesData = {
    'studio-apartment': {
        title: 'Micro-Studio Apartment Layout',
        empathize: {
            quotes: [
                { id: 'q1', text: '"My bed takes up the entire flat and I have no space to host dinner parties."', quadrant: 'says' },
                { id: 'q2', text: 'Piles sheets on the bed and pushes pillows against the wall to mimic a sofa.', quadrant: 'does' },
                { id: 'q3', text: '"I wish my structural walls could move or slide to hide my kitchen mess."', quadrant: 'thinks' },
                { id: 'q4', text: 'Feels highly claustrophobic and stressed walking in through the front door.', quadrant: 'feels' }
            ]
        },
        define: {
            blocks: [
                { type: 'user', text: 'Studio Apartment Renters' },
                { type: 'need', text: 'transformable wall-mounted beds and modular dividers' },
                { type: 'insight', text: 'they feel isolated because they are embarrassed to invite guests over' },
                // Decoys
                { type: 'user', text: 'Offshore Office Workers' },
                { type: 'need', text: 'rigid floor-to-ceiling concrete columns' },
                { type: 'insight', text: 'they want to display large heavy machinery' }
            ],
            correct: {
                user: 'Studio Apartment Renters',
                need: 'transformable wall-mounted beds and modular dividers',
                insight: 'they feel isolated because they are embarrassed to invite guests over'
            }
        },
        ideate: {
            ideas: [
                { text: 'Murphy bed that flips up into a dining table board', valid: true },
                { text: 'Soundproof sliding double-sided bookshelf wall', valid: true },
                { text: 'Modular velvet ottoman pods with inside storage', valid: true },
                { text: 'Folding pegboard furniture brackets for walls', valid: true },
                { text: 'Heavy, fixed center columns made of raw concrete', valid: false },
                { type: 'Fixed massive oak dining table for 12 seats', valid: false },
                { text: 'Exposed open steel racks without covers', valid: false },
                { text: 'Built-in garden sprinkler on the floor center', valid: false }
            ]
        },
        prototype: {
            parts: [
                { name: 'Murphy Table-Bed', icon: '🛌' },
                { name: 'Sliding Book Divider', icon: '📚' },
                { name: 'Storage Ottoman', icon: '📦' },
                { name: 'Pegboard Utility Wall', icon: '🔨' },
                { name: 'Ceiling Projector', icon: '📹' },
                { name: 'Nesting Stools', icon: '🪑' }
            ]
        },
        test: {
            personas: [
                { name: 'Cozy Clara', desc: 'Studio Tenant', avatar: '👩', rating: 9.5, speech: 'The Murphy table-bed is absolute genius. I can host 6 friends for dinner now! 9.5/10' },
                { name: 'Minimalist Max', desc: 'Local Architect', avatar: '👨‍🎨', rating: 9, speech: 'Strong spatial economics. The sliding bookshelf partition creates clear zone boundaries. 9/10' },
                { name: 'Student Sarah', desc: 'First-time Renter', avatar: '👩‍🎓', rating: 9, speech: 'The ottoman seats with built-in blanket storage solved my closet overflow. 9/10' },
                { name: 'Landlord Larry', desc: 'Building Owner', avatar: '👨', rating: 8.5, speech: 'No structural drilling required for the bookshelves. Keeps the flat intact. 8.5/10' }
            ]
        }
    },
    'morphing-desk': {
        title: 'WFH Ergonomic Morphing Desk',
        empathize: {
            quotes: [
                { id: 'q1', text: '"My lower back aches after sitting for 8 hours, but standing all day hurts my feet."', quadrant: 'says' },
                { id: 'q2', text: 'Stacks heavy dictionaries and shoe boxes under laptop to raise screen height.', quadrant: 'does' },
                { id: 'q3', text: '"If my wiring is a tangled mess, my head feels cluttered and distracted."', quadrant: 'thinks' },
                { id: 'q4', text: 'Feels physically stiff and drops in work efficiency by 3 PM.', quadrant: 'feels' }
            ]
        },
        define: {
            blocks: [
                { type: 'user', text: 'WFH Professionals' },
                { type: 'need', text: 'seamless height-adjustable and cable-concealing desks' },
                { type: 'insight', text: 'they transition between typing, sketching, and video calls constantly' },
                // Decoys
                { type: 'user', text: 'Heavy Machinery Mechanics' },
                { type: 'need', text: 'welded iron workbenches with oil traps' },
                { type: 'insight', text: 'they need to stand and sledgehammer raw steel' }
            ],
            correct: {
                user: 'WFH Professionals',
                need: 'seamless height-adjustable and cable-concealing desks',
                insight: 'they transition between typing, sketching, and video calls constantly'
            }
        },
        ideate: {
            ideas: [
                { text: 'Motorized legs with preset height memory slots', valid: true },
                { text: 'Integrated under-desk power strip cabinet track', valid: true },
                { text: 'Adjustable angle desktop segment for tablets', valid: true },
                { text: 'Built-in wireless phone charger desktop inlay', valid: true },
                { text: 'Rough, untreated coarse concrete table surface', valid: false },
                { text: 'Fixed 1.2-meter tall steel frame drafting bar', valid: false },
                { text: 'A glass surface that collects fingerprint grease', valid: false },
                { text: 'Loud cooling fan drills under work area', valid: false }
            ]
        },
        prototype: {
            parts: [
                { name: 'Motorized Lift Legs', icon: '⚡' },
                { name: 'Cable Under-Gutter', icon: '🔌' },
                { name: 'Tilting Draft Segment', icon: '📐' },
                { name: 'Qi Desktop Inlay', icon: '🔋' },
                { name: 'LED Backlight Strip', icon: '💡' },
                { name: 'Magnetic Tool Cups', icon: '🧲' }
            ]
        },
        test: {
            personas: [
                { name: 'Designer Dan', desc: 'Digital Illustrator', avatar: '🎨', rating: 9.5, speech: 'The tilting segment is exactly what I needed for sketching on my tablet! 9.5/10' },
                { name: 'Coder Cody', desc: 'Software Architect', avatar: '💻', rating: 9, speech: 'Clean desk, clean mind. Cable gutter completely hid my dual monitor power bricks! 9/10' },
                { name: 'Active Alice', desc: 'Fitness Blogger', avatar: '🏃‍♀️', rating: 9.5, speech: 'I change heights 5 times a day now. The motorized presets are so quiet. 9.5/10' },
                { name: 'Accountant Alan', desc: 'Spreadsheet Operator', avatar: '👨‍💼', rating: 8, speech: 'Felt a bit high-tech at first, but the layout is robust and wireless charging is great. 8/10' }
            ]
        }
    },
    'cat-shelving': {
        title: 'Co-Living Cat Shelving Unit',
        empathize: {
            quotes: [
                { id: 'q1', text: '"I want to show off my vintage novels, but my cat swats them off the shelf."', quadrant: 'says' },
                { id: 'q2', text: 'Tapes cardboard barriers and water cups to empty shelf edges as blockers.', quadrant: 'does' },
                { id: 'q3', text: '"My cat scratches the sofa because she has no high perch to watch the room."', quadrant: 'thinks' },
                { id: 'q4', text: 'Feels guilty for constantly shooing the cat away from bookshelves.', quadrant: 'feels' }
            ]
        },
        define: {
            blocks: [
                { type: 'user', text: 'Cat-Owning Bookworms' },
                { type: 'need', text: 'dual-purpose integrated feline-human shelving' },
                { type: 'insight', text: 'cats need elevated escape paths to feel secure in active rooms' },
                // Decoys
                { type: 'user', text: 'Kitchen Pastry Chefs' },
                { type: 'need', text: 'stainless steel flour bins and dough hooks' },
                { type: 'insight', text: 'pets must be strictly kept out of food rooms' }
            ],
            correct: {
                user: 'Cat-Owning Bookworms',
                need: 'dual-purpose integrated feline-human shelving',
                insight: 'cats need elevated escape paths to feel secure in active rooms'
            }
        },
        ideate: {
            ideas: [
                { text: 'Book storage segments with carpeted side stairs', valid: true },
                { text: 'Fleece-lined circular cat bridge connector pod', valid: true },
                { text: 'Acrylic window dome bubble for lookouts', valid: true },
                { text: 'Sisal-wrapped scratch post structural column', valid: true },
                { text: 'Delicate open glass cabinets for crystal tea cups', valid: false },
                { text: 'Shallow shelves covered in tiny marble stones', valid: false },
                { text: 'Strong peppermint spray coating on books', valid: false },
                { text: 'Exposed, dangling power wires as toy accents', valid: false }
            ]
        },
        prototype: {
            parts: [
                { name: 'Carpeted Cat Steps', icon: '🪜' },
                { name: 'Fleece Hammock Pod', icon: '🐱' },
                { name: 'Acrylic Viewing Dome', icon: '🔮' },
                { name: 'Sisal Scratch Column', icon: '🪵' },
                { name: 'Fresh Cat-Grass Pot', icon: '🌱' },
                { name: 'Book Locking Bars', icon: '🔒' }
            ]
        },
        test: {
            personas: [
                { name: 'Mia & Whiskers', desc: 'Co-living Couple', avatar: '👩‍⚕️', rating: 9.5, speech: 'Whiskers instantly claimed the fleece pod bridge! My books stay completely undisturbed. 9.5/10' },
                { name: 'Librarian Leo', desc: 'Rare Book Collector', avatar: '👨‍🏫', rating: 9, speech: 'The safety locking bars keep my heavy volumes fully secure from curious paws. 9/10' },
                { name: 'Interior Ivy', desc: 'Atelier Visual Stylist', avatar: '👩‍🎨', rating: 9, speech: 'Clean Scandinavian lines. It blends beautifully without looking like an ugly cat tree. 9/10' },
                { name: 'Dr. Valerie', desc: 'Feline Behaviorist', avatar: '👩‍⚕️', rating: 9.5, speech: 'The high climbing perimeter provides excellent vertical territory, reducing cat anxiety. 9.5/10' }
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
            
            tabs: [
                document.getElementById('tab-phase-1'),
                document.getElementById('tab-phase-2'),
                document.getElementById('tab-phase-3'),
                document.getElementById('tab-phase-4'),
                document.getElementById('tab-phase-5')
            ],
            
            contents: [
                document.getElementById('content-phase-1'),
                document.getElementById('content-phase-2'),
                document.getElementById('content-phase-3'),
                document.getElementById('content-phase-4'),
                document.getElementById('content-phase-5'),
                document.getElementById('content-success')
            ],
            
            nextButtons: {
                1: document.getElementById('empathize-next-btn'),
                2: document.getElementById('define-next-btn'),
                3: document.getElementById('ideate-next-btn'),
                4: document.getElementById('prototype-next-btn'),
                5: document.getElementById('test-next-btn')
            },
            
            quotesPile: document.getElementById('empathy-quotes-pile'),
            quadrants: document.querySelectorAll('.empathy-quadrant'),
            
            povBlocksPile: document.getElementById('pov-blocks-pile'),
            povSlots: document.querySelectorAll('.pov-slot'),
            
            sparkBtn: document.getElementById('spark-idea-btn'),
            ideationBoard: document.getElementById('ideation-sticky-board'),
            ideateCount: document.getElementById('ideate-count'),
            
            partsList: document.getElementById('proto-parts-list'),
            protoCanvas: document.getElementById('proto-canvas'),
            
            personasGrid: document.getElementById('test-personas-grid'),
            gaugeFill: document.getElementById('gauge-fill'),
            gaugeLabel: document.getElementById('gauge-label'),
            feedbackFeed: document.getElementById('feedback-feed-log'),
            
            successQuest: document.getElementById('success-quest-name'),
            successSat: document.getElementById('success-satisfaction-val'),
            restartBtn: document.getElementById('restart-lab-btn')
        };
        
        this.init();
    }

    init() {
        document.querySelectorAll('.challenge-card').forEach(card => {
            card.addEventListener('click', () => {
                const key = card.getAttribute('data-challenge');
                this.startChallenge(key);
            });
        });
        
        this.dom.tabs.forEach((tab, index) => {
            tab.addEventListener('click', () => {
                if (!tab.classList.contains('disabled')) {
                    this.switchPhase(index + 1);
                }
            });
        });
        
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
        
        this.dom.sparkBtn.addEventListener('click', () => this.sparkIdea());
        this.dom.restartBtn.addEventListener('click', () => this.restartSandbox());
        
        this.setupEmpathizeDnD();
        this.setupDefineDnD();
        this.setupScrollFade();
    }

    startChallenge(key) {
        this.activeChallengeKey = key;
        this.currentChallenge = challengesData[key];
        
        this.dom.activeChallengeTitle.textContent = this.currentChallenge.title;
        this.dom.challengeScreen.classList.remove('active');
        this.dom.challengeScreen.classList.add('hidden');
        this.dom.labStage.classList.remove('hidden');
        
        for (let i = 1; i <= 5; i++) {
            this.resetPhase(i);
            if (i > 1) {
                this.dom.tabs[i-1].classList.add('disabled');
                this.dom.tabs[i-1].classList.remove('completed');
            }
        }
        
        this.switchPhase(1);
    }

    switchPhase(phaseNum) {
        this.currentPhase = phaseNum;
        
        const progressPercentage = ((phaseNum - 1) / 5) * 100;
        this.dom.progressBar.style.width = `${progressPercentage}%`;
        
        this.dom.tabs.forEach((tab, index) => {
            tab.classList.remove('active');
            if (index === phaseNum - 1) {
                tab.classList.add('active');
            }
        });
        
        this.dom.contents.forEach((content, index) => {
            content.classList.add('hidden');
            if (index === phaseNum - 1) {
                content.classList.remove('hidden');
            }
        });
        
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
        this.dom.quotesPile.innerHTML = '';
        this.dom.quadrants.forEach(quad => {
            const content = quad.querySelector('.quadrant-content');
            content.innerHTML = '';
        });
        this.empathizeProgress = {};
        this.dom.nextButtons[1].classList.add('disabled');
        
        const quotes = [...this.currentChallenge.empathize.quotes];
        quotes.sort(() => Math.random() - 0.5);
        
        quotes.forEach(quote => {
            const card = document.createElement('div');
            card.classList.add('empathy-quote-card');
            card.setAttribute('draggable', 'true');
            card.setAttribute('id', quote.id);
            card.setAttribute('data-target', quote.quadrant);
            card.textContent = quote.text;
            
            const rotation = (Math.random() * 6 - 3).toFixed(1);
            card.style.transform = `rotate(${rotation}deg)`;
            
            card.addEventListener('dragstart', (e) => {
                e.dataTransfer.setData('text/plain', card.id);
                card.style.opacity = '0.5';
            });
            
            card.addEventListener('dragend', () => {
                card.style.opacity = '1';
            });
            
            card.addEventListener('click', (e) => {
                e.stopPropagation();
                if (this.empathizeSelectedCard) {
                    this.empathizeSelectedCard.style.outline = 'none';
                }
                this.empathizeSelectedCard = card;
                card.style.outline = '3px solid var(--color-primary)';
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
            
            quadrant.addEventListener('click', () => {
                if (this.empathizeSelectedCard) {
                    const card = this.empathizeSelectedCard;
                    card.style.outline = 'none';
                    this.empathizeSelectedCard = null;
                    this.placeEmpathyQuote(card, contentArea, targetQuad);
                }
            });
        });
        
        this.dom.quotesPile.addEventListener('click', () => {
            if (this.empathizeSelectedCard) {
                const card = this.empathizeSelectedCard;
                card.style.outline = 'none';
                this.empathizeSelectedCard = null;
                card.style.transform = `rotate(${(Math.random() * 6 - 3).toFixed(1)}deg)`;
                this.dom.quotesPile.appendChild(card);
                delete this.empathizeProgress[card.id];
                this.validateEmpathizeCompletion();
            }
        });
    }

    placeEmpathyQuote(card, contentArea, targetQuad) {
        const correctQuad = card.getAttribute('data-target');
        card.style.transform = 'none';
        contentArea.appendChild(card);
        this.empathizeProgress[card.id] = (targetQuad === correctQuad);
        this.validateEmpathizeCompletion();
    }

    validateEmpathizeCompletion() {
        const quotesCount = this.currentChallenge.empathize.quotes.length;
        const placedCount = Object.keys(this.empathizeProgress).length;
        
        if (placedCount === quotesCount) {
            const allCorrect = Object.values(this.empathizeProgress).every(val => val === true);
            if (allCorrect) {
                this.dom.nextButtons[1].classList.remove('disabled');
                this.dom.tabs[0].classList.add('completed');
            } else {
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
                    const blockText = slot.getAttribute('data-block-text');
                    const blockType = slot.getAttribute('data-slot');
                    
                    const blockIndex = Math.floor(Math.random() * 1000);
                    const block = document.createElement('div');
                    block.classList.add('pov-block');
                    block.setAttribute('draggable', 'true');
                    block.setAttribute('id', `block-${blockIndex}`);
                    block.setAttribute('data-type', blockType);
                    block.setAttribute('data-text', blockText);
                    block.textContent = blockText;
                    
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
            slot.style.borderColor = 'var(--color-accent)';
            setTimeout(() => {
                slot.style.borderColor = 'rgba(255,255,255,0.12)';
            }, 500);
            return;
        }
        
        block.parentNode.removeChild(block);
        
        slot.textContent = blockText;
        slot.classList.add('filled');
        slot.setAttribute('data-block-text', blockText);
        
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
        
        const idx = Math.floor(Math.random() * this.ideateStickyNotes.length);
        const idea = this.ideateStickyNotes.splice(idx, 1)[0];
        if (!idea || !idea.text) return;
        
        const note = document.createElement('div');
        note.classList.add('sticky-note');
        
        // Cozy mood board pastel colors
        const postItColors = ['#f4f1de', '#e07a5f', '#81b29a', '#f2cc8f', '#e8dbb0', '#e8c2b0'];
        const randomColor = postItColors[Math.floor(Math.random() * postItColors.length)];
        note.style.background = randomColor;
        
        const rotation = (Math.random() * 8 - 4).toFixed(1);
        note.style.setProperty('--rot', `${rotation}deg`);
        
        note.innerHTML = `
            <div class="sticky-note-text">${idea.text}</div>
            <div class="sticky-note-pin">${idea.valid ? 'Brief Match' : 'Creative Outlier'}</div>
        `;
        
        note.addEventListener('click', () => {
            if (note.classList.contains('selected')) {
                note.classList.remove('selected');
                this.ideateSelectedCount--;
            } else {
                if (this.ideateSelectedCount < 3) {
                    note.classList.add('selected');
                    this.ideateSelectedCount++;
                } else {
                    this.dom.ideateCount.style.color = 'var(--color-accent)';
                    setTimeout(() => {
                        this.dom.ideateCount.style.color = 'var(--color-primary)';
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
            
            el.addEventListener('click', () => {
                this.spawnBlueprintPart(part.name, part.icon);
            });
            
            this.dom.partsList.appendChild(el);
        });
    }

    spawnBlueprintPart(name, icon) {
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
        this.dom.feedbackFeed.innerHTML = '<div class="feed-placeholder">Waiting for feedback... Click the client testers above to launch.</div>';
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
                <div class="tester-status-tag" id="status-tag-${idx}">Not Surveyed</div>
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
        
        card.classList.add('tested');
        const statusTag = document.getElementById(`status-tag-${index}`);
        statusTag.textContent = `Reviewed (${persona.rating}/10)`;
        
        const placeholder = this.dom.feedbackFeed.querySelector('.feed-placeholder');
        if (placeholder) {
            this.dom.feedbackFeed.innerHTML = '';
        }
        
        const feedEntry = document.createElement('div');
        feedEntry.classList.add('feed-entry');
        feedEntry.innerHTML = `<strong>${persona.name}:</strong> "${persona.speech}"`;
        this.dom.feedbackFeed.appendChild(feedEntry);
        
        this.dom.feedbackFeed.scrollTop = this.dom.feedbackFeed.scrollHeight;
        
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
        this.dom.contents.forEach(content => content.classList.add('hidden'));
        this.dom.contents[5].classList.remove('hidden');
        
        const finalSatisfaction = this.dom.gaugeLabel.textContent;
        this.dom.successQuest.textContent = this.currentChallenge.title;
        this.dom.successSat.textContent = finalSatisfaction;
        
        triggerConfetti();
    }

    restartSandbox() {
        this.dom.labStage.classList.add('hidden');
        this.dom.challengeScreen.classList.remove('hidden');
        this.dom.challengeScreen.classList.add('active');
        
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

document.addEventListener('DOMContentLoaded', () => {
    new ParticleEngine('particles-canvas');
    new AppController();
});
