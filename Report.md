# Doddy — Project Report

**Course project**
**Team:** Ömer Bağ (210254022), Yusuf Serhat Durmuş (220254058), Yunus Emre Dinç (210254095)
**Repository:** https://github.com/yusufserhatdurmus-collab/doddy-modernproject

---

## 1. Introduction

Most people who install a to-do application stop using it within a few weeks.
The application works, but nothing about finishing a task feels rewarding, so
the habit does not survive a busy week. We saw this in ourselves: all three of
us had used task managers before and abandoned them.

Doddy is a web-based task manager that treats finishing work as progress in a
game. Completing a task awards experience points, experience raises your level,
and your level makes a digital companion grow into a stronger form. A focus
timer gives extra points for uninterrupted work.

```
Task  →  XP  →  Level up  →  Pet grows
```

**Target users:** students and young adults who postpone their work and need an
external reason to keep a routine.

**Goal:** keep the core as easy as an ordinary to-do list, and add just enough
game structure to make returning to the app worthwhile — without the complexity
that makes full role-playing task managers hard to start using.

---

## 2. Related Work

We examined four existing applications before fixing our scope.

| Application | Strengths | Weaknesses |
| --- | --- | --- |
| Todoist | Clean interface, available on every platform, fast to learn | No reward mechanic; finishing a task feels neutral |
| Habitica | Full role-playing system with classes, quests and parties; large community | Heavy onboarding; new users face many systems at once |
| Forest | Attractive and simple focus timer; strong single idea | Only a timer — not a task manager |
| Microsoft To Do | Free, integrated, easy | No motivation layer of any kind |

**What we take from them.** Todoist shows that the core list must stay simple.
Habitica shows that progression and social groups genuinely motivate people.
Forest shows that a focus timer is a natural companion to a task list.

**Where we differ.** Habitica asks the user to learn a game before managing
tasks. Doddy inverts this: the application opens as a normal task list, and the
game layer (experience, levels, companion) runs in the background without
requiring any configuration. The user never has to understand a rule system to
benefit from it.

---

## 3. Requirements and Scope

### 3.1 Functional requirements (core)

| ID | Requirement |
| --- | --- |
| F1 | A user can register, verify their e-mail address and log in |
| F2 | A user can create, edit, complete and delete tasks |
| F3 | Tasks carry a priority (ordinary, important, epic) and an optional due date |
| F4 | Tasks can be grouped into user-defined categories |
| F5 | A task can contain subtasks with visible completion progress |
| F6 | Completing a task awards experience points and trophies according to priority |
| F7 | Accumulated experience raises the user's level |
| F8 | The user chooses a companion, which changes appearance at each level |
| F9 | A focus timer awards experience when a session completes |
| F10 | All data is stored remotely and reflected on screen in real time |

### 3.2 Non-functional requirements

| ID | Requirement |
| --- | --- |
| N1 | The interface works on both desktop and mobile screen widths |
| N2 | A user can read and modify only their own data |
| N3 | Changes appear without a manual page refresh |
| N4 | Configuration secrets are never stored in the repository |

### 3.3 Extended scope (if time allows)

- Guilds and a friend system with a shared leaderboard
- Streaks and achievements
- Reminders
- Richer animation and reward feedback

### 3.4 Out of scope

- Native mobile applications (the browser version is responsive instead)
- Team or shared task lists — Doddy tracks one person's work
- Calendar integration with external providers

---

## 4. Design

### 4.1 Overall structure

The application is a single-page React client. There is no server of our own at
this stage: the browser communicates directly with Firebase for both
authentication and data storage.

```mermaid
graph TD
    A[Browser - React UI] --> B[Custom hooks<br/>useAuth, useTodos, useTimer]
    B --> C[Firebase Authentication]
    B --> D[Cloud Firestore]
    D -. real-time updates .-> B
    C -. session state .-> B
```

### 4.2 Separation of responsibilities

All business logic lives in custom hooks, and components only display what the
hooks give them. This keeps game rules in one place and makes the interface
files short enough to read in one pass.

| Hook | Responsibility |
| --- | --- |
| `useAuth` | Login state, loading the user profile, subscribing to the task list |
| `useTodos` | Creating, editing, completing and deleting tasks; experience calculation |
| `useTimer` | Focus timer countdown and its reward |

Components are grouped by role: `screens/` for full-screen states (loading,
e-mail verification, companion selection), `modals/` for dialogs, and the
remaining components for the three panels of the main view.

### 4.3 Data model

Two Firestore collections:

**`users/{uid}`** — one document per account

| Field | Purpose |
| --- | --- |
| `xp`, `level`, `trophies` | Progression state |
| `companionType`, `customPetName` | The chosen companion and its name |
| `listCategories` | User-defined task categories |
| `hasStarted` | Whether the initial setup has been completed |
| `friendCode`, `friendsList` | Reserved for the social feature |

**`todos/{id}`** — one document per task

| Field | Purpose |
| --- | --- |
| `userId` | Owner; every query filters on this field |
| `text`, `completed` | Task content and state |
| `priority`, `color` | Difficulty and its visual coding |
| `category`, `dueDate`, `createdAt` | Grouping and ordering |
| `subtasks` | Array of subtask objects |

Tasks are stored in a single top-level collection rather than nested under each
user, because Firestore queries a top-level collection more efficiently and the
security rules can enforce ownership on one field.

### 4.4 Progression rules

| Priority | Experience | Trophies |
| --- | --- | --- |
| Ordinary | 10 | 2 |
| Important | 15 | 3 |
| Epic | 25 | 5 |

A level requires 250 experience points. A completed focus session awards 25
experience and 5 trophies. Unchecking a completed task reverses the award, so
the totals cannot be inflated by toggling a task repeatedly.

The values were chosen so that roughly ten ordinary tasks, or a smaller number
of demanding ones, produce a level. This keeps early progress visible without
making later levels trivial.

### 4.5 Data flow

Writing and displaying are deliberately separated. When a task is added, the
application writes to Firestore and does nothing to the on-screen list. A
real-time listener registered at login receives the change and updates the
state, which re-renders the list. The same path is used whether the change came
from this browser or another device, so there is only one way for data to reach
the screen.

### 4.6 Security

Firestore security rules are the only access control, since the client is
public by nature. Every user document is writable only by its owner, and every
task is readable and writable only by the account named in its `userId` field.
The full rule set is version-controlled in `firestore.rules` at the repository
root and published through the Firebase Console under **Firestore Database → Rules**.
Firebase configuration values are supplied to the build through environment
variables and are listed in `.env.example` without values.

---

## 5. Team Contributions

*To be completed for the final report (due 12 January 2027).*

## 6. Testing

*To be completed for the final report (due 12 January 2027).*

## 7. AI Usage

*To be completed for the final report (due 12 January 2027).*

## 8. Conclusion

*To be completed for the final report (due 12 January 2027).*
