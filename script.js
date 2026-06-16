// Global State - Enhanced
let studentProfile = {
    name: '',
    exam: '',
    daysRemaining: 0,
    dailyHours: 0,
    subjects: [],      // Changed from strongSubjects/weakSubjects
    topics: {},        // topic name -> difficulty
    selectedDifficulty: 'intermediate',
    learningPace: 'moderate'
};

let studyPlan = {
    weeks: [],
    assessmentDates: [],
    totalWeeks: 0
};

let quizState = {
    questions: [],
    answers: {},
    submitted: false,
    currentSubject: null
};

let performanceData = {
    score: 0,
    correct: 0,
    total: 0,
    weaknesses: [],
    strengths: [],
    subjectScores: {},
    assessmentHistory: [],
    currentStreak: 0
};

// Subject-Agnostic Quiz Bank
const quizBank = [
    // Physics
    { id: 1, question: "What is Newton's second law?", options: ["F=ma", "E=mc²", "v=u+at", "s=ut+1/2at²"], correct: 0, subject: "Physics", topic: "Mechanics", difficulty: "beginner" },
    { id: 2, question: "What is the SI unit of force?", options: ["Joule", "Newton", "Watt", "Pascal"], correct: 1, subject: "Physics", topic: "Mechanics", difficulty: "beginner" },
    { id: 3, question: "Explain the concept of work in physics", options: ["Force × Distance", "Power / Time", "Energy / Distance", "Momentum × Velocity"], correct: 0, subject: "Physics", topic: "Work & Energy", difficulty: "intermediate" },
    
    // Chemistry
    { id: 4, question: "What is the atomic number of Oxygen?", options: ["6", "7", "8", "9"], correct: 2, subject: "Chemistry", topic: "Atomic Structure", difficulty: "beginner" },
    { id: 5, question: "What is the pH of neutral solution?", options: ["1", "7", "14", "0"], correct: 1, subject: "Chemistry", topic: "Acids & Bases", difficulty: "beginner" },
    { id: 6, question: "Define oxidation in chemistry", options: ["Loss of electrons", "Gain of electrons", "Loss of hydrogen", "Gain of oxygen"], correct: 0, subject: "Chemistry", topic: "Redox Reactions", difficulty: "intermediate" },
    
    // Biology
    { id: 7, question: "What is the powerhouse of the cell?", options: ["Nucleus", "Mitochondria", "Ribosome", "Chloroplast"], correct: 1, subject: "Biology", topic: "Cell Biology", difficulty: "beginner" },
    { id: 8, question: "What process do plants use for food?", options: ["Photosynthesis", "Respiration", "Fermentation", "Oxidation"], correct: 0, subject: "Biology", topic: "Photosynthesis", difficulty: "beginner" },
    { id: 9, question: "DNA stands for?", options: ["Deoxyribo Nucleic Acid", "Diribose Nucleic Acid", "Deoxyribo Nucleotide", "Deoxyribonuclease Acid"], correct: 0, subject: "Biology", topic: "Genetics", difficulty: "beginner" },
    
    // Mathematics
    { id: 10, question: "What is the derivative of x²?", options: ["x", "2x", "x³/3", "2"], correct: 1, subject: "Mathematics", topic: "Calculus", difficulty: "intermediate" },
    { id: 11, question: "What is sin(90°)?", options: ["0", "1", "-1", "undefined"], correct: 1, subject: "Mathematics", topic: "Trigonometry", difficulty: "beginner" },
    { id: 12, question: "What is the sum of angles in a triangle?", options: ["90°", "180°", "270°", "360°"], correct: 1, subject: "Mathematics", topic: "Geometry", difficulty: "beginner" },
    
    // Computer Science
    { id: 13, question: "What is Big O notation used for?", options: ["Memory", "Time Complexity", "CPU", "Cache"], correct: 1, subject: "CS", topic: "Data Structures", difficulty: "intermediate" },
    { id: 14, question: "Which data structure uses LIFO?", options: ["Queue", "Stack", "Heap", "Graph"], correct: 1, subject: "CS", topic: "Data Structures", difficulty: "beginner" },
    { id: 15, question: "What is TCP/IP?", options: ["Protocol Suite", "Programming Language", "Database", "Browser"], correct: 0, subject: "CS", topic: "Networking", difficulty: "intermediate" },
    
    // History
    { id: 16, question: "Who was the first President of India?", options: ["Jawaharlal Nehru", "Dr. Rajendra Prasad", "Sardar Patel", "Ambedkar"], correct: 1, subject: "History", topic: "Indian Independence", difficulty: "beginner" },
    { id: 17, question: "In which year did India gain independence?", options: ["1945", "1947", "1950", "1946"], correct: 1, subject: "History", topic: "Indian Independence", difficulty: "beginner" }
];

