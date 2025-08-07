const Product = require('../models/product');

exports.getAll = (req, res) => {
  Product.getAll((err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

exports.create = (req, res) => {
  Product.create(req.body.ProductName, req.body.CategoryId, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ ProductId: result.insertId, ProductName: req.body.ProductName, CategoryId: req.body.CategoryId });
  });
};

exports.update = (req, res) => {
  Product.update(req.params.id, req.body.ProductName, req.body.CategoryId, (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ ProductId: req.params.id, ProductName: req.body.ProductName, CategoryId: req.body.CategoryId });
  });
};

exports.delete = (req, res) => {
  Product.delete(req.params.id, (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ success: true });
  });
};

exports.getPaginated = (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const pageSize = parseInt(req.query.pageSize) || 10;
  Product.getPaginated(page, pageSize, (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};
