const STORAGE_KEY = "taskflow-jira-clone-v1";

const defaultData = {
  currentProjectId: "WEB",
  projects: [
    { id: "WEB", name: "Website Redesign", description: "Design and launch the next version of the company website.", color: "#635bff" },
    { id: "MOB", name: "Mobile App", description: "Build the next-generation mobile experience.", color: "#e88935" },
    { id: "OPS", name: "Operations", description: "Internal process improvements and automation.", color: "#36a269" }
  ],
  members: [
    { id: "aj", name: "Ajinkya Dhatrak", initials: "AD", role: "Product Developer" },
    { id: "sm", name: "Sarah Miller", initials: "SM", role: "UI/UX Designer" },
    { id: "rk", name: "Rahul Kumar", initials: "RK", role: "Frontend Engineer" },
    { id: "jl", name: "John Lee", initials: "JL", role: "Backend Engineer" }
  ],
  tasks: [
    { id: "WEB-1", projectId: "WEB", title: "Create new homepage wireframes", description: "Explore three responsive layout directions.", status: "todo", priority: "high", assignee: "sm", due: "2026-08-20" },
    { id: "WEB-2", projectId: "WEB", title: "Set up design system", description: "Document typography, spacing and reusable components.", status: "todo", priority: "medium", assignee: "aj", due: "2026-08-23" },
    { id: "WEB-3", projectId: "WEB", title: "Build navigation component", description: "Implement desktop and mobile navigation states.", status: "inprogress", priority: "highest", assignee: "rk", due: "2026-08-19" },
    { id: "WEB-4", projectId: "WEB", title: "Review accessibility audit", description: "Fix keyboard and contrast issues from the audit.", status: "inprogress", priority: "high", assignee: "jl", due: "2026-08-21" },
    { id: "WEB-5", projectId: "WEB", title: "Approve product copy", description: "Final review with marketing.", status: "review", priority: "medium", assignee: "aj", due: "2026-08-22" },
    { id: "WEB-6", projectId: "WEB", title: "Analytics implementation", description: "Add events for the main conversion funnel.", status: "done", priority: "low", assignee: "jl", due: "2026-08-14" },
    { id: "MOB-1", projectId: "MOB", title: "Authentication screens", description: "Create login, signup and password reset flows.", status: "todo", priority: "high", assignee: "sm", due: "2026-08-25" },
    { id: "MOB-2", projectId: "MOB", title: "API integration", description: "Connect mobile client to core APIs.", status: "inprogress", priority: "highest", assignee: "jl", due: "2026-08-28" },
    { id: "OPS-1", projectId: "OPS", title: "Automate weekly report", description: "Generate and distribute the weekly operations report.", status: "todo", priority: "medium", assignee: "aj", due: "2026-08-30" }
  ]
};

let data = loadData();
let filters = { priority: "all", assignee: "all", search: "" };

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

function loadData() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved || structuredClone(defaultData);
  } catch {
    return structuredClone(defaultData);
  }
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function getProject() {
  return data.projects.find(p => p.id === data.currentProjectId) || data.projects[0];
}

function getMember(id) {
  return data.members.find(m => m.id === id) || { initials: "??", name: "Unassigned", role: "" };
}

function statusLabel(status) {
  return { todo: "To Do", inprogress: "In Progress", review: "Review", done: "Done" }[status];
}

function priorityLabel(priority) {
  return { highest: "Highest", high: "High", medium: "Medium", low: "Low" }[priority];
}

