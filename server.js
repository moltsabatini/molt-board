const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3333;
const DATA_FILE = path.join(__dirname, 'data', 'tasks.json');

app.use(express.json());
app.use(express.static('public'));

// Ensure data directory exists
if (!fs.existsSync(path.join(__dirname, 'data'))) {
  fs.mkdirSync(path.join(__dirname, 'data'));
}

// Initialize data file if it doesn't exist
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify({
    columns: [
      { id: 'todo', title: '📋 To Do', tasks: [] },
      { id: 'doing', title: '⚡ In Progress', tasks: [] },
      { id: 'done', title: '✅ Done', tasks: [] }
    ]
  }, null, 2));
}

function loadData() {
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function saveData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// API Routes
app.get('/api/board', (req, res) => {
  res.json(loadData());
});

app.post('/api/tasks', (req, res) => {
  const { columnId, text } = req.body;
  if (!columnId || !text) return res.status(400).json({ error: 'Missing columnId or text' });

  const data = loadData();
  const column = data.columns.find(c => c.id === columnId);
  if (!column) return res.status(404).json({ error: 'Column not found' });

  const task = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    text,
    createdAt: new Date().toISOString(),
    createdBy: req.headers['x-user'] || 'Molt'
  };

  column.tasks.push(task);
  saveData(data);
  res.json(task);
});

app.put('/api/tasks/:taskId/move', (req, res) => {
  const { taskId } = req.params;
  const { toColumnId } = req.body;

  const data = loadData();
  let task = null;

  for (const col of data.columns) {
    const idx = col.tasks.findIndex(t => t.id === taskId);
    if (idx !== -1) {
      task = col.tasks.splice(idx, 1)[0];
      break;
    }
  }

  if (!task) return res.status(404).json({ error: 'Task not found' });

  const toColumn = data.columns.find(c => c.id === toColumnId);
  if (!toColumn) return res.status(404).json({ error: 'Target column not found' });

  toColumn.tasks.push(task);
  saveData(data);
  res.json({ ok: true });
});

app.delete('/api/tasks/:taskId', (req, res) => {
  const { taskId } = req.params;
  const data = loadData();

  for (const col of data.columns) {
    const idx = col.tasks.findIndex(t => t.id === taskId);
    if (idx !== -1) {
      col.tasks.splice(idx, 1);
      saveData(data);
      return res.json({ ok: true });
    }
  }

  res.status(404).json({ error: 'Task not found' });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🦞 Molt Board running at http://localhost:${PORT}`);
});
