const express = require('express');
const router = express.Router();
const tasksController = require('../controllers/tasksController');
const path = require('path');
const multer = require('multer');

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, path.join(__dirname, '..', 'public', 'uploads'));
    },
    filename: (req, file, cb) => {
      const timestamp = Date.now();
      const ext = path.extname(file.originalname);
      const base = path.basename(file.originalname, ext);
      cb(null, `${base}_${timestamp}${ext}`);
    }
  });
  const upload = multer({ storage: storage });

router.get('/', tasksController.showTasks);

router.post('/toggle/:id', tasksController.toggleTaskStatus);
router.post('/delete/:id', tasksController.deleteTask);
router.post('/add-task', upload.single('taskFile'), tasksController.addTask);
router.post('/edit-task/:id', upload.single('taskFile'), tasksController.editTask);

module.exports = router;