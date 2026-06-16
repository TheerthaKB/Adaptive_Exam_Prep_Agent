# 📚 Adaptive Exam Prep Agent

A modern, responsive web application designed to help students prepare for competitive exams with adaptive study planning based on assessment performance.

## 🎯 Features

### 1. **Student Profile Page**
- Enter your name, target exam, and study timeline
- Specify daily study hours
- List your strong and weak subjects
- Auto-generates a personalized study plan

### 2. **Study Plan Dashboard**
- Day-wise study schedule with visual timeline cards
- Color-coded cards for different activity types:
  - 🔵 **Study**: Deep learning and practice (blue)
  - 🔴 **Assessment**: Test your understanding (red)
  - 🟠 **Revision**: Quick reviews and practice (orange)
- Real-time progress tracking
- Responsive grid layout

### 3. **AI Tutor Section**
- Interactive chat interface for asking questions
- Pre-loaded quick-topic buttons for instant learning
- Intelligent responses on topics like:
  - TCP/IP Model
  - Deadlock in OS
  - Routing Protocols
  - Data Structures & Algorithms
  - OOP Concepts
- Smooth animations and conversation history

### 4. **Assessment Section**
- Generate random 5-question quizzes from a bank of 8 questions
- Multiple-choice format with clean UI
- Real-time answer tracking
- Submit and get instant results

### 5. **Performance Analysis**
- Display quiz scores and accuracy metrics
- Identify weak topics
- **Adaptive Planning**: Automatically update study plan when score < 50%
- Show specific changes made to the study schedule
- Visual notification card with recommended changes

### 6. **Modern UI Features**
- 📱 **Responsive Design**: Works on desktop, tablet, and mobile
- 🎨 **Blue & White Theme**: Professional educational aesthetic
- 🎭 **Smooth Animations**: Transitions and interactions
- 📊 **Progress Bar**: Real-time syllabus completion tracking
- 🧭 **Sidebar Navigation**: Easy page switching
- 💳 **Card-based Layout**: Modern shadow effects and rounded corners

## 🚀 Getting Started

### Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- No additional installations required

### Running the Application

1. **Using File Explorer:**
   - Navigate to the `EXAM_PREPP` folder
   - Double-click `index.html` to open in your default browser

2. **Using Command Line:**
   ```powershell
   cd c:\Users\Theertha\OneDrive\Desktop\EXAM_PREPP
   # Windows
   start index.html
   
   # Or use a simple server
   python -m http.server 8000
   # Then visit http://localhost:8000
   ```

3. **Using VS Code:**
   - Open the folder in VS Code
   - Install "Live Server" extension
   - Right-click `index.html` → "Open with Live Server"

## 📖 How to Use

### Step 1: Create Your Profile
1. Fill in your name, target exam, and study timeline
2. Enter your daily study hours
3. Add your strong and weak subjects (comma-separated)
4. Click "Generate Study Plan"

### Step 2: Review Your Study Plan
- View your personalized day-wise schedule
- See different activity types color-coded
- Note key revision dates and assessments

### Step 3: Use the AI Tutor
- Click on "AI Tutor" in the sidebar
- Ask questions about any topic
- Click quick-topic buttons for instant explanations
- Get instant AI-generated responses

### Step 4: Take Assessments
- Click "Assessment" to start a quiz
- Answer all 5 questions
- Submit your answers to see results

### Step 5: Analyze Performance
- View your quiz score and accuracy
- Check detected weak topics
- If score < 50%, your plan automatically updates
- See recommended changes and revision days

### Step 6: Adapt & Improve
- Study the weak topics identified
- Retake quizzes to track improvement
- Follow the adaptive study schedule

## 📁 File Structure

```
EXAM_PREPP/
├── index.html          # Main HTML structure
├── styles.css          # All styling (14KB)
├── script.js           # JavaScript functionality (17KB)
└── README.md           # This file
```

## 💻 Technology Stack

- **HTML5**: Semantic structure
- **CSS3**: Modern styling with gradients, flexbox, grid
- **Vanilla JavaScript**: No dependencies, pure front-end

## 🎨 Color Scheme

- **Primary Blue**: `#1e40af` - Main brand color
- **Light Blue**: `#f0f4ff` - Background highlights
- **Success Green**: `#10b981` - Positive feedback
- **Warning Orange**: `#f59e0b` - Notifications
- **Error Red**: `#ef4444` - Warnings
- **Light Gray**: `#f5f7fa` - Page background

## ⚡ Key Features Explained

### Adaptive Planning
When your assessment score is below 50%:
- ✓ Extra revision days are automatically added
- ✓ Daily study hours are adjusted upward
- ✓ Additional practice questions are scheduled
- ✓ Re-test date is set for 2 days later

### Quiz Generation
- Random 5 questions from an 8-question bank
- Questions cover: Networking, OS, Data Structures, Algorithms
- Different questions each time you generate

### Study Plan Algorithm
- Weak subjects get 60% of study time
- Assessments scheduled after each topic
- Strong subjects get 30% for revision
- Remaining time for final comprehensive revision

## 📊 Sample Data

### Default Exam Options
- GATE CSE
- JEE Main
- NEET
- CAT

### Sample Topics in AI Tutor
- TCP/IP Model
- Deadlock in OS
- Routing Protocols
- Data Structures
- Algorithms
- OOP Concepts

### Quiz Question Topics
- Networking (OSI, TCP/IP)
- Routing Protocols
- Operating Systems
- Data Structures
- Algorithms
- Web Technologies

## 🔧 Customization

### Adding More Quiz Questions
Edit `script.js` and add to the `quizBank` array:

```javascript
{
    id: 9,
    question: "Your question here?",
    options: ["Option 1", "Option 2", "Option 3", "Option 4"],
    correct: 0,  // Index of correct answer
    topic: "Your Topic"
}
```

### Adding AI Tutor Responses
Edit the `tutorResponses` object in `script.js`:

```javascript
"your topic": `Your detailed explanation here...`,
```

### Changing Color Scheme
Edit the root colors in `styles.css`:
- `.sidebar` - Primary color
- `.btn-primary` - Button colors
- All color variables are clearly marked

## 📱 Responsive Breakpoints

- **Desktop**: Full layout with sidebar
- **Tablet** (≤768px): Optimized grid and spacing
- **Mobile** (≤480px): Single column, hidden icons

## 🎯 Future Enhancements

- Backend integration for data persistence
- User authentication system
- Real progress tracking
- Actual AI API integration
- Video tutorials for topics
- Community discussion forums
- Performance analytics and reports
- Study streak tracking

## 🐛 Troubleshooting

### Page not loading?
- Ensure all three files (index.html, styles.css, script.js) are in the same folder
- Check browser console for errors (F12 → Console tab)

### Chat not working?
- Make sure JavaScript is enabled in your browser
- Refresh the page

### Quiz not showing results?
- Answer all questions before submitting
- Use the "Submit Quiz" button, not just clicking answers

## 📝 Notes

- All data is stored in browser memory (no database)
- Data resets on page refresh
- Works completely offline - no internet required for demo
- Fully responsive - test on mobile devices!

## 👨‍💻 Author
Created as a demonstration of modern web development practices.

## 📄 License
Open source - feel free to modify and use for educational purposes.

---

**Happy studying! 📚✨**
