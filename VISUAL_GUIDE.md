# 🎨 Visual Guide - Adaptive Exam Prep Agent

## 📐 Application Layout

```
┌─────────────────────────────────────────────────────────────┐
│ 📚 ExamPrep  │  Your Personalized Study Plan    │  Completion: 0% │
│              ├────────────────────────────────────────────────┤
│              │ [PROGRESS BAR ▓░░░░░░░░░░░░░░░░░░░░░░░░░]     │
├──────────────┼────────────────────────────────────────────────┤
│ 👤 Profile   │                                                 │
│ 📊 Dashboard │  ┌────────────────────┐  ┌──────────────────┐  │
│ 🤖 Tutor     │  │  Day 1-5           │  │  Day 6           │  │
│ ❓ Assessment│  │  Computer Networks │  │  Assessment      │  │
│ 📈 Analysis  │  └────────────────────┘  └──────────────────┘  │
│              │                                                 │
│              │  ┌────────────────────┐  ┌──────────────────┐  │
│              │  │  Day 7-10          │  │  Day 11          │  │
│              │  │  Routing & Switch  │  │  Assessment      │  │
│              │  └────────────────────┘  └──────────────────┘  │
└──────────────┴────────────────────────────────────────────────┘
```

---

## 🎯 Page Layouts

### 1. Profile Page Layout
```
┌─────────────────────────────────────────────────────────────┐
│                   Create Your Study Profile                  │
│                                                               │
│  ┌────────────────────────────────────────────────────────┐  │
│  │  Student Name        ______________________________    │  │
│  │  Exam Name          [Dropdown ▼]                     │  │
│  │  Days Remaining:  ____    Daily Hours:  ____        │  │
│  │  Strong Subjects  ______________________________     │  │
│  │  Weak Subjects    ______________________________     │  │
│  │  [         Generate Study Plan         ]            │  │
│  └────────────────────────────────────────────────────────┘  │
│                                                               │
│  ┌───────────────┐  ┌───────────────┐  ┌──────────────┐    │
│  │ 📋 How Works  │  │ 🎯 Adaptive   │  │ 💡 AI Support│   │
│  │               │  │               │  │              │    │
│  │ Fill details  │  │ Plan adapts   │  │ Get instant  │    │
│  │ & we'll gen.. │  │ based on      │  │ help from    │    │
│  │ personalized  │  │ performance   │  │ AI tutor     │    │
│  └───────────────┘  └───────────────┘  └──────────────┘    │
└─────────────────────────────────────────────────────────────┘
```

### 2. Study Plan Dashboard
```
┌─────────────────────────────────────────────────────────────┐
│              Your Personalized Study Plan                    │
│  Total Days: 30    |    Daily Hours: 4                       │
│                                                               │
│  ┌──────────────────┐ ┌──────────────────┐ ┌──────────────┐ │
│  │ DAY 1-5          │ │ DAY 6            │ │ DAY 7-10     │ │
│  │ Computer Network │ │ Assessment       │ │ Routing &    │ │
│  │ Deep learning &  │ │ Test your        │ │ Switching    │ │
│  │ practice         │ │ understanding    │ │ Deep learning│ │
│  └──────────────────┘ └──────────────────┘ └──────────────┘ │
│                                                               │
│  ┌──────────────────┐ ┌──────────────────┐ ┌──────────────┐ │
│  │ DAY 11           │ │ DAY 12-16        │ │ DAY 17-30    │ │
│  │ Assessment       │ │ Operating Systems│ │ Final        │ │
│  │ Test your        │ │ Deep learning &  │ │ Revision     │ │
│  │ understanding    │ │ practice         │ │ Mock tests   │ │
│  └──────────────────┘ └──────────────────┘ └──────────────┘ │
│                                                               │
│  [ Start Assessment ]                                        │
└─────────────────────────────────────────────────────────────┘
```

### 3. AI Tutor Layout
```
┌──────────────────────────────┐  ┌─────────────────────────────┐
│      Chat Interface          │  │   Popular Topics            │
│  ┌──────────────────────┐    │  │ ┌─────────────────────────┐ │
│  │ Hi! I'm your AI      │◄───┤  │ │ TCP/IP Model            │ │
│  │ Tutor...             │    │  │ └─────────────────────────┘ │
│  └──────────────────────┘    │  │ ┌─────────────────────────┐ │
│                               │  │ │ Deadlock                │ │
│                               │  │ └─────────────────────────┘ │
│                               │  │ ┌─────────────────────────┐ │
│  ┌──────────────────────┐    │  │ │ Routing Protocols       │ │
│  │ ───────────────────► │    │  │ └─────────────────────────┘ │
│  │ User's question      │    │  │ ┌─────────────────────────┐ │
│  └──────────────────────┘    │  │ │ Data Structures         │ │
│                               │  │ └─────────────────────────┘ │
│  [ Ask a question...  ] [Send]│  │ ┌─────────────────────────┐ │
│                               │  │ │ Algorithms              │ │
│                               │  │ └─────────────────────────┘ │
│                               │  │ ┌─────────────────────────┐ │
│                               │  │ │ OOP Concepts            │ │
│                               │  │ └─────────────────────────┘ │
└──────────────────────────────┘  └─────────────────────────────┘
```

