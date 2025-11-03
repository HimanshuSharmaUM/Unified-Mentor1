/* script.js - Simple To-Do app without frameworks. Uses localStorage for persistence. */

const STORAGE_KEY = 'todo.tasks.v1'

const refs = {
  input: document.getElementById('task-input'),
  due: document.getElementById('task-due'),
  category: document.getElementById('task-category'),
  addBtn: document.getElementById('add-btn'),
  themeToggle: document.getElementById('theme-toggle'),
  list: document.getElementById('task-list'),
  feedback: document.getElementById('feedback'),
  template: document.getElementById('task-template'),
  filters: Array.from(document.querySelectorAll('.filter-btn'))
}

let tasks = []
let activeFilter = 'all' // all | active | completed

// --- Utilities ---
function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    tasks = raw ? JSON.parse(raw) : []
  } catch (e) {
    console.error('Failed to parse tasks from storage', e)
    tasks = []
  }
}

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2,8)
}

function formatDate(iso) {
  try {
    const d = new Date(iso)
    if (Number.isNaN(d.getTime())) return iso
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
  } catch (e) { return iso }
}

function showFeedback(msg, isError = true) {
  refs.feedback.textContent = msg
  refs.feedback.style.color = isError ? 'var(--danger)' : 'green'
  setTimeout(()=>{ refs.feedback.textContent = '' }, 3000)
}

// --- Render ---
function render() {
  refs.list.innerHTML = ''
  if (tasks.length === 0) {
    const li = document.createElement('li')
    li.className = 'task-item'
    li.textContent = 'No tasks yet — add one above.'
    refs.list.appendChild(li)
    return
  }
  const visible = tasks.filter(task => {
    if (activeFilter === 'all') return true
    if (activeFilter === 'active') return !task.completed
    if (activeFilter === 'completed') return !!task.completed
  })

  visible.forEach(task => {
    const node = refs.template.content.firstElementChild.cloneNode(true)
    const checkbox = node.querySelector('.task-checkbox')
    const textSpan = node.querySelector('.task-text')
    const editBtn = node.querySelector('.edit-btn')
    const deleteBtn = node.querySelector('.delete-btn')
    // create meta container
    const meta = document.createElement('div')
    meta.className = 'task-meta'

    checkbox.checked = !!task.completed
    textSpan.textContent = task.text
    if (task.completed) textSpan.classList.add('completed')
    // show due date and category if present
    if (task.dueDate) {
      const d = document.createElement('span')
      d.className = 'due'
      d.textContent = formatDate(task.dueDate)
      meta.appendChild(d)
    }
    if (task.category) {
      const c = document.createElement('span')
      c.className = 'category'
      c.textContent = task.category
      meta.appendChild(c)
    }
    // insert meta after task-text
    textSpan.insertAdjacentElement('afterend', meta)

    checkbox.addEventListener('change', () => {
      task.completed = checkbox.checked
      save()
      render()
    })

    deleteBtn.addEventListener('click', () => {
      tasks = tasks.filter(t => t.id !== task.id)
      save()
      render()
      showFeedback('Task deleted', false)
    })

    editBtn.addEventListener('click', () => startEdit(task, textSpan))

    refs.list.appendChild(node)
  })
}

// --- Actions ---
function addTask(text) {
  const trimmed = text.trim()
  if (!trimmed) {
    showFeedback('Please enter a task description')
    return
  }
  const dueVal = refs.due.value || null
  const catVal = refs.category.value || ''
  const newTask = { id: uid(), text: trimmed, completed: false, dueDate: dueVal, category: catVal }
  tasks.unshift(newTask)
  save()
  render()
  refs.input.value = ''
  refs.due.value = ''
  refs.category.value = ''
  refs.input.focus()
  showFeedback('Task added', false)
}

function startEdit(task, textSpan) {
  const input = document.createElement('input')
  input.type = 'text'
  input.value = task.text
  input.className = 'task-edit-input'
  input.style.padding = '6px'
  input.style.borderRadius = '6px'
  input.style.border = '1px solid #d1d5db'
  textSpan.replaceWith(input)
  input.focus()
  // commit on blur or Enter
  function commit() {
    const val = input.value.trim()
    if (!val) {
      showFeedback('Task cannot be empty')
      input.focus()
      return
    }
    task.text = val
    save()
    render()
    showFeedback('Task updated', false)
  }
  input.addEventListener('blur', commit)
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') input.blur() })
}

// --- Init ---
function init() {
  load()
  render()
  refs.addBtn.addEventListener('click', () => addTask(refs.input.value))
  refs.input.addEventListener('keydown', (e) => { if (e.key === 'Enter') addTask(refs.input.value) })
  // filters
  refs.filters.forEach(btn => btn.addEventListener('click', (e) => {
    refs.filters.forEach(b => b.classList.remove('active'))
    e.currentTarget.classList.add('active')
    activeFilter = e.currentTarget.dataset.filter
    render()
  }))

  // theme handling
  const THEM_KEY = 'todo.theme.v1'
  function applyTheme(t) {
    const root = document.documentElement
    if (t === 'dark') root.classList.add('dark')
    else root.classList.remove('dark')
    if (refs.themeToggle) {
      refs.themeToggle.setAttribute('aria-pressed', t === 'dark')
      refs.themeToggle.textContent = t === 'dark' ? '☀️' : '🌙'
    }
  }
  const saved = localStorage.getItem(THEM_KEY) || 'light'
  applyTheme(saved)
  if (refs.themeToggle) refs.themeToggle.addEventListener('click', () => {
    const cur = document.documentElement.classList.contains('dark') ? 'dark' : 'light'
    const next = cur === 'dark' ? 'light' : 'dark'
    applyTheme(next)
    localStorage.setItem(THEM_KEY, next)
  })
}

init()
