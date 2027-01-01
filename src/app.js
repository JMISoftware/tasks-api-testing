const express = require('express');

function crearApp() {
  const app = express();
  const tareas = new Map();
  let siguiente = 1;
  app.use(express.json());

  app.get('/tasks', (req, res) => res.json([...tareas.values()]));

  app.post('/tasks', (req, res) => {
    const title = req.body?.title;
    if (typeof title !== 'string' || !title.trim()) {
      return res.status(400).json({ error: 'title es obligatorio' });
    }
    const tarea = { id: siguiente++, title: title.trim(), done: false };
    tareas.set(tarea.id, tarea);
    res.status(201).json(tarea);
  });

  app.param('id', (req, res, next, id) => {
    req.tarea = tareas.get(Number(id));
    if (!req.tarea) return res.status(404).json({ error: 'no encontrada' });
    next();
  });

  app.get('/tasks/:id', (req, res) => res.json(req.tarea));

  app.patch('/tasks/:id', (req, res) => {
    if (typeof req.body?.done !== 'boolean') {
      return res.status(400).json({ error: 'done debe ser booleano' });
    }
    req.tarea.done = req.body.done;
    res.json(req.tarea);
  });

  app.delete('/tasks/:id', (req, res) => {
    tareas.delete(req.tarea.id);
    res.status(204).end();
  });

  return app;
}

module.exports = { crearApp };