### 4. Assessment Layout
```
┌─────────────────────────────────────────────────────────────┐
│                  Take an Assessment                          │
│           Answer the following 5 questions                   │
│                                                               │
│  1. What is the correct order of OSI model layers?          │
│     ○ Physical, Data Link, Network, Transport...            │
│     ○ Application, Presentation, Session...                 │
│     ○ Network, Transport, Physical...                       │
│     ○ Physical, Network, Data Link...                       │
│                                                               │
│  2. Which routing protocol uses hop count as metric?        │
│     ○ OSPF                                                   │
│     ○ BGP                                                    │
│     ◉ RIP                                                    │
│     ○ EIGRP                                                  │
│                                                               │
│  3. What is a deadlock in operating systems?               │
│     ○ When a process is waiting for I/O                    │
│     ○ When two or more processes are blocked...            │
│     ○ When a process terminates abnormally                 │
│     ○ When memory is full                                   │
│                                                               │
│  [ Generate New Quiz ]      [ Submit Quiz ]                 │
└─────────────────────────────────────────────────────────────┘
```

### 5. Performance Analysis Layout
```
┌────────────────────┐  ┌────────────────────┐  ┌──────────────┐
│   QUIZ SCORE       │  │  SCORE BREAKDOWN   │  │  WEAKNESSES  │
│   ┌──────────────┐ │  │                    │  │  DETECTED    │
│   │   ██████     │ │  │  Questions: 5      │  │  ⚠️ Routing  │
│   │     40%      │ │  │  Correct: 2        │  │  Protocols   │
│   │              │ │  │  Accuracy: 40%     │  │  ⚠️ Network  │
│   └──────────────┘ │  │                    │  │  Topology    │
│   Quiz Score       │  └────────────────────┘  └──────────────┘
└────────────────────┘
                         ┌────────────────────────────────────┐
                         │ 🔄 PLAN UPDATED                    │
                         │ Reason:                            │
                         │ Low score in Routing Protocols     │
                         │                                    │
                         │ Changes:                           │
                         │ ✓ Added 3 revision days           │
                         │ ✓ Added extra practice questions  │
                         │ ✓ Scheduled re-test               │
                         │                                    │
                         │ [View Updated Plan]                │
                         └────────────────────────────────────┘
```

---

## 🎨 Color Palette

| Color | Hex Code | Usage |
|-------|----------|-------|
| Primary Blue | #1e40af | Sidebar, buttons, headings |
| Light Blue | #f0f4ff | Card backgrounds, highlights |
| Success Green | #10b981 | Success messages, checkmarks |
| Warning Orange | #f59e0b | Notifications, warnings |
| Error Red | #ef4444 | Errors, weak areas |
| Light Gray | #f5f7fa | Page background |
| Dark Gray | #1f2937 | Text, headings |

---

## 🃏 Card Types

### Study Plan Card (Blue)
```
┌─────────────────────┐
│ DAY 1-5             │ ◄─ Blue left border
│ Computer Networks   │ ◄─ Large bold subject
│ Deep learning &     │ ◄─ Gray description
│ practice            │
└─────────────────────┘
Hover: Lifts up slightly ⬆️
```

### Assessment Card (Red)
```
┌─────────────────────┐
│ DAY 6               │ ◄─ Red left border
│ Assessment          │ ◄─ Large bold subject
│ Test your           │ ◄─ Gray description
│ understanding       │
└─────────────────────┘
```

### Revision Card (Orange)
```
┌─────────────────────┐
│ DAY 12-16           │ ◄─ Orange left border
│ Operating Systems   │ ◄─ Large bold subject
│ Deep learning &     │ ◄─ Gray description
│ practice            │
└─────────────────────┘
```

---

## 📱 Responsive Behavior

### Desktop (1024px+)
```
┌────────────┬──────────────────────────────────────┐
│  Sidebar   │  Full Header with Progress           │
│  (250px)   ├──────────────────────────────────────┤
│            │  3-Column Grid Layout                │
│ Navigation │  Cards flow naturally                │
│ Buttons    │  Side-by-side components            │
│            │  Full width inputs/forms            │
└────────────┴──────────────────────────────────────┘
```

### Tablet (768px)
```
┌──────────────────────────────────────┐
│ [Nav] Header [Progress]              │
├──────────────────────────────────────┤
│  2-Column Grid Layout                │
│  Cards stack 2 per row               │
│  Components adapted                  │
│  Inputs responsive                   │
└──────────────────────────────────────┘
```

