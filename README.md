# AI Interview Coach 🎙️

> A real-time mock interview platform that analyzes speech, eye contact, posture, and answer quality — built to help candidates practice smarter, not just more.

---

## What It Does

AI Interview Coach simulates full mock interviews across **5 interview types**:

| Type | Focus |
|------|-------|
| HR | Behavioral & situational questions |
| Technical | Concept-based engineering questions |
| DSA | Data structures & algorithm walkthroughs |
| OOP | Object-oriented design principles |
| DBMS | Database concepts, queries, normalization |

The platform captures your webcam + mic and evaluates you in real time on:
- **Answer quality** — scored via LLM before generating the next question
- **Eye contact** — tracked via MediaPipe face mesh
- **Posture** — detected through pose landmarks
- **Speech clarity** — transcribed and analyzed via Speech-to-Text API

---

## How It's Different

Most mock interview tools use a fixed question bank. AI Interview Coach doesn't.

The adaptive engine **scores your answer first**, then decides what to ask next — branching into follow-up questions if your answer was weak, or advancing if you answered well. This mirrors how real technical interviews actually work.

---

## Roadmap

### ✅ Phase 1 — MVP (Complete)
- [x] Interview type selection UI
- [x] Webcam + mic integration
- [x] Real-time speech transcription
- [x] Basic LLM-powered Q&A loop
- [x] Session end summary screen

### 🔄 Phase 2 — Adaptive Engine (In Progress)
- [ ] Per-answer scoring before next question generation
- [ ] Dynamic follow-up branching logic
- [ ] Difficulty adjustment mid-session
- [ ] Eye contact + posture feedback overlay

### 📋 Phase 3 — Cross-Session Tracking (Planned)
- [ ] User auth + session history
- [ ] Performance trends dashboard
- [ ] Weak area detection across sessions
- [ ] Exportable interview report (PDF)

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React |
| Backend | Node.js |
| AI/ML | LLM APIs, MediaPipe, Speech-to-Text API |
| Language | Python, JavaScript |

---

## Project Structure

```
ai-interview-coach/
├── client/               # React frontend
│   ├── components/       # Interview UI, camera feed, feedback panel
│   └── pages/            # Home, interview session, results
├── server/               # Node.js backend
│   ├── routes/           # API endpoints
│   └── services/         # LLM integration, scoring logic
├── ml/                   # Python scripts
│   ├── posture.py        # MediaPipe pose detection
│   ├── eye_contact.py    # Face mesh eye tracking
│   └── scorer.py         # Answer evaluation logic
└── README.md
```

---

## Status

**Active development — Phase 2 in progress.**  
Architecture and system design docs are being versioned here as the build progresses.

---

## Author

**Prathibha Bugga**  
B.Tech CSE (Cybersecurity) · KARE · Graduating May 2028  
[LinkedIn](https://www.linkedin.com/in/prathibha-bugga-46349a36a/) · [GitHub](https://github.com/Prathibha-ui)
