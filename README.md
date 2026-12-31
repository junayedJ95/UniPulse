<div align="center">

# UniPulse

**A smart study planner for university students**

Courses, assignments, exams and study time, all in one clean dashboard.

![Python](https://img.shields.io/badge/Python-3.10%2B-3776AB?logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-3.x-000000?logo=flask&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-Database-003B57?logo=sqlite&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

</div>

---

## Overview

UniPulse helps a student answer one question every day: **"What should I work on today?"**

Instead of only listing tasks, UniPulse keeps courses, assignments, exams and study sessions together and ranks the work by deadline and importance. It is built as a course project for the Web Programming course at United International University (UIU).

## Features

| Feature | Status |
| --- | --- |
| Responsive dashboard with sidebar, stats and cards |
| Dark and light theme (saved in the browser) |
| Today's Focus task list with live progress bar|
| Pomodoro study timer |
| Exam countdown |
| Weekly study hours chart |
| Situation-based motivational quotes |
| Flask backend with health API and centralized error handling | Done |
| Custom 404, 405 and 500 error pages and JSON API errors | Done |
| SQLite database (courses, assignments, exams, study sessions) | In progress |
| Assignments and exams REST API | Planned |
| Smart priority score for the "Today" list | Planned |
| Public holidays (Nager.Date API) | Planned |
| Dhaka weather (Open-Meteo API) | Planned |
| Quotes from an external API | Planned |

## Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | HTML5, CSS3, JavaScript |
| Backend | Python, Flask |
| Database | SQLite |
| External APIs | Nager.Date (holidays), Open-Meteo (weather), a quotes API |
| Tools | Git, GitHub, VS Code |

## Project Structure

```text
UniPulse/
├── frontend/
│   ├── index.html          # Dashboard page
│   ├── css/style.css       # Styling, responsive layout, themes
│   ├── js/app.js           # Theme toggle, timer, tasks, countdown, quotes
│   └── assets/images/
├── backend/
│   ├── run.py              # Entry point
│   ├── requirements.txt    # Python dependencies
│   └── app/
│       ├── __init__.py     # App factory, routes, error handlers
│       ├── api/            # REST API endpoints
│       ├── models/         # Database models
│       ├── services/       # External API calls
│       └── utils/          # Helpers
├── docs/
├── LICENSE
└── README.md
```

## API Reference

### `GET /api/health`

Checks that the backend is running.

```json
{
  "success": true,
  "data": {
    "app": "UniPulse",
    "status": "running",
    "version": "0.1.0"
  }
}
```

### Error format

All API errors use the same structure:

```json
{
  "success": false,
  "error": {
    "code": "NOT_FOUND",
    "message": "The page or resource was not found."
  }
}
```

## Git Workflow

- `main`: stable, release-ready code
- `develop`: integration branch
- `feature/*`: one branch per feature, merged into `develop` by Pull Request

Commits follow the Conventional Commits style (`feat:`, `fix:`, `docs:`, `chore:`).

## Team

| Name | GitHub | Role |
| --- | --- | --- |
| Junayed Hossain | [@junayedJ95](https://github.com/junayedJ95) | Project lead, backend, frontend |
| Kazi Md. Juhaer Akhtab | [@juhaer-10](https://github.com/juhaer-10) | Frontend styling |

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.