/**
 * Tarea 3: Script para crear los índices necesarios en la colección articles.
 * Ejecutar con: npm run indexes
 */

const { connect, disconnect } = require("./connection");
const Article = require("../models/Article");

async function createIndexes() {
  await connect();

  await Article.collection.createIndex({
    title: "text",
    content: "text",
  });

  await Article.collection.createIndex({
    published: 1,
    tags: 1,
  });

  await Article.collection.createIndex({ slug: 1 }, { unique: true });

  console.log("Índices creados correctamente");
  await disconnect();
}

createIndexes().catch((err) => {
  console.error(err);
  process.exit(1);
});