function formatDate(value) {
  if (!value) return "No due date";
  return new Date(value + "T00:00:00").toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function renderProjectsSidebar() {
  $("#projectList").innerHTML = data.projects.map(p => `
    <button class="project-link ${p.id === data.currentProjectId ? "selected" : ""}" data-project="${p.id}">
      <span class="project-dot" style="background:${p.color}"></span>${escapeHTML(p.name)}
    </button>
  `).join("");

  $$("#projectList .project-link").forEach(btn => {
    btn.addEventListener("click", () => {
      data.currentProjectId = btn.dataset.project;
      saveData();
      renderAll();
      switchView("board");
      $("#sidebar").classList.remove("open");
    });
  });
}

function renderBoard() {
  const project = getProject();
  $("#projectTitle").textContent = project.name;
  $("#projectDescription").textContent = project.description || "Manage project work from one place.";
  $("#breadcrumbProject").textContent = project.name;

  const projectTasks = data.tasks.filter(t => t.projectId === project.id);
  const filtered = projectTasks.filter(t => {
    const searchText = `${t.title} ${t.description} ${t.id}`.toLowerCase();
    return (filters.priority === "all" || t.priority === filters.priority) &&
      (filters.assignee === "all" || t.assignee === filters.assignee) &&
      (!filters.search || searchText.includes(filters.search.toLowerCase()));
  });

  $$(".task-list").forEach(zone => zone.innerHTML = "");
  ["todo", "inprogress", "review", "done"].forEach(status => {
    const tasks = filtered.filter(t => t.status === status);
    const zone = $(`[data-dropzone="${status}"]`);
    $(`[data-count="${status}"]`).textContent = tasks.length;
    zone.innerHTML = tasks.map(taskCard).join("");
  });

  $("#taskCountLabel").textContent = `${filtered.length} of ${projectTasks.length} tasks`;
  $("#memberStack").innerHTML = data.members.map(m => `<span class="mini-avatar" title="${escapeHTML(m.name)}">${m.initials}</span>`).join("");
  bindTaskEvents();
}

function taskCard(task) {
  const member = getMember(task.assignee);
  return `
    <article class="task-card" draggable="true" data-task="${task.id}">
      <div class="task-top">
        <span class="task-key">${task.id}</span>
        <button class="icon-btn task-menu" data-edit="${task.id}" title="Edit task">⋯</button>
      </div>
      <div class="task-title">${escapeHTML(task.title)}</div>
      ${task.description ? `<div class="task-description">${escapeHTML(task.description)}</div>` : ""}
      <div class="task-bottom">
        <span class="priority priority-${task.priority}">${priorityLabel(task.priority)}</span>
        <span class="due-date">${formatDate(task.due)}</span>
        <span class="assignee" title="${escapeHTML(member.name)}"><span class="assignee-avatar">${member.initials}</span></span>
      </div>
    </article>
  `;
}

function bindTaskEvents() {
  $$(".task-card").forEach(card => {
    card.addEventListener("dragstart", e => {
      e.dataTransfer.setData("text/plain", card.dataset.task);
      card.classList.add("dragging");
    });
    card.addEventListener("dragend", () => card.classList.remove("dragging"));
  });
  $$("[data-edit]").forEach(btn => {
    btn.addEventListener("click", e => {
      e.stopPropagation();
      openTaskModal(btn.dataset.edit);
    });
  });
  $$(".task-list").forEach(zone => {
    zone.addEventListener("dragover", e => {
      e.preventDefault();
      zone.closest(".kanban-column").style.outline = "2px dashed var(--primary)";
    });
    zone.addEventListener("dragleave", () => zone.closest(".kanban-column").style.outline = "");
    zone.addEventListener("drop", e => {
      e.preventDefault();
      zone.closest(".kanban-column").style.outline = "";
      const task = data.tasks.find(t => t.id === e.dataTransfer.getData("text/plain"));
      if (task) {
        task.status = zone.dataset.dropzone;
        saveData();
        renderAll();
        showToast(`Moved ${task.id} to ${statusLabel(task.status)}`);
      }
    });
  });
}

function renderBacklog() {
  const projectTasks = data.tasks.filter(t => t.projectId === data.currentProjectId);
  $("#backlogBody").innerHTML = projectTasks.map(t => {
    const member = getMember(t.assignee);
    return `<tr>
      <td><strong>${escapeHTML(t.id)}</strong> · ${escapeHTML(t.title)}</td>
      <td><span class="priority priority-${t.priority}">${priorityLabel(t.priority)}</span></td>
      <td>${escapeHTML(member.name)}</td>
      <td>${statusLabel(t.status)}</td>
      <td>${formatDate(t.due)}</td>
    </tr>`;
  }).join("") || `<tr><td colspan="5">No tasks yet.</td></tr>`;
}

function renderProjectCards() {
  $("#projectCards").innerHTML = data.projects.map(p => {
    const tasks = data.tasks.filter(t => t.projectId === p.id);
    const done = tasks.filter(t => t.status === "done").length;
    const pct = tasks.length ? Math.round(done / tasks.length * 100) : 0;
    return `<div class="project-card">
      <span class="project-dot" style="display:block;background:${p.color};margin-bottom:15px"></span>
      <h3>${escapeHTML(p.name)}</h3>
      <p>${escapeHTML(p.description || "No description.")}</p>
      <div class="progress-bar"><span style="width:${pct}%"></span></div>
      <div class="project-stats"><span>${tasks.length} tasks</span><span>${pct}% complete</span></div>
      <button class="btn btn-secondary full-width" style="margin-top:14px" data-open-project="${p.id}">Open project</button>
    </div>`;
  }).join("");
  $$("[data-open-project]").forEach(btn => btn.addEventListener("click", () => {
    data.currentProjectId = btn.dataset.openProject;
    saveData();
    renderAll();
    switchView("board");
  }));
}

function renderTeam() {
  const projectTasks = data.tasks.filter(t => t.projectId === data.currentProjectId);
  $("#teamGrid").innerHTML = data.members.map(m => {
    const assigned = projectTasks.filter(t => t.assignee === m.id);
    const done = assigned.filter(t => t.status === "done").length;
    return `<div class="team-card">
      <div class="team-avatar">${m.initials}</div>
      <h3>${escapeHTML(m.name)}</h3>
      <p class="team-role">${escapeHTML(m.role)}</p>
      <p>${assigned.length} assigned task${assigned.length === 1 ? "" : "s"} · ${done} completed</p>
    </div>`;
  }).join("");
}

function populateAssignees() {
  const options = `<option value="all">All assignees</option>` + data.members.map(m => `<option value="${m.id}">${escapeHTML(m.name)}</option>`).join("");
  $("#assigneeFilter").innerHTML = options;
  $("#taskAssignee").innerHTML = data.members.map(m => `<option value="${m.id}">${escapeHTML(m.name)}</option>`).join("");
  $("#assigneeFilter").value = filters.assignee;
}

function renderAll() {
  renderProjectsSidebar();
  populateAssignees();
  renderBoard();
  renderBacklog();
  renderProjectCards();
  renderTeam();
}

function switchView(view) {
  $$(".view").forEach(v => v.classList.remove("active-view"));
  $(`#${view}View`).classList.add("active-view");
  $$(".nav-item[data-view]").forEach(n => n.classList.toggle("active", n.dataset.view === view));
  if (view === "board") renderBoard();
  if (view === "backlog") renderBacklog();
  if (view === "projects") renderProjectCards();
  if (view === "team") renderTeam();
}

function openTaskModal(taskId = null, presetStatus = "todo") {
  $("#taskModal").classList.remove("hidden");
  $("#taskModalTitle").textContent = taskId ? "Edit task" : "Create task";
  const task = data.tasks.find(t => t.id === taskId);
  $("#taskId").value = task?.id || "";
  $("#taskTitle").value = task?.title || "";
  $("#taskDescription").value = task?.description || "";
  $("#taskStatus").value = task?.status || presetStatus;
  $("#taskPriority").value = task?.priority || "medium";
  $("#taskAssignee").value = task?.assignee || data.members[0]?.id || "";
  $("#taskDue").value = task?.due || "";
}

function closeTaskModal() { $("#taskModal").classList.add("hidden"); }
function openProjectModal() { $("#projectModal").classList.remove("hidden"); $("#projectName").focus(); }
function closeProjectModal() { $("#projectModal").classList.add("hidden"); }

$("#taskForm").addEventListener("submit", e => {
  e.preventDefault();
  const existingId = $("#taskId").value;
  const projectId = data.currentProjectId;
  if (existingId) {
    const task = data.tasks.find(t => t.id === existingId);
    Object.assign(task, {
      title: $("#taskTitle").value.trim(),
      description: $("#taskDescription").value.trim(),
      status: $("#taskStatus").value,
      priority: $("#taskPriority").value,
      assignee: $("#taskAssignee").value,
      due: $("#taskDue").value
    });
    showToast("Task updated");
  } else {
    const projectTasks = data.tasks.filter(t => t.projectId === projectId);
    const next = projectTasks.length + 1;
    data.tasks.push({
      id: `${projectId}-${next}`,
      projectId,
      title: $("#taskTitle").value.trim(),
      description: $("#taskDescription").value.trim(),
      status: $("#taskStatus").value,
      priority: $("#taskPriority").value,
      assignee: $("#taskAssignee").value,
      due: $("#taskDue").value
    });
    showToast("Task created");
  }
  saveData();
  closeTaskModal();
  renderAll();
});

$("#projectForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = $("#projectName").value.trim();
  const description = $("#projectDesc").value.trim();
  const id = name.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 5) || "PROJ";
  const uniqueId = data.projects.some(p => p.id === id) ? `${id}${data.projects.length + 1}` : id;
  data.projects.push({ id: uniqueId, name, description, color: ["#635bff", "#e88935", "#36a269", "#d4577d"][data.projects.length % 4] });
  data.currentProjectId = uniqueId;
  saveData();
  closeProjectModal();
  $("#projectForm").reset();
  renderAll();
  switchView("board");
  showToast("Project created");
});

