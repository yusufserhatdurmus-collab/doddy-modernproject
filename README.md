# Doddy

**A to-do app that feels like a game.**
Finish tasks. Earn XP. Level up. Grow your pet.

Doddy turns a plain task list into a small role-playing game. Every task you
complete rewards experience points, every level raises your digital companion,
and progress you can see keeps you coming back.

![Doddy main screen](docs/screenshot.png)

*The task list in the centre, your companion and progress on the right, categories and filters on the left.*

---

## The Problem

Ordinary to-do apps are boring, so people stop using them after a few days.
Doddy is built for students and young people who put their work off and need a
reason to keep going.

**Our idea:** every finished task gives XP. You level up and grow a digital pet.

```
Task  →  XP  →  Level up  →  Pet grows
```

**Why it matters to us:** we are students as well. We want finishing our own
tasks to feel rewarding.

---

## Team

| Member | Student ID | Responsibility |
| --- | --- | --- |
| Ömer Bağ | 210254022 | Game logic (XP, levels, pet) |
| Yusuf Serhat Durmuş | 220254058 | Design and user interface |
| Yunus Emre Dinç | 210254095 | Back-end, database, testing |

### How we work together

- **Communication:** WhatsApp group
- **Meetings:** one meeting every week
- **Progress tracking:** GitHub
- **Review rule:** we check each other's work before it is merged

---

## Similar Projects

We looked at what already exists before deciding what to build.

| App | What it does well | Where it falls short |
| --- | --- | --- |
| Todoist | Clean and simple, works everywhere | Not game-like at all |
| Habitica | A real RPG experience, large community | Too complex for new users |
| Forest | Fun and simple focus timer | Not a full task manager |
| Microsoft To Do | Free and easy to use | No rewards, no sense of fun |

### Our contribution

- **Simple and fun** — as easy as Todoist, as playful as Habitica, without the complexity
- **A digital pet** that grows as you complete your work
- **Social motivation** through guilds and friends
- **Works on every device** — runs in the browser on phones and computers
- **A fair XP system** so progress feels balanced rather than grindy

---

## Features

### Implemented

- Sign up, log in and email verification
- Add, edit, complete and delete tasks
- Task categories, priority levels and due dates
- Subtasks with progress tracking
- XP, levels and trophies
- Choose a companion and watch it evolve as you level up
- Focus timer that rewards XP when a session finishes
- Data saved online and synchronised in real time
- Responsive layout for phones and computers

### Planned

- Guilds and friends (temporarily removed while mutual confirmation is added)
- Streaks and achievements
- Reminders
- Richer animations and reward effects

---

## Tech Stack

### Currently used

| Area | Technology |
| --- | --- |
| Front-end | React, JavaScript, HTML, CSS |
| Build tool | Vite |
| Animation | Lottie |
| Authentication | Firebase Authentication |
| Database | Cloud Firestore |
| Tooling | Git, GitHub, ESLint |

### Planned

- **Python (FastAPI)** back-end exposing a REST API for XP, levels and guilds
- **Pytest** for automated back-end tests

Today the browser talks to Firebase directly. The planned API layer will move
game rules off the client so they cannot be tampered with.

---

## Getting Started

### Requirements

- Node.js 18 or newer
- A Firebase project with Authentication and Cloud Firestore enabled

### Installation

```bash
git clone https://github.com/yusufserhatdurmus-collab/doddy-modernproject.git
cd doddy-modernproject
npm install
```

### Configuration

Copy the example environment file and fill in your own Firebase credentials:

```bash
cp .env.example .env
```

```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

You will find these values in the Firebase console under
**Project settings → General → Your apps**. The `.env` file is ignored by Git
and must never be committed.

### Running

```bash
npm run dev      # start the development server
npm run build    # create a production build
npm run lint     # check code style
```

The development server runs at `http://localhost:5173`.

---

## Project Structure

```
src/
├── components/        UI components
│   ├── modals/        Dialog windows
│   └── screens/       Full-screen states (loading, verification, setup)
├── hooks/             Business logic
│   ├── useAuth.js     Authentication and data loading
│   ├── useTodos.js    Task operations and XP rules
│   └── useTimer.js    Focus timer
├── utils/             Helper functions and companion data
└── firebase.js        Firebase initialisation
```

Logic is deliberately kept in custom hooks rather than in components, so the
interface stays readable and the game rules live in one place.

---

## Roadmap

| Week | Plan |
| --- | --- |
| 1 | Final plan, design sketches, project setup |
| 2 | Sign up, log in, basic task list |
| 3 | XP, levels and companion selection |
| 4 | Responsive design for mobile devices |
| 5 | Extra features: guilds, friends, streaks |
| 6 | Testing, bug fixing, final presentation |

---

## Security

Access to the database is controlled by the Firestore security rules defined in
[`firestore.rules`](firestore.rules) at the root of the repository: signed-in
users can read user profiles (for friend-code lookup) and write only their own
profile document, while tasks can be read, created, updated, and deleted only
by the user matching the task's `userId` field. These rules are published to
the live database from the Firebase Console under **Firestore Database → Rules**.

Firebase configuration values are supplied through environment variables and
are never committed to this repository.

---

## Use of AI Tools

We used AI assistants as advisors during development, mainly for debugging
Firestore queries, working through asynchronous data loading, and drafting CSS
for mobile layouts. All architectural decisions, the XP and levelling rules, the
visual design and the social feature concepts were decided and implemented by
the team. Generated code was reviewed, rewritten and adapted rather than used
as it was produced.

---

## Course Project

Developed as a term project. Doddy is a learning exercise first — we chose the
stack to practise React, state management and cloud databases while building
something we would actually use.