### Mobile (< 768px)
```
┌─────────────────────────────┐
│[Nav]  [Nav]  [Nav]  [Nav]  │
├─────────────────────────────┤
│ Header [Progress%]          │
├─────────────────────────────┤
│  Single Column Layout       │
│  Full Width Cards           │
│  Stacked Components         │
│  Touch-Friendly Buttons     │
└─────────────────────────────┘
```

---

## 🎭 Interactive States

### Button States
```
Normal:    [   Button   ]  Gray border, light background
Hover:     [  Button ↑  ]  Lifts up, shadow appears
Active:    [▓ Active ▓]  Blue background, white text
Disabled:  [Button ✗]  Grayed out, no cursor
```

### Form States
```
Empty:     [_________________]  Gray border
Focus:     [████████ cursor |] Blue border, glow
Filled:    [Filled text ✓]    Green border optional
Error:     [Wrong input ✗]    Red border
```

### Chat Messages
```
Bot:       ┌─────────────────┐
           │  Bot message    │
           │  Left side      │
           │  Light blue     │
           └─────────────────┘

User:                           ┌──────────────┐
                                │ User message │
                                │ Right side   │
                                │ Dark blue    │
                                └──────────────┘
```

---

## 🔄 Animation Effects

### Slide In (Messages)
```
Before:  │ message        (opacity: 0, translateY: 10px)
         ↓
After:   message          (opacity: 1, translateY: 0)
Duration: 0.3s ease
```

### Lift On Hover (Cards)
```
Before:  [Card]
         ↓ Hover
After:   [Card ⬆️]
Duration: 0.3s ease
Transform: translateY(-5px)
```

### Slide Right (Nav)
```
Before:  |Button|
         ↓ Hover
After:   |  Button →|
Duration: 0.3s ease
Transform: translateX(5px)
```

---

## 📊 Sample Data Flow

### Form Input → Study Plan
```
Input:
├─ Name: Rahul Kumar
├─ Exam: GATE CSE
├─ Days: 30
├─ Hours: 4
├─ Strong: Data Structures, Algorithms
└─ Weak: Networking, OS

    ↓ Algorithm Processing

Output (Study Plan):
├─ Day 1-5: Networking (weak) - 60% of time
├─ Day 6: Assessment
├─ Day 7-10: OS (weak)
├─ Day 11: Assessment
├─ Day 12-16: Data Structures (strong) - 30% of time
├─ Day 17-25: Algorithms (strong)
└─ Day 26-30: Final Revision - 10% of time
```

---

## 🎯 User Journey

```
START
  ↓
[Profile Page] ← Fill form
  ↓
[Generate Study Plan]
  ↓
[Study Plan Dashboard] ← View schedule
  ↓
[AI Tutor] ← Learn concepts
  ↓
[Assessment] ← Take quiz
  ↓
[Performance Analysis]
  ↓
  ├─ Score > 50% → ✅ Great! Continue
  │   ↓
  │   [Back to Study Plan] or [Ask Tutor]
  │
  └─ Score < 50% → ⚠️ Plan Updated
      ↓
      [Updated Study Plan] with more revision days
      ↓
      [Back to Study Plan / AI Tutor / Assessment]
```

---

## 💾 State Management

```
Global State Variables:

studentProfile
├─ name
├─ exam
├─ daysRemaining
├─ dailyHours
├─ strongSubjects: []
└─ weakSubjects: []

quizState
├─ questions: []
├─ answers: {}
└─ submitted: boolean

performanceData
├─ score
├─ correct
├─ total
└─ weaknesses: []
```

---

## 🎓 Complete Feature Map

```
┌─ Adaptive Exam Prep Agent
│
├─ 👤 Profile Page
│  ├─ Form inputs (6 fields)
│  ├─ Form validation
│  └─ Info cards
│
├─ 📊 Dashboard
│  ├─ Timeline layout
│  ├─ Color-coded cards
│  ├─ Progress tracking
│  └─ Study info display
│
├─ 🤖 AI Tutor
│  ├─ Chat interface
│  ├─ Message bubbles
│  ├─ Quick topics (6)
│  └─ Knowledge base
│
├─ ❓ Assessment
│  ├─ Quiz generator
│  ├─ Question bank (8)
│  ├─ Multiple choice
│  └─ Answer tracking
│
├─ 📈 Performance
│  ├─ Score display
│  ├─ Accuracy metrics
│  ├─ Weakness detection
│  └─ Adaptive notification
│
├─ 🎨 UI/UX
│  ├─ Sidebar navigation
│  ├─ Responsive design
│  ├─ Progress bar
│  ├─ Color scheme
│  └─ Smooth animations
│
└─ 📱 Cross-Device
   ├─ Desktop support
   ├─ Tablet support
   └─ Mobile support
```

---

*This visual guide helps understand the complete application structure and design.*
*For interactive experience, open index.html in your browser!*