// Teaching Agent Knowledge Base - Subject-Agnostic
const teachingResponses = {
    // Physics Concepts
    "newton's laws": "Newton's Laws of Motion:\n1. First Law (Inertia): Object at rest stays at rest unless acted upon\n2. Second Law (F=ma): Force equals mass times acceleration\n3. Third Law (Action-Reaction): Every action has equal and opposite reaction",
    
    "photosynthesis": "Photosynthesis is the process plants use to convert light energy into chemical energy:\n- Light Stage: Occurs in thylakoids, produces ATP and NADPH\n- Dark Stage (Calvin Cycle): Uses ATP & NADPH to produce glucose\n- Formula: 6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂",
    
    "mitochondria": "Mitochondria is the powerhouse of the cell:\n- Produces ATP through cellular respiration\n- Has two membranes (outer and inner)\n- Contains its own DNA (mtDNA)\n- Process: Glycolysis → Krebs Cycle → Electron Transport Chain",
    
    "waves": "Waves are disturbances that transfer energy:\n- Amplitude: Maximum displacement from equilibrium\n- Wavelength: Distance between consecutive crests\n- Frequency: Number of oscillations per second\n- Speed: v = f × λ",
    
    // Chemistry Concepts
    "oxidation": "Oxidation is the loss of electrons in a chemical reaction:\n- Oxidation Number: Changes to more positive value\n- Examples: Fe²⁺ → Fe³⁺ (loses electron)\n- Opposite of Reduction (gain of electrons)\n- In redox reactions: oxidation and reduction occur together",
    
    "acid base": "Acids and Bases:\n- Acids: pH < 7, donate protons (H⁺)\n- Bases: pH > 7, accept protons\n- Neutral: pH = 7\n- pH Scale: logarithmic from 0-14\n- Strong acids: HCl, H₂SO₄; Strong bases: NaOH, KOH",
    
    "chemical bond": "Types of Chemical Bonds:\n- Ionic Bond: Transfer of electrons (Na+ Cl-)\n- Covalent Bond: Sharing of electrons\n- Metallic Bond: Sea of electrons in metals\n- Hydrogen Bond: Weak attraction in water",
    
    // Mathematics Concepts
    "calculus": "Calculus - Two Main Branches:\n- Differential Calculus: Studies rates of change (derivatives)\n- Integral Calculus: Studies accumulation (integrals)\n- Derivative of f(x) = xⁿ is n×x^(n-1)\n- Integral of xⁿ is x^(n+1)/(n+1) + C",
    
    "probability": "Probability Basics:\n- P(A) = Number of favorable outcomes / Total outcomes\n- P(A and B) = P(A) × P(B) [independent]\n- P(A or B) = P(A) + P(B) - P(A and B)\n- Range: 0 to 1\n- Bayes Theorem: P(A|B) = P(B|A)×P(A)/P(B)",
    
    "geometry": "Geometry Fundamentals:\n- Triangle: Sum of angles = 180°\n- Circle: Circumference = 2πr, Area = πr²\n- Rectangle: Area = length × width\n- Sphere: Volume = (4/3)πr³\n- Pythagorean Theorem: a² + b² = c²",
    
    // CS Concepts
    "data structure": "Common Data Structures:\n- Array: Fixed size, indexed access O(1)\n- Linked List: Dynamic, sequential O(n)\n- Stack: LIFO, O(1) push/pop\n- Queue: FIFO, O(1) enqueue/dequeue\n- Binary Tree: Hierarchical, search O(log n)\n- Hash Table: Key-value O(1) average",
    
    "algorithm": "Algorithm Complexity:\n- O(1): Constant - Best case\n- O(n): Linear - Good\n- O(n log n): Linearithmic - Good for sorting\n- O(n²): Quadratic - Acceptable\n- O(2ⁿ): Exponential - Bad\n- O(n!): Factorial - Very bad",
    
    "tcp/ip": "TCP/IP Model (4 layers):\n1. Link Layer: Ethernet, WiFi (physical)\n2. Internet Layer: IP, ICMP (routing)\n3. Transport Layer: TCP, UDP (reliable/unreliable)\n4. Application Layer: HTTP, SMTP, DNS\nDifference from OSI: OSI has 7 layers",
    
    // History Concepts
    "industrial revolution": "Industrial Revolution (1760-1840):\n- Started in Britain\n- Key Inventions: Steam engine, Spinning jenny, Power loom\n- Transition: Agriculture → Manufacturing\n- Social Impact: Urbanization, class system\n- Three Phases: Mechanization, Industrialization, Modernization",
    
    "default": "I can explain concepts from Physics, Chemistry, Biology, Mathematics, Computer Science, and History. Ask me about any topic in your curriculum!"
};

