const fs = require('fs').promises;
const path = require('path');

const dataPath = path.join(__dirname, '..', 'data', 'tasks.json');

async function showTasks(req, res) {
  try {
    const data = await fs.readFile(dataPath, 'utf8');
    let tasks = JSON.parse(data);

    const filter = req.query.status;

    if (filter === 'done') {
      tasks = tasks.filter(t => t.done === true || t.done === "true");
    } else if (filter === 'pending') {
      tasks = tasks.filter(t => t.done === false || t.done === "false");
    }    

    res.render('index', { tasks, title: 'To-do list' });
  } catch (err) {
    console.error('Error while reading tasks.json:', err);
    res.render('index', { tasks: [] });
  }
}

async function toggleTaskStatus(req, res) {
  try {
    const data = await fs.readFile(dataPath, 'utf8');
    let tasks = JSON.parse(data);

    const taskId = parseInt(req.params.id, 10);
    const task = tasks.find(t => t.id === taskId);

    if (task) {
      task.done = !task.done;
      await fs.writeFile(dataPath, JSON.stringify(tasks, null, 2));
    }

    res.redirect(req.get('referer') || '/');
  } catch (err) {
    console.error('Error while changing status:', err);
    res.redirect('/');
  }
}

async function deleteTask(req, res) {
  try {
    const data = await fs.readFile(dataPath, 'utf8');
    let tasks = JSON.parse(data);

    const taskId = parseInt(req.params.id, 10);
    tasks = tasks.filter(t => t.id !== taskId);

    await fs.writeFile(dataPath, JSON.stringify(tasks, null, 2));

    res.redirect(req.get('referer') || '/');
  } catch (err) {
    console.error('Error while deleting task:', err);
    res.redirect('/');
  }
}

async function addTask(req, res) {
  try {
    const { title, dueDate } = req.body;
    let filePath = null;

    if (req.file) {
      filePath = 'uploads/' + req.file.filename;
    }

    const data = await fs.readFile(dataPath, 'utf8');
    const tasks = JSON.parse(data);

    const maxId = tasks.reduce((max, task) => Math.max(max, task.id), 0);

    const newTask = {
      id: maxId + 1,
      title,
      done: false,
      dueDate,
      file: filePath
    };

    tasks.unshift(newTask);

    await fs.writeFile(dataPath, JSON.stringify(tasks, null, 2));

    res.redirect('/');
  } catch (err) {
    console.error('Error while adding task:', err);
    res.redirect('/');
  }
}

async function editTask(req, res) {
  try {
    const taskId = parseInt(req.params.id, 10);
    const { title, dueDate } = req.body;
    let filePath = null;

    if (req.file) {
      filePath = 'uploads/' + req.file.filename;
    }

    const data = await fs.readFile(dataPath, 'utf8');
    const tasks = JSON.parse(data);

    const task = tasks.find(t => t.id === taskId);
    if (task) {
      task.title = title;
      task.dueDate = dueDate;
      if (filePath) task.file = filePath;
    }

    await fs.writeFile(dataPath, JSON.stringify(tasks, null, 2));
    res.redirect('/');
  } catch (err) {
    console.error('Error while editing task:', err);
    res.redirect('/');
  }
}

module.exports = { showTasks, toggleTaskStatus, deleteTask, addTask, editTask };
