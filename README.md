# 📚🎬 Virtual Shelf

A personal collection manager to track your **books** and **movies/series** —
whether you've read them, own them (on the shelf), watched them, or want to explore them in the future.

## Overview
Virtual Shelf is a full-stack web application designed with a mobile-first philosophy. 

The project is structured as two independent services — a backend API and a frontend client — that run separately. 

This separation exists
intentionally: the architecture is planned to support a native mobile app in the future, consuming the same REST API.

---

## Features
---


## Project Structure
virtual-shelf/
├── backend/      # REST API
│   └── ...
├── frontend/     # Web client (React)
│   └── ...
└── README.md

> **Backend and Frontend run independently.**
> Each has its own `package.json`, dependencies, and start command.
> See each folder's README or the instructions below.


### Prerequisites
- Node.js ≥ 18
- npm or yarn
- A running database instance (MongoDB — see backend config)

---

## Tech Stack
| Layer      | Technology              |
|------------|-------------------------|
| Backend    | Node.js · Express · JWT |
| Database   | MongoDB                 |
| Frontend   | React · Vite            |


---

## Roadmap
- [ ] User authentication (login / register)
- [ ] Add and view the BOOKS and MOVIES/SERIES in personal profile
- [ ] Add a new book or movie/series to public list

---

## License
MIT © Bianca Lorencato
