// simple products store using better-sqlite3
const Database = require('better-sqlite3');
const db = new Database('db.sqlite');

function init(){
  db.prepare(`CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    price REAL NOT NULL,
    stock INTEGER NOT NULL
  )`).run();

  const count = db.prepare('SELECT COUNT(*) as c FROM products').get().c;
  if(count === 0){
    const insert = db.prepare('INSERT INTO products (name,price,stock) VALUES (?,?,?)');
    insert.run('T-Shirt', 199.0, 10);
    insert.run('Mug', 99.5, 20);
    insert.run('Cap', 149.0, 15);
  }
}

function list(){
  return db.prepare('SELECT * FROM products').all();
}

module.exports = { init, list };
