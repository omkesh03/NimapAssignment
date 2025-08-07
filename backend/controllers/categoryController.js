const Category = require('../models/category');

exports.getAll = (req, res) => {
  Category.getAll((err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

exports.create = (req, res) => {
  Category.create(req.body.CategoryName, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ CategoryId: result.insertId, CategoryName: req.body.CategoryName });
  });
};

exports.update = (req, res) => {
  Category.update(req.params.id, req.body.CategoryName, (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ CategoryId: req.params.id, CategoryName: req.body.CategoryName });
  });
};

exports.delete = (req, res) => {
  Category.delete(req.params.id, (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ success: true });
  });
};
