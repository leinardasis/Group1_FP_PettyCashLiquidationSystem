// Database setup: node db/init.js [--reset]
// Creates tables, loads sample data and the seeded admin account.
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const Database = require('better-sqlite3');
const config = require('../src/config');

const reset = process.argv.includes('--reset');
fs.mkdirSync(path.dirname(config.dbPath), { recursive: true });
if (reset && fs.existsSync(config.dbPath)) fs.unlinkSync(config.dbPath);

const db = new Database(config.dbPath);
db.pragma('foreign_keys = ON');
db.exec(fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8'));
db.exec(fs.readFileSync(path.join(__dirname, 'seed.sql'), 'utf8'));
db.prepare(`INSERT OR IGNORE INTO users (username, password_hash, full_name, role) VALUES (?,?,?,'admin')`)
  .run(config.adminUsername, bcrypt.hashSync(config.adminPassword, 10), 'System Administrator');
db.close();
console.log(`Database ready at ${config.dbPath}`);
console.log(`Login: ${config.adminUsername} / ${config.adminPassword}`);