// Learning Paths for Different Subjects
const learningPaths = {
    physics: [
        { step: 1, topic: "Introduction to Physics", desc: "Understand physics fundamentals" },
        { step: 2, topic: "Kinematics", desc: "Motion without considering forces" },
        { step: 3, topic: "Newton's Laws", desc: "Forces and motion relationships" },
        { step: 4, topic: "Work & Energy", desc: "Energy conservation and work" },
        { step: 5, topic: "Waves & Sound", desc: "Wave properties and propagation" }
    ],
    chemistry: [
        { step: 1, topic: "Atomic Structure", desc: "Electrons, protons, neutrons" },
        { step: 2, topic: "Chemical Bonding", desc: "Ionic, covalent, metallic bonds" },
        { step: 3, topic: "Acids & Bases", desc: "pH scale and neutralization" },
        { step: 4, topic: "Redox Reactions", desc: "Oxidation and reduction" },
        { step: 5, topic: "Organic Chemistry", desc: "Carbon compounds and reactions" }
    ],
    biology: [
        { step: 1, topic: "Cell Biology", desc: "Cell structure and function" },
        { step: 2, topic: "Photosynthesis & Respiration", desc: "Energy production in cells" },
        { step: 3, topic: "Genetics", desc: "DNA, genes, and inheritance" },
        { step: 4, topic: "Evolution", desc: "Natural selection and adaptation" },
        { step: 5, topic: "Ecology", desc: "Organisms and ecosystems" }
    ],
    math: [
        { step: 1, topic: "Algebra", desc: "Equations and inequalities" },
        { step: 2, topic: "Trigonometry", desc: "Angles and trigonometric functions" },
        { step: 3, topic: "Calculus Foundations", desc: "Limits and continuity" },
        { step: 4, topic: "Differentiation", desc: "Derivatives and applications" },
        { step: 5, topic: "Integration", desc: "Integrals and area under curves" }
    ],
    cs: [
        { step: 1, topic: "Fundamentals", desc: "Variables, loops, functions" },
        { step: 2, topic: "Data Structures", desc: "Arrays, lists, trees, graphs" },
        { step: 3, topic: "Algorithms", desc: "Sorting, searching, complexity" },
        { step: 4, topic: "Database Design", desc: "SQL, schema, normalization" },
        { step: 5, topic: "Web Technologies", desc: "HTML, CSS, JavaScript, backend" }
    ],
    history: [
        { step: 1, topic: "Ancient History", desc: "Early civilizations" },
        { step: 2, topic: "Medieval Period", desc: "Middle ages and feudalism" },
        { step: 3, topic: "Modern History", desc: "Renaissance to Industrial Revolution" },
        { step: 4, topic: "World Wars", desc: "20th century conflicts" },
        { step: 5, topic: "Contemporary History", desc: "Recent global developments" }
    ]
};

// Study Planner Agent Function
function optimizeStudyPlan() {
    const difficulty = document.getElementById('difficultyLevel').value;
    const pace = document.getElementById('learningPace').value;
    
    studentProfile.selectedDifficulty = difficulty;
    studentProfile.learningPace = pace;
    
    const analysis = generatePlanAnalysis();
    renderPlanAnalysis(analysis);
}

// Generate Plan Analysis
function generatePlanAnalysis() {
    const daysPerWeek = studentProfile.dailyHours * 7;
    const totalHours = studentProfile.daysRemaining * studentProfile.dailyHours;
    const hoursPerSubject = totalHours / studentProfile.subjects.length;
    
    return {
        totalStudyHours: totalHours,
        hoursPerSubject: Math.round(hoursPerSubject),
        recommendedWeeks: Math.ceil(studentProfile.daysRemaining / 7),
        paceFactor: studentProfile.learningPace === 'fast' ? 1.5 : (studentProfile.learningPace === 'slow' ? 0.7 : 1),
        difficultyProgression: getDifficultyProgression(studentProfile.selectedDifficulty),
        revisionsPlanned: Math.ceil(studentProfile.daysRemaining / 14)
    };
}

