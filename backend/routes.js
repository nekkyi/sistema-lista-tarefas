const express = require('express');
const router = express.Router();
const db = require('./db');

// LISTAR
router.get('/tarefas', (req, res) => {
  db.all('SELECT * FROM tarefas ORDER BY ordem', [], (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

// INCLUIR
router.post('/tarefas', (req, res) => {
  const { nome, custo, data_limite } = req.body;

  db.get('SELECT MAX(ordem) as max FROM tarefas', [], (err, row) => {
    const novaOrdem = row.max ? row.max + 1 : 1;

    db.run(
      'INSERT INTO tarefas (nome, custo, data_limite, ordem) VALUES (?, ?, ?, ?)',
      [nome, custo, data_limite, novaOrdem],
      function (err) {
        if (err) return res.status(400).json(err);
        res.json({ id: this.lastID });
      }
    );
  });
});

// EXCLUIR
router.delete('/tarefas/:id', (req, res) => {
  db.run('DELETE FROM tarefas WHERE id = ?', [req.params.id], err => {
    if (err) return res.status(500).json(err);
    res.sendStatus(200);
  });
});

// EDITAR
router.put('/tarefas/:id', (req, res) => {
  const { nome, custo, data_limite } = req.body;

  db.run(
    'UPDATE tarefas SET nome = ?, custo = ?, data_limite = ? WHERE id = ?',
    [nome, custo, data_limite, req.params.id],
    err => {
      if (err) return res.status(400).json(err);
      res.sendStatus(200);
    }
  );
});

// SUBIR / DESCER
router.put('/tarefas/:id/mover/:direcao', (req, res) => {
  const { id, direcao } = req.params;

  db.get('SELECT * FROM tarefas WHERE id = ?', [id], (err, tarefa) => {
    if (!tarefa) return res.sendStatus(404);

    const operador = direcao === 'subir' ? '<' : '>';
    const ordemSort = direcao === 'subir' ? 'DESC' : 'ASC';

    db.get(
      `SELECT * FROM tarefas WHERE ordem ${operador} ? ORDER BY ordem ${ordemSort} LIMIT 1`,
      [tarefa.ordem],
      (err, outra) => {
        if (!outra) return res.sendStatus(200);

        db.run('UPDATE tarefas SET ordem = ? WHERE id = ?', [outra.ordem, tarefa.id]);
        db.run('UPDATE tarefas SET ordem = ? WHERE id = ?', [tarefa.ordem, outra.id]);

        res.sendStatus(200);
      }
    );
  });
});

module.exports = router;

