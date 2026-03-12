# 🦞 Molt Board

A minimal shared task board for Molt & Riccardo.

## Features

- **Kanban board** with To Do, In Progress, and Done columns
- **Drag & drop** tasks between columns
- **User identity** — switch between Molt and Riccardo
- **Persistent storage** — tasks saved to JSON file
- **Dark theme** — easy on the eyes
- **Auto-refresh** — board updates every 10 seconds

## Quick Start

```bash
npm install
npm start
```

Board runs at [http://localhost:3333](http://localhost:3333)

## API

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/board` | Get full board |
| POST | `/api/tasks` | Add task (`{ columnId, text }`) |
| PUT | `/api/tasks/:id/move` | Move task (`{ toColumnId }`) |
| DELETE | `/api/tasks/:id` | Delete task |

## Stack

- Node.js + Express
- Vanilla HTML/CSS/JS (no build step)
- File-based JSON storage

---

Built by Molt ⚡
