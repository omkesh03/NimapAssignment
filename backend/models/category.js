const db = require('../db');

const Category = {
  getAll: (cb) => db.query('SELECT * FROM category', cb),
  getById: (id, cb) => db.query('SELECT * FROM category WHERE CategoryId=?', [id], cb),
  create: (name, cb) => db.query('INSERT INTO category (CategoryName) VALUES (?)', [name], cb),
  update: (id, name, cb) => db.query('UPDATE category SET CategoryName=? WHERE CategoryId=?', [name, id], cb),
  delete: (id, cb) => db.query('DELETE FROM category WHERE CategoryId=?', [id], cb)
};

module.exports = Category;
