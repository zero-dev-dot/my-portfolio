import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const db = new Database(join(__dirname, '../data.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    tech TEXT NOT NULL,
    link TEXT,
    github TEXT
  );
`);

const insert = db.prepare('INSERT INTO projects (title, description, tech, link, github) VALUES (?, ?, ?, ?, ?)');

const projects = [
  {
    title: 'E-Commerce Platform',
    description: 'Full-stack e-commerce solution with payment integration',
    tech: 'React, Node.js, MongoDB',
    link: 'https://example.com',
    github: 'https://github.com/example/ecommerce'
  },
  {
    title: 'Task Management App',
    description: 'Real-time collaborative task management tool',
    tech: 'TypeScript, React, Firebase',
    link: 'https://example.com',
    github: 'https://github.com/example/tasks'
  },
  {
    title: 'Weather Dashboard',
    description: 'Interactive weather forecast dashboard with maps',
    tech: 'Vue.js, Express, OpenWeather API',
    link: 'https://example.com',
    github: 'https://github.com/example/weather'
  }
];

projects.forEach(p => {
  insert.run(p.title, p.description, p.tech, p.link, p.github);
});

export default db;