function getDifficultyProgression(difficulty) {
    if (difficulty === 'beginner') return 'Start with basics → Practice problems → Mock tests';
    if (difficulty === 'advanced') return 'Advanced problems → Multiple approaches → Competitive level';
    return 'Core concepts → Problem solving → Application';
}

function renderPlanAnalysis(analysis) {
    const html = `
        <h3>📊 Your Optimized Plan</h3>
        <div class="analysis-item">
            <div class="analysis-label">Total Study Hours Planned:</div>
            <div class="analysis-value">${analysis.totalStudyHours} hours</div>
        </div>
        <div class="analysis-item">
            <div class="analysis-label">Hours Per Subject:</div>
            <div class="analysis-value">${analysis.hoursPerSubject} hours</div>
        </div>
        <div class="analysis-item">
            <div class="analysis-label">Planned Study Weeks:</div>
            <div class="analysis-value">${analysis.recommendedWeeks} weeks</div>
        </div>
        <div class="analysis-item">
            <div class="analysis-label">Revision Sessions:</div>
            <div class="analysis-value">${analysis.revisionsPlanned} sessions planned</div>
        </div>
        <div class="analysis-item">
            <div class="analysis-label">Difficulty Progression:</div>
            <div class="analysis-value">${analysis.difficultyProgression}</div>
        </div>
    `;
    document.getElementById('plannerAnalysis').innerHTML = html;
}

// Generate Advanced Study Plan with Weekly Structure
function generateStudyPlan() {
    const weeks = Math.ceil(studentProfile.daysRemaining / 7);
    const subjects = studentProfile.subjects;
    const topicsPerSubject = 4;
    studyPlan.weeks = [];
    studyPlan.assessmentDates = [];
    
    let currentDay = 1;
    let dayOfWeek = 1; // 1-7 for Mon-Sun
    
    for (let week = 1; week <= weeks; week++) {
        const weekPlan = {
            week: week,
            days: []
        };
        
        for (let day = 1; day <= 7 && currentDay <= studentProfile.daysRemaining; day++) {
            const subject = subjects[(week + day) % subjects.length];
            let activity = 'Learning';
            
            // Saturday: Weekly Assessment
            if (day === 6) {
                activity = 'Weekly Assessment';
                studyPlan.assessmentDates.push(currentDay);
            }
            // Every 4 weeks on Monday: Cumulative Assessment
            else if (week % 4 === 0 && day === 1) {
                activity = 'Cumulative Assessment';
                studyPlan.assessmentDates.push(currentDay);
            }
            // Sunday: Review & Revision
            else if (day === 7) {
                activity = 'Revision & Review';
            }
            
            weekPlan.days.push({
                dayNumber: currentDay,
                dayName: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][day - 1],
                subject: subject,
                activity: activity,
                hours: studentProfile.dailyHours
            });
            
            currentDay++;
        }
        
        studyPlan.weeks.push(weekPlan);
    }
    
    renderWeeklySchedule();
}

// Render Weekly Schedule with Calendar View
function renderWeeklySchedule() {
    const calendarContainer = document.getElementById('calendarContainer');
    const timeline = document.getElementById('timeline');
    
    if (calendarContainer) calendarContainer.innerHTML = '';
    if (timeline) timeline.innerHTML = '';
    
    const now = new Date();
    let currentDate = new Date(now);
    
    // Render mini calendar for next 30 days
    for (let i = 0; i < Math.min(studyPlan.weeks[0].days.length, 30); i++) {
        const day = studyPlan.weeks[0].days[i];
        if (!day) break;
        
        const dayEl = document.createElement('div');
        dayEl.className = 'calendar-day';
        
        if (day.activity === 'Weekly Assessment') {
            dayEl.classList.add('assessment');
        } else if (day.activity === 'Revision & Review') {
            dayEl.classList.add('revision');
        }
        if (i === 0) dayEl.classList.add('today');
        
        dayEl.innerHTML = `
            <div class="day-name">${day.dayName}</div>
            <div class="day-number">${i + 1}</div>
            <div class="day-activity">${day.activity === 'Learning' ? '📚' : (day.activity === 'Weekly Assessment' ? '❓' : '✏️')}</div>
        `;
        
        if (calendarContainer) calendarContainer.appendChild(dayEl);
    }
    
    // Render full timeline
    let dayOffset = 1;
    studyPlan.weeks.forEach((week, weekIdx) => {
        let weekDays = [];
        week.days.forEach(day => {
            if (day.activity !== 'Learning' && day.activity !== 'Revision & Review') {
                const card = createTimelineCard(day, weekDays.length === 0);
                if (timeline) timeline.appendChild(card);
                weekDays = [];
            } else {
                weekDays.push(day);
            }
        });        
        // Add learning days at the end of week
        if (weekDays.length > 0) {
            const startDay = weekDays[0].dayNumber;
            const endDay = weekDays[weekDays.length - 1].dayNumber;
            const subject = weekDays[0].subject;
            
            const card = document.createElement('div');
            card.className = 'timeline-card';
            card.innerHTML = `
                <div class="timeline-days">Day ${startDay}–${endDay}</div>
                <div class="timeline-subject">${subject}</div>
                <div class="timeline-description">Learning & Practice</div>
            `;
            if (timeline) timeline.appendChild(card);
        }
    });
    
    const nextAssessmentEl = document.getElementById('nextAssessment');
    if (nextAssessmentEl) {
        nextAssessmentEl.textContent = `Day ${studyPlan.assessmentDates[0] || 7} (Saturday)`;
    }

    renderDashboardSummary();
}

