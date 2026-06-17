/**
 * Tarea 3: Script para crear los índices necesarios en la colección articles.
 * Ejecutar con: npm run indexes
 */

const { connect, disconnect } = require("./connection");
const Article = require("../models/Article");

async function createIndexes() {
  await connect();

  // TODO: Crea un índice de texto en 'title' y 'content' para búsqueda full-text
  // Pista: usa Article.collection.createIndex({ title: 'text', content: 'text' })
  await Article.collection.createIndex({ title: "text", content: "text" });
  // TODO: Crea un índice compuesto para consultas frecuentes por 'published' y 'tags'
  await Article.collection.createIndex({ published: 1, tags: 1 });
  // TODO: Asegúrate de que 'slug' tiene índice único
  // (ya está en el schema, pero puedes confirmarlo aquí)
  await Article.collection.createIndex({ slug: 1 }, { unique: true });
  console.log("Índices creados correctamente");
  await disconnect();
}

createIndexes().catch((err) => {
  console.error(err);
  process.exit(1);
});
