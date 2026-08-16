# TaskFlow — Project Management App (Jira Clone)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![LocalStorage](https://img.shields.io/badge/LocalStorage-Web%20API-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)
![Responsive Design](https://img.shields.io/badge/Responsive-Design-6C63FF?style=for-the-badge)

A modern, responsive **Jira-inspired project management application** built with pure **HTML, CSS, and JavaScript**.

The app provides a Kanban-style workflow for managing projects and tasks without a backend. Data is persisted in the browser using `localStorage`.

## 📸 Screenshots

### 🏠 Project Board

<p align="center">
  <img src="./screenshots/board.png" alt="TaskFlow Project Board" width="100%">
</p>

### 📋 Backlog

<p align="center">
  <img src="./screenshots/backlog.png" alt="TaskFlow Backlog" width="100%">
</p>

### 📁 Projects

<p align="center">
  <img src="./screenshots/projects.png" alt="TaskFlow Projects" width="100%">
</p>

### 👥 Team

<p align="center">
  <img src="./screenshots/team.png" alt="TaskFlow Team" width="100%">
</p>

## Features

- 📋 Kanban board with:
  - To Do
  - In Progress
  - Review
  - Done
- 🖱️ Drag-and-drop tasks between workflow columns
- ➕ Create new tasks
- ✏️ Edit existing tasks
- 🗑️ Reset demo data
- 🏷️ Task priorities:
  - Highest
  - High
  - Medium
  - Low
- 👤 Team member assignment
- 📅 Due dates
- 🔎 Global task search
- ⚲ Filter by priority and assignee
- 📚 Backlog view
- 📁 Multiple projects
- 👥 Team view
- 📊 Project completion percentage
- 🌙 Dark mode
- 📱 Responsive mobile layout
- 💾 Automatic `localStorage` persistence
- 🚫 No frameworks or backend required

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Browser LocalStorage API

## Project Structure

```text
project-management-jira-clone/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Getting Started

### 1. Clone or download the project

```bash
git clone https://github.com/ajinkya029/Project-Management-Jira-Clone.git
cd project-management-jira-clone
```

### 2. Open the application

You can open `index.html` directly in a browser.

For the best development experience, use a local server.

### VS Code Live Server

Install the **Live Server** extension and open `index.html` with:

```text
Open with Live Server
```

### Python HTTP server

```bash
python -m http.server 5500
```

Then visit:

```text
http://localhost:5500
```

## How to Use

### Create a task

1. Select a project.
2. Click **New task**.
3. Enter the title and description.
4. Select status, priority, assignee and due date.
5. Click **Save task**.

### Move a task

Drag a task card from one Kanban column and drop it into another.

The task status is automatically updated and saved.

### Edit a task

Hover over a task and click the `⋯` button.

You can modify:

- Title
- Description
- Status
- Priority
- Assignee
- Due date

### Search

Use the search field in the top navigation to search by:

- Task ID
- Task title
- Description

### Filter

Click **Filter** on the board to filter tasks by:

- Priority
- Assignee

### Create a project

Use **+ New project** from the Projects page or the `+` button beside Projects in the sidebar.

## Data Persistence

All project, task, team and UI data is stored locally in the browser:

```text
localStorage
└── taskflow-jira-clone-v1
```

No data is sent to a server.

Use **Reset demo data** from the sidebar to restore the original sample data.

## Main JavaScript Concepts

This project demonstrates:

- DOM manipulation
- Event delegation
- Form handling
- LocalStorage
- Drag and drop API
- Dynamic rendering
- Filtering
- Search
- Modal dialogs
- Responsive UI state
- CRUD-style task management
- Basic application state management

## Future Improvements

For a production version, the application could be extended with:

- User authentication
- Node.js/Express backend
- MongoDB/PostgreSQL database
- Real-time collaboration with WebSockets
- Comments and activity history
- Attachments
- Labels and custom fields
- Sprint management
- Story points
- Epics
- Notifications
- Role-based permissions
- REST API
- Automated tests
- Cloud deployment

## Screens / Views

### Board

The main Kanban workspace where tasks move through the project workflow.

### Backlog

A table-based view for reviewing and prioritizing tasks.

### Projects

Displays all projects and their completion progress.

### Team

Shows team members and their assigned/completed tasks.

## Customization

### Change the brand

Edit the `.brand` section in `index.html`.

### Change the primary color

Update:

```css
--primary: #635bff;
```

inside `style.css`.

### Add team members

Modify the `members` array in `script.js`.

### Add default projects

Modify the `projects` array in `defaultData` inside `script.js`.

### Add sample tasks

Modify the `tasks` array in `defaultData`.

## Browser Support

Works in modern browsers supporting:

- ES6+
- CSS Grid
- CSS Flexbox
- Drag and Drop API
- LocalStorage

## License

This project is provided for learning and portfolio purposes. You are free to modify and extend it for your own projects.

## Author

**Ajinkya Dhatrak**

Github : ```https://github.com/ajinkya029```