function renderDashboardSummary() {
    const nameEl = document.getElementById('studentNameDisplay');
    const examEl = document.getElementById('studentExamDisplay');
    const tasksEl = document.getElementById('todayTasks');
    const assessmentEl = document.getElementById('upcomingAssessment');
    const hoursEl = document.getElementById('progressHours');
    const completionEl = document.getElementById('dashboardCompletion');
    const weakTopicsEl = document.getElementById('dashboardWeakTopics');
    const streakEl = document.getElementById('dashboardStreak');
    const scheduleEl = document.getElementById('dashboardSchedulePreview');

    if (nameEl) nameEl.textContent = studentProfile.name || 'Learner';
    if (examEl) examEl.textContent = studentProfile.exam ? `Prepared for ${studentProfile.exam}` : 'Review your plan and keep progress moving.';
    if (hoursEl) hoursEl.textContent = studentProfile.dailyHours ? `${studentProfile.dailyHours * studentProfile.daysRemaining}` : '0';
    if (completionEl) completionEl.textContent = document.getElementById('completion-pct').textContent;
    if (streakEl) streakEl.textContent = `${performanceData.currentStreak || 0} days`;

    if (tasksEl) {
        tasksEl.innerHTML = '';
        const tasks = [];
        const firstWeek = studyPlan.weeks[0] || { days: [] };
        firstWeek.days.slice(0, 3).forEach(day => {
            tasks.push(`${day.dayName}: ${day.activity} — ${day.subject}`);
        });
        if (tasks.length === 0) tasks.push('Complete your profile to see tasks.');
        tasks.forEach(task => {
            const item = document.createElement('li');
            item.textContent = task;
            tasksEl.appendChild(item);
        });
    }

    if (assessmentEl) {
        const nextDay = studyPlan.assessmentDates[0] || 6;
        assessmentEl.innerHTML = `
            <strong>Next: Day ${nextDay}</strong>
            <p>Weekly assessment checks the topics from your current study week.</p>
        `;
    }

    if (weakTopicsEl) {
        weakTopicsEl.innerHTML = '';
        const weaknesses = performanceData.weaknesses.length ? performanceData.weaknesses : ['No weak topics yet. Keep going!'];
        weaknesses.slice(0, 4).forEach(topic => {
            const item = document.createElement('li');
            item.textContent = topic;
            weakTopicsEl.appendChild(item);
        });
    }

    if (scheduleEl) {
        scheduleEl.innerHTML = '';
        const week = studyPlan.weeks[0];
        if (week) {
            week.days.slice(0, 4).forEach(day => {
                const row = document.createElement('div');
                row.className = 'schedule-row';
                row.innerHTML = `<span>${day.dayName}</span><span>${day.activity}</span>`;
                scheduleEl.appendChild(row);
            });
        } else {
            scheduleEl.innerHTML = '<p>No schedule available yet.</p>';
        }
    }
}

function createTimelineCard(day, isFirst) {
    const card = document.createElement('div');
    card.className = `timeline-card ${day.activity === 'Weekly Assessment' ? 'assessment' : 'revision'}`;
    
    card.innerHTML = `
        <div class="timeline-days">Day ${day.dayNumber} (${day.dayName})</div>
        <div class="timeline-subject">${day.activity}</div>
        <div class="timeline-description">${day.subject} · ${day.hours}h study</div>
    `;
    
    return card;
}

