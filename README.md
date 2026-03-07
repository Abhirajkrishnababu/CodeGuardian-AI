# CodeGuardian-AI

CodeGuardian AI is an intelligent VS Code extension that detects common coding bugs, explains them using AI, and suggests quick fixes to improve code quality and developer productivity.

## Project Overview

Modern debugging tools often highlight syntax errors but fail to explain the underlying issue. CodeGuardian AI enhances the debugging process by providing:

- Real-time bug detection
- AI-powered bug explanation
- Quick fix suggestions
- Integrated debugging assistance inside VS Code

## Features

### 1. Real-Time Bug Detection
The extension analyzes code as developers type and highlights potential issues immediately.

Example:


if(a == b)


Warning:

Possible bug: use === instead of ==


---

### 2. Diagnostic Highlighting
Detected issues are underlined directly in the editor using the VS Code Diagnostic API.


if(a == b)
↑
warning: use === instead of ==


---

### 3. Quick Fix Suggestions
Developers can automatically fix detected issues.

Example:


Quick Fix → Replace == with ===


---

### 4. AI Bug Explanation
CodeGuardian integrates AI to explain why a bug occurs and how to fix it.

Example AI explanation:


The == operator performs type coercion.
Using === ensures strict equality comparison.


---

## Project Structure


CodeGuardian-AI
│
├── src
│ ├── extension.ts # Core extension logic
│ └── ai
│ └── aiService.ts # AI integration module
│
├── package.json
├── README.md
└── CHANGELOG.md


---

## Team Members

| Member | Role |
|------|------|
| Abhiraj | Extension Core Development |
| Lavanya | AI Integration (Groq API) |
| Sanapathi | Debug UI & Panels |

---

## Technologies Used

- Visual Studio Code Extension API
- TypeScript
- Node.js
- Groq AI API
- Git & GitHub

---

## Future Improvements

- Multi-language bug detection
- AI-generated test cases
- Performance optimization suggestions
- Security vulnerability detection

---

## Installation (Development Mode)

1. Clone the repository
2. Install dependencies


npm install


3. Compile the extension


npm run compile


4. Run the extension

Press `F5` in VS Code to launch the Extension Development Host.

---

## Repository

GitHub Repository:

https://github.com/Abhirajkrishnababu/CodeGuardian-AI

---

## License

This project is developed for educational and research purposes.

AI integration module by Lavanya.