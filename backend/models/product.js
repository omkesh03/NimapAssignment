const db = require('../db');

const Product = {
  getAll: (cb) => db.query('SELECT * FROM product', cb),
  getById: (id, cb) => db.query('SELECT * FROM product WHERE ProductId=?', [id], cb),
  create: (name, categoryId, cb) => db.query('INSERT INTO product (ProductName, CategoryId) VALUES (?, ?)', [name, categoryId], cb),
  update: (id, name, categoryId, cb) => db.query('UPDATE product SET ProductName=?, CategoryId=? WHERE ProductId=?', [name, categoryId, id], cb),
  delete: (id, cb) => db.query('DELETE FROM product WHERE ProductId=?', [id], cb),
  getPaginated: (page, pageSize, cb) => {
    const offset = (page - 1) * pageSize;
    db.query(
      `SELECT p.ProductId, p.ProductName, p.CategoryId, c.CategoryName
       FROM product p
       LEFT JOIN category c ON p.CategoryId = c.CategoryId
       LIMIT ? OFFSET ?`,
      [pageSize, offset],
      cb
    );
  }
};

module.exports = Product;