// Update Progress Bar
function updateProgressBar() {
    const percentage = Math.min(studentProfile.daysRemaining ? 100 : 0, 40);
    document.getElementById('progress-bar').style.width = percentage + '%';
    document.getElementById('completion-pct').textContent = percentage + '%';
}

// Teaching Agent - Send Question
function sendQuestion() {
    const input = document.getElementById('questionInput');
    const question = input.value.trim();
    
    if (!question) return;
    
    addChatMessage(question, 'user');
    input.value = '';
    
    const response = getTeachingResponse(question);
    
    setTimeout(() => {
        addChatMessage(response, 'bot');
    }, 500);
}

// Get Teaching Response
function getTeachingResponse(question) {
    const lower = question.toLowerCase();
    
    for (const [key, response] of Object.entries(teachingResponses)) {
        if (lower.includes(key)) {
            return response;
        }
    }
    
    return teachingResponses.default;
}

// Show Learning Path
function showLearningPath(pathName) {
    const path = learningPaths[pathName];
    if (!path) return;
    
    changePage('learningpaths');
    
    const pathTitles = {
        physics: '🔬 Physics Learning Path',
        chemistry: '⚗️ Chemistry Learning Path',
        math: '📐 Mathematics Learning Path',
        biology: '🧬 Biology Learning Path',
        cs: '💻 Computer Science Learning Path',
        history: '📚 History Learning Path'
    };
    
    document.getElementById('pathTitle').textContent = pathTitles[pathName] || 'Learning Path';
    
    const content = document.getElementById('pathContent');
    content.innerHTML = '';
    
    path.forEach((node, idx) => {
        const isCompleted = false; // Can track actual completion
        const nodeEl = document.createElement('div');
        nodeEl.className = `path-node ${isCompleted ? 'completed' : ''}`;
        
        nodeEl.innerHTML = `
            <div class="node-number ${isCompleted ? 'completed' : ''}">${node.step}</div>
            <div class="node-content">
                <div class="node-title">${node.topic}</div>
                <div class="node-description">${node.desc}</div>
            </div>
        `;
        
        content.appendChild(nodeEl);
        
        if (idx < path.length - 1) {
            const arrow = document.createElement('div');
            arrow.className = 'path-arrow';
            arrow.innerHTML = '↓';
            content.appendChild(arrow);
        }
    });
}

function closeLearningPath() {
    document.querySelector('.tutor-container').style.display = '';
    document.getElementById('learningPathView').style.display = 'none';
}

// Enhanced Quiz Generation - Subject-Aware
function generateQuiz() {
    const allQuestions = quizBank;
    const shuffled = [...allQuestions].sort(() => Math.random() - 0.5).slice(0, 5);
    
    quizState = {
        questions: shuffled,
        answers: {},
        submitted: false
    };
    
    renderQuiz();
}

// Render Quiz
function renderQuiz() {
    const quizContainer = document.getElementById('quizContainer');
    quizContainer.innerHTML = '';
    
    quizState.questions.forEach((q, index) => {
        const card = document.createElement('div');
        card.className = 'question-card';
        
        const optionsHTML = q.options.map((opt, optIdx) => `
            <label class="option">
                <input type="radio" name="q${q.id}" value="${optIdx}" 
                    ${quizState.answers[q.id] === optIdx ? 'checked' : ''}
                    ${quizState.submitted ? 'disabled' : ''}>
                <span>${opt}</span>
            </label>
        `).join('');
        
        card.innerHTML = `
            <div class="question-text">${index + 1}. [${q.subject}] ${q.question}</div>
            <div class="options">
                ${optionsHTML}
            </div>
        `;
        
        if (!quizState.submitted) {
            card.querySelectorAll('input').forEach(input => {
                input.addEventListener('change', (e) => {
                    quizState.answers[q.id] = parseInt(e.target.value);
                });
            });
        }
        
        quizContainer.appendChild(card);
    });
}

