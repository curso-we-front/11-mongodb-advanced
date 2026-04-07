const { MongoMemoryServer } = require('mongodb-memory-server');
const mongoose = require('mongoose');
const Article = require('../src/models/Article');
const { articlesByAuthor, tagStats, monthlyActivity } = require('../src/db/analytics');

let mongod;

const SEED = [
  {
    title: 'Introducción a Node.js',
    content: 'Node.js es un entorno de ejecución...',
    slug: 'intro-nodejs',
    published: true,
    tags: ['nodejs', 'javascript'],
    createdAt: new Date('2024-01-15'),
  },
  {
    title: 'Express Framework',
    content: 'Express simplifica la creación de APIs.',
    slug: 'express-framework',
    published: true,
    tags: ['nodejs', 'express'],
    createdAt: new Date('2024-02-03'),
  },
  {
    title: 'MongoDB Avanzado (borrador)',
    content: 'Aggregations y más.',
    slug: 'mongodb-avanzado-borrador',
    published: false,
    tags: ['mongodb', 'nodejs'],
    createdAt: new Date('2024-02-20'),
  },
  {
    title: 'Diseño de APIs REST',
    content: 'Verbos HTTP y status codes.',
    slug: 'diseno-apis-rest',
    published: true,
    tags: ['api', 'rest', 'express'],
    createdAt: new Date('2024-03-10'),
  },
  {
    title: 'MongoDB Aggregations',
    content: 'Pipeline de aggregation.',
    slug: 'mongodb-aggregations',
    published: true,
    tags: ['mongodb', 'database'],
    createdAt: new Date('2024-03-25'),
  },
  {
    title: 'Middleware en Express',
    content: 'Funciones middleware.',
    slug: 'middleware-express',
    published: true,
    tags: ['express', 'nodejs'],
    createdAt: new Date('2024-04-12'),
  },
];

// Añadimos el campo 'author' que usa el aggregation
const AUTHORS = ['Ana García', 'Carlos López', 'Ana García', 'María Torres', 'Ana García', 'Carlos López'];

beforeAll(async () => {
  mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri());

  const docs = SEED.map((article, i) => ({ ...article, author: AUTHORS[i] }));
  await Article.insertMany(docs);
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongod.stop();
});

// ---------------------------------------------------------------------------
// Tarea 1 — articlesByAuthor
// ---------------------------------------------------------------------------
describe('articlesByAuthor()', () => {
  test('devuelve un resultado por cada autor', async () => {
    const result = await articlesByAuthor();
    expect(result).toBeDefined();
    // Hay 3 autores distintos en el seed
    expect(result.length).toBe(3);
  });

  test('cada entrada tiene las propiedades author, count y publishedCount', async () => {
    const result = await articlesByAuthor();
    result.forEach((item) => {
      expect(item).toHaveProperty('author');
      expect(item).toHaveProperty('count');
      expect(item).toHaveProperty('publishedCount');
    });
  });

  test('Ana García tiene 3 artículos (2 publicados)', async () => {
    const result = await articlesByAuthor();
    const ana = result.find((r) => r.author === 'Ana García');
    expect(ana).toBeDefined();
    expect(ana.count).toBe(3);
    expect(ana.publishedCount).toBe(2);
  });
});

// ---------------------------------------------------------------------------
// Tarea 1 — tagStats
// ---------------------------------------------------------------------------
describe('tagStats()', () => {
  test('devuelve un resultado por cada tag único', async () => {
    const result = await tagStats();
    expect(result).toBeDefined();
    expect(result.length).toBeGreaterThan(0);
  });

  test('cada entrada tiene las propiedades tag y count', async () => {
    const result = await tagStats();
    result.forEach((item) => {
      expect(item).toHaveProperty('tag');
      expect(item).toHaveProperty('count');
    });
  });

  test('el tag "nodejs" es el más frecuente y aparece primero', async () => {
    const result = await tagStats();
    // nodejs aparece en artículos 1, 2, 3 y 6 → 4 veces
    expect(result[0].tag).toBe('nodejs');
    expect(result[0].count).toBe(4);
  });

  test('los resultados están ordenados de mayor a menor', async () => {
    const result = await tagStats();
    for (let i = 0; i < result.length - 1; i++) {
      expect(result[i].count).toBeGreaterThanOrEqual(result[i + 1].count);
    }
  });
});

// ---------------------------------------------------------------------------
// Tarea 1 — monthlyActivity
// ---------------------------------------------------------------------------
describe('monthlyActivity()', () => {
  test('devuelve agrupaciones por mes/año', async () => {
    const result = await monthlyActivity();
    expect(result).toBeDefined();
    expect(result.length).toBeGreaterThan(0);
  });

  test('cada entrada tiene las propiedades year, month y count', async () => {
    const result = await monthlyActivity();
    result.forEach((item) => {
      expect(item).toHaveProperty('year');
      expect(item).toHaveProperty('month');
      expect(item).toHaveProperty('count');
    });
  });

  test('enero 2024 tiene 1 artículo', async () => {
    const result = await monthlyActivity();
    const jan = result.find((r) => r.year === 2024 && r.month === 1);
    expect(jan).toBeDefined();
    expect(jan.count).toBe(1);
  });

  test('febrero 2024 tiene 2 artículos', async () => {
    const result = await monthlyActivity();
    const feb = result.find((r) => r.year === 2024 && r.month === 2);
    expect(feb).toBeDefined();
    expect(feb.count).toBe(2);
  });
});