$$(".close-modal").forEach(btn => btn.addEventListener("click", closeTaskModal));
$$(".close-project-modal").forEach(btn => btn.addEventListener("click", closeProjectModal));
$("#profileBtn").addEventListener("click", () => $("#profileModal").classList.remove("hidden"));
$$(".close-profile-modal").forEach(btn => btn.addEventListener("click", () => $("#profileModal").classList.add("hidden")));

$("#newTaskBtn").addEventListener("click", () => openTaskModal());
$("#backlogTaskBtn").addEventListener("click", () => openTaskModal());
$("#addProjectBtn").addEventListener("click", openProjectModal);
$("#projectsNewBtn").addEventListener("click", openProjectModal);

$$(".add-column-task").forEach(btn => btn.addEventListener("click", () => openTaskModal(null, btn.dataset.status)));

$$(".nav-item[data-view]").forEach(btn => btn.addEventListener("click", () => switchView(btn.dataset.view)));

$("#filterBtn").addEventListener("click", () => $("#filterPanel").classList.toggle("hidden"));
$("#priorityFilter").addEventListener("change", e => { filters.priority = e.target.value; renderBoard(); });
$("#assigneeFilter").addEventListener("change", e => { filters.assignee = e.target.value; renderBoard(); });
$("#clearFilters").addEventListener("click", () => {
  filters = { priority: "all", assignee: "all", search: filters.search };
  $("#priorityFilter").value = "all";
  $("#assigneeFilter").value = "all";
  renderBoard();
});
$("#globalSearch").addEventListener("input", e => { filters.search = e.target.value.trim(); renderBoard(); });

$("#themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("taskflow-theme", document.body.classList.contains("dark") ? "dark" : "light");
});

$("#clearDataBtn").addEventListener("click", () => {
  if (!confirm("Reset all tasks and projects to the demo data?")) return;
  data = structuredClone(defaultData);
  filters = { priority: "all", assignee: "all", search: "" };
  saveData();
  renderAll();
  switchView("board");
  showToast("Demo data restored");
});

$("#mobileMenuBtn").addEventListener("click", () => $("#sidebar").classList.toggle("open"));

["taskModal", "projectModal", "profileModal"].forEach(id => {
  $(`#${id}`).addEventListener("click", e => {
    if (e.target.id === id) $(`#${id}`).classList.add("hidden");
  });
});

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char]));
}

if (localStorage.getItem("taskflow-theme") === "dark") document.body.classList.add("dark");
renderAll();