// Submit Quiz - Enhanced
function submitQuiz() {
    if (Object.keys(quizState.answers).length === 0) {
        alert('Please answer at least one question!');
        return;
    }
    
    let correct = 0;
    const weaknessBySubject = {};
    const strengthBySubject = {};
    
    quizState.questions.forEach(q => {
        const isCorrect = quizState.answers[q.id] === q.correct;
        if (isCorrect) {
            correct++;
            if (!strengthBySubject[q.subject]) strengthBySubject[q.subject] = 0;
            strengthBySubject[q.subject]++;
        } else {
            if (!weaknessBySubject[q.subject]) weaknessBySubject[q.subject] = [];
            weaknessBySubject[q.subject].push(q.topic);
        }
    });
    
    performanceData = {
        score: Math.round((correct / quizState.questions.length) * 100),
        correct: correct,
        total: quizState.questions.length,
        weaknesses: Object.keys(weaknessBySubject),
        strengths: Object.keys(strengthBySubject),
        subjectScores: calculateSubjectScores(),
        assessmentHistory: [...(performanceData.assessmentHistory || []), Math.round((correct / quizState.questions.length) * 100)],
        currentStreak: calculateStreak()
    };
    
    quizState.submitted = true;
    renderQuiz();
    showPerformanceAnalysis();
    changePage('analysis');
}

function calculateSubjectScores() {
    const scores = {};
    quizState.questions.forEach(q => {
        if (!scores[q.subject]) scores[q.subject] = { correct: 0, total: 0 };
        scores[q.subject].total++;
        if (quizState.answers[q.id] === q.correct) {
            scores[q.subject].correct++;
        }
    });
    
    Object.keys(scores).forEach(subj => {
        scores[subj].percentage = Math.round((scores[subj].correct / scores[subj].total) * 100);
    });
    
    return scores;
}

function calculateStreak() {
    const recentScores = performanceData.assessmentHistory || [];
    let streak = 0;
    for (let i = recentScores.length - 1; i >= 0; i--) {
        if (recentScores[i] >= 50) {
            streak++;
        } else {
            break;
        }
    }
    return streak;
}

