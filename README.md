# Build Log — Production-Grade AI Automation Tracker

A clean, modern, interactive web-based tracker for production-grade AI automation engineering. This tracker helps engineers systematically learn, plan, and progress through 10 key phases (Phases 00–09) plus a Capstone project.

## Features

- **Interactive Progress Tracking**: Checkboxes are dynamically rendered and saved.
- **Dynamic Visual Feedback (Temper Strip)**: As you complete items in each phase, the color temperature signature bar (the "temper strip") updates visually from pale to tempered (saturated with glow effect).
- **Smooth Navigation**: Clicking on any block in the temper strip smoothly scrolls to the corresponding section of the page.
- **Expand/Collapse Sections**: Easily collapse or expand each phase card by clicking on its header.
- **Resource Curations**: Includes rich educational links (Read, Watch, Course, Practice, Docs, Template) for reference.
- **Local Persistence**: State is stored locally and persists automatically.

## File Structure

The project has been separated into clean, modular files:

```text
├── index.html   # HTML5 structure with Google Fonts and links to external resources
├── style.css    # Clean, responsive CSS styling with variables, gradients, and custom scroll behavior
├── script.js    # Logic for loading/saving progress state, rendering pages dynamically, and strip updates
└── README.md    # Documentation and usage guide
```

## Setup & Running

Simply open the `index.html` file in any modern web browser. It is a completely static frontend application. No backend server is required.

To run it via local server (optional):
```bash
# Using Python (built-in)
python -m http.server 8000

# Using Node (npm)
npx serve .
```

Then visit `http://localhost:8000` (or the port specified by your server).
