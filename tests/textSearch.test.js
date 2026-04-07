const { MongoMemoryServer } = require('mongodb-memory-server');
const mongoose = require('mongoose');
const request = require('supertest');
const app = require('../src/app');
const Article = require('../src/models/Article');
const User = require('../src/models/User');

let mongod;

beforeAll(async () => {
  mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri());

  const user = await User.create({
    name: 'Ana García',
    email: 'ana@example.com',
    password: 'hashed_pw',
  });

  // Crear el índice de texto ANTES de insertar (Tarea 3)
  await Article.collection.createIndex(
    { title: 'text', content: 'text' },
    { name: 'text_search' }
  );

  await Article.insertMany([
    {
      title: 'Introducción a Node.js',
      content: 'Node.js es un entorno de ejecución de JavaScript del lado del servidor.',
      authorRef: user._id,
      slug: 'intro-nodejs',
      published: true,
      tags: ['nodejs', 'javascript'],
    },
    {
      title: 'Express Framework',
      content: 'Express simplifica la creación de servidores HTTP y APIs REST.',
      authorRef: user._id,
      slug: 'express-framework',
      published: true,
      tags: ['express', 'nodejs'],
    },
    {
      title: 'Borrador: MongoDB',
      content: 'Artículo en borrador sobre MongoDB.',
      authorRef: user._id,
      slug: 'borrador-mongodb',
      published: false,
      tags: ['mongodb'],
    },
  ]);
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongod.stop();
});

// ---------------------------------------------------------------------------
// GET /articles
// ---------------------------------------------------------------------------
describe('GET /articles', () => {
  test('devuelve solo artículos publicados', async () => {
    const res = await request(app).get('/articles');
    expect(res.status).toBe(200);
    expect(res.body.length).toBe(2);
    res.body.forEach((a) => expect(a.published).toBe(true));
  });

  test('filtra por texto con ?q=', async () => {
    const res = await request(app).get('/articles?q=express');
    expect(res.status).toBe(200);
    // Al menos un artículo debe contener "express" en título o contenido
    expect(res.body.length).toBeGreaterThanOrEqual(1);
    const titles = res.body.map((a) => a.title.toLowerCase());
    const contents = res.body.map((a) => a.content.toLowerCase());
    const found = titles.some((t) => t.includes('express')) || contents.some((c) => c.includes('express'));
    expect(found).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// Tarea 4 — Búsqueda con índice de texto
// ---------------------------------------------------------------------------
describe('Tarea 4 — $text search', () => {
  test('GET /articles?q=Node devuelve artículos relevantes', async () => {
    const res = await request(app).get('/articles?q=Node');
    expect(res.status).toBe(200);
    expect(res.body.length).toBeGreaterThanOrEqual(1);
  });

  test('no devuelve artículos no publicados aunque coincidan', async () => {
    // "MongoDB" aparece en un borrador; no debe devolverse
    const res = await request(app).get('/articles?q=MongoDB');
    expect(res.status).toBe(200);
    res.body.forEach((a) => expect(a.published).toBe(true));
  });
});

// ---------------------------------------------------------------------------
// Tarea 2 — Populate
// ---------------------------------------------------------------------------
describe('Tarea 2 — GET /articles?populate=author', () => {
  test('incluye los datos del autor', async () => {
    const res = await request(app).get('/articles?populate=author');
    expect(res.status).toBe(200);
    // Al menos un artículo debe tener authorRef populado con name
    const withAuthor = res.body.filter((a) => a.authorRef && a.authorRef.name);
    expect(withAuthor.length).toBeGreaterThan(0);
  });

  test('el autor populado tiene name y email pero no password', async () => {
    const res = await request(app).get('/articles?populate=author');
    const article = res.body.find((a) => a.authorRef && a.authorRef.name);
    expect(article).toBeDefined();
    expect(article.authorRef.name).toBe('Ana García');
    expect(article.authorRef.password).toBeUndefined();
  });
});

// ---------------------------------------------------------------------------
// GET /articles/:slug
// ---------------------------------------------------------------------------
describe('GET /articles/:slug', () => {
  test('devuelve el artículo correcto por slug', async () => {
    const res = await request(app).get('/articles/intro-nodejs');
    expect(res.status).toBe(200);
    expect(res.body.slug).toBe('intro-nodejs');
  });

  test('devuelve 404 para un slug inexistente', async () => {
    const res = await request(app).get('/articles/no-existe');
    expect(res.status).toBe(404);
  });

  test('devuelve 404 para artículos no publicados', async () => {
    const res = await request(app).get('/articles/borrador-mongodb');
    expect(res.status).toBe(404);
  });
});