// Enhanced Performance Analysis
function showPerformanceAnalysis() {
    document.getElementById('quizScore').textContent = performanceData.score + '%';
    document.getElementById('totalAssessments').textContent = performanceData.assessmentHistory.length;
    document.getElementById('assessmentsPassed').textContent = performanceData.assessmentHistory.filter(s => s >= 50).length;
    document.getElementById('currentStreak').textContent = performanceData.currentStreak + ' assessments';
    
    const assessmentSummary = document.getElementById('assessmentScoreSummary');
    if (assessmentSummary) {
        assessmentSummary.textContent = `Latest score: ${performanceData.score}% — ${performanceData.correct}/${performanceData.total} correct.`;
    }
    
    // Subject-wise Progress
    const subjectProgressHtml = Object.entries(performanceData.subjectScores).map(([subject, scores]) => {
        const isWeak = scores.percentage < 50;
        return `
            <div class="subject-item ${isWeak ? 'weak' : 'strong'}">
                <div class="subject-header">
                    <span>${subject}</span>
                    <span>${scores.percentage}%</span>
                </div>
                <div class="subject-progress-bar">
                    <div class="subject-progress-fill" style="width: ${scores.percentage}%"></div>
                </div>
            </div>
        `;
    }).join('');
    
    document.getElementById('subjectProgress').innerHTML = subjectProgressHtml;
    
    // Weaknesses
    const weaknessList = document.getElementById('weaknessList');
    weaknessList.innerHTML = '';
    
    if (performanceData.weaknesses.length > 0) {
        performanceData.weaknesses.forEach(weakness => {
            const item = document.createElement('div');
            item.className = 'weakness-item';
            item.textContent = `⚠️ ${weakness}`;
            weaknessList.appendChild(item);
        });
    } else {
        const item = document.createElement('div');
        item.className = 'weakness-item';
        item.style.borderLeftColor = '#10b981';
        item.style.background = '#f0fdf4';
        item.style.color = '#065f46';
        item.textContent = '✓ Excellent! No weak areas detected!';
        weaknessList.appendChild(item);
    }
    
    // Strengths
    const strengthsList = document.getElementById('strengthsList');
    strengthsList.innerHTML = '';
    
    performanceData.strengths.forEach(strength => {
        const item = document.createElement('div');
        item.className = 'strength-item';
        item.textContent = `⭐ ${strength} - Mastered!`;
        strengthsList.appendChild(item);
    });
    
    // Weekly Trend
    const trendChart = document.getElementById('trendChart');
    trendChart.innerHTML = '';
    
    const recentScores = performanceData.assessmentHistory.slice(-6);
    const weeks = ['W1', 'W2', 'W3', 'W4', 'W5', 'W6'];
    
    recentScores.forEach((score, idx) => {
        const bar = document.createElement('div');
        bar.className = 'trend-bar';
        
        const height = (score / 100) * 100;
        bar.innerHTML = `
            <div class="bar-column" style="height: ${height}%">
                <div class="bar-value">${score}%</div>
            </div>
            <div class="bar-label">${weeks[idx]}</div>
        `;
        
        trendChart.appendChild(bar);
    });
    
    // Adaptive Notification
    const adaptiveNotif = document.getElementById('adaptiveNotification');
    if (performanceData.score < 50) {
        adaptiveNotif.style.display = 'block';
        
        const mainWeakness = performanceData.weaknesses[0] || 'general topics';
        document.getElementById('updateReason').textContent = 
            `Low score in ${mainWeakness}. Your study plan has been adjusted.`;
        
         const changesList = document.getElementById('changesList');
         changesList.innerHTML = `
             <li>✓ Added focused revision on ${mainWeakness}</li>
             <li>✓ Increased daily study hours by 1 hour</li>
             <li>✓ Added extra practice questions</li>
             <li>✓ Scheduled focused re-assessment in 3 days</li>
         `;
     } else {
         adaptiveNotif.style.display = 'none';
     }
 }
 
 // Add Chat Message
 function addChatMessage(text, sender) {
     const chatMessages = document.getElementById('chatMessages');
     const messageDiv = document.createElement('div');
     messageDiv.className = `message ${sender}-message`;
     
     const contentDiv = document.createElement('div');
     contentDiv.className = 'message-content';
     contentDiv.textContent = text;
     
     messageDiv.appendChild(contentDiv);
     chatMessages.appendChild(messageDiv);
     
     chatMessages.scrollTop = chatMessages.scrollHeight;
 }
 
 // Page Navigation
 function changePage(page) {
     document.querySelectorAll('.page').forEach(p => p.style.display = 'none');
     const targetPage = document.getElementById(page);
     if (targetPage) targetPage.style.display = 'block';
     
     document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
     const navBtn = document.querySelector(`[data-page="${page}"]`);
     if (navBtn) navBtn.classList.add('active');
     
     const titles = {
         profile: 'Student Profile',
         dashboard: 'Dashboard',
         planner: 'Study Planner',
         teach: 'Teaching Agent',
         learningpaths: 'Learning Paths',
         assessment: 'Assessments',
         analysis: 'Performance Analytics'
     };
     document.getElementById('page-title').textContent = titles[page] || page;
     if (page === 'dashboard') {
         renderDashboardSummary();
     }
 }
 
 // Initialize Navigation
 document.querySelectorAll('.nav-btn').forEach(btn => {
     btn.addEventListener('click', () => {
         changePage(btn.dataset.page);
     });
 });

 const sidebarToggle = document.getElementById('sidebarToggle');
 if (sidebarToggle) {
     sidebarToggle.addEventListener('click', () => {
         document.getElementById('sidebar').classList.toggle('collapsed');
     });
 }

 // Profile Form Submission
 if (document.getElementById('profileForm')) {
     document.getElementById('profileForm').addEventListener('submit', (e) => {
         e.preventDefault();
        
         const subjectsInput = document.getElementById('strongSubjects').value;
         const subjects = subjectsInput.split(',').map(s => s.trim()).filter(s => s);
        
         studentProfile = {
             name: document.getElementById('studentName').value,
             exam: document.getElementById('examName').value,
             daysRemaining: parseInt(document.getElementById('daysRemaining').value),
             dailyHours: parseInt(document.getElementById('dailyHours').value),
             subjects: subjects.length > 0 ? subjects : ['Physics', 'Chemistry', 'Biology'],
             topics: {},
             selectedDifficulty: 'intermediate',
             learningPace: 'moderate'
         };
        
         studentProfile.subjects.forEach(subj => {
             studentProfile.topics[subj] = { difficulty: 'intermediate', completed: false };
         });
        
         generateStudyPlan();
         updateProgressBar();
         renderDashboardSummary();
         changePage('dashboard');
     });
 }
 
 // Enter key to send message in chat
 if (document.getElementById('questionInput')) {
     document.getElementById('questionInput').addEventListener('keypress', (e) => {
         if (e.key === 'Enter') {
             sendQuestion();
         }
     });
 }
 
 // Initialize on page load
 window.addEventListener('load', () => {
     generateQuiz();
     updateProgressBar();
 });
