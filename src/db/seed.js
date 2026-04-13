const { connect, disconnect } = require("./connection");
const User = require("../models/User");
const Article = require("../models/Article");

async function seed() {
  await connect();

  await User.deleteMany({});
  await Article.deleteMany({});

  const [ana, carlos, maria] = await User.insertMany([
    { name: "Ana García", email: "ana@example.com", password: "hashed_pw_1" },
    {
      name: "Carlos López",
      email: "carlos@example.com",
      password: "hashed_pw_2",
    },
    {
      name: "María Torres",
      email: "maria@example.com",
      password: "hashed_pw_3",
    },
  ]);

  await Article.insertMany([
    {
      title: "Introducción a Node.js",
      content:
        "Node.js es un entorno de ejecución de JavaScript del lado del servidor construido sobre el motor V8 de Chrome.",
      authorRef: ana._id,
      slug: "introduccion-nodejs",
      published: true,
      tags: ["nodejs", "javascript"],
      createdAt: new Date("2024-01-15"),
    },
    {
      title: "Express Framework Básico",
      content:
        "Express es el framework web más popular para Node.js. Simplifica la creación de servidores HTTP y APIs REST.",
      authorRef: carlos._id,
      slug: "express-framework-basico",
      published: true,
      tags: ["nodejs", "express"],
      createdAt: new Date("2024-02-03"),
    },
    {
      title: "Borrador: MongoDB Avanzado",
      content:
        "Este artículo aún está en borrador y no debería mostrarse en la API.",
      authorRef: ana._id,
      slug: "borrador-mongodb-avanzado",
      published: false,
      tags: ["mongodb", "nodejs"],
      createdAt: new Date("2024-02-20"),
    },
    {
      title: "Diseño de APIs REST",
      content:
        "Una buena API REST sigue convenciones claras: uso correcto de verbos HTTP, status codes semánticos y URLs coherentes.",
      authorRef: maria._id,
      slug: "diseno-apis-rest",
      published: true,
      tags: ["api", "rest", "express"],
      createdAt: new Date("2024-03-10"),
    },
    {
      title: "Autenticación con JWT",
      content:
        "JSON Web Tokens permiten implementar autenticación stateless en APIs REST de forma segura y escalable.",
      authorRef: carlos._id,
      slug: "autenticacion-jwt",
      published: false,
      tags: ["jwt", "seguridad", "api"],
      createdAt: new Date("2024-03-18"),
    },
    {
      title: "MongoDB Aggregations",
      content:
        "El aggregation pipeline de MongoDB permite transformar y analizar datos en múltiples etapas de procesamiento.",
      authorRef: ana._id,
      slug: "mongodb-aggregations",
      published: true,
      tags: ["mongodb", "database"],
      createdAt: new Date("2024-03-25"),
    },
    {
      title: "Índices en MongoDB",
      content:
        "Los índices en MongoDB permiten acelerar las consultas evitando el escaneo completo de la colección.",
      authorRef: maria._id,
      slug: "indices-mongodb",
      published: true,
      tags: ["mongodb", "performance"],
      createdAt: new Date("2024-04-05"),
    },
    {
      title: "Middleware en Express",
      content:
        "El middleware en Express es una función que tiene acceso al objeto request, response y la función next del ciclo de vida.",
      authorRef: carlos._id,
      slug: "middleware-express",
      published: true,
      tags: ["express", "nodejs"],
      createdAt: new Date("2024-04-12"),
    },
  ]);

  console.log("Base de datos poblada con éxito.");
  await disconnect();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
