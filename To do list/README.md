# Simple To-Do List

A small front-end to-do list app built with plain HTML, CSS and JavaScript.

Features
- Add tasks
- Mark tasks completed/incomplete
- Edit task text
- Delete tasks
- Tasks persist using localStorage

How to run
1. Open `index.html` in your browser (no Node.js required). For best results, open via a local file or a static server.

Optional: Run a simple local server (Python 3) to avoid any browser file restrictions:

```bash
# from the project folder
python3 -m http.server 8000
# then open http://localhost:8000 in your browser
```

Notes
- The app uses `localStorage` so tasks are stored per browser and device.
- To reset tasks, clear the site storage for the page in your browser devtools.

Possible enhancements
- Add due dates, priority levels, categories
- Add filters (all/active/completed)
- Add drag-and-drop ordering
- Due dates and categories (optional fields shown when adding a task)
- Filters: All / Active / Completed

Usage notes
- To add a due date: pick a date from the date input before clicking Add.
- To add a category: choose one from the dropdown (optional).
- Use the filter buttons above the list to show All, Active, or Completed tasks.

Theme and interactions
- Use the theme button at the top-right to toggle light/dark mode; your preference is saved.
- UI includes hover/active states and small entry animations for better interactivity.
- Fully responsive design with optimized layouts for desktop, tablet, and mobile devices.
- Touch-friendly buttons and inputs on mobile with appropriate sizing.

