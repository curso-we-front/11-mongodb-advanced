# 11 — MongoDB Avanzado: Aggregations, Populate e Índices

## Objetivo

Dominar las herramientas más potentes de MongoDB: el aggregation pipeline, referencias entre colecciones con populate, e índices para optimizar consultas.

## Tareas

### Tarea 1 — Aggregation Pipeline (`src/db/analytics.js`)
Implementa las siguientes funciones usando `.aggregate()`:
- `articlesByAuthor()` → devuelve `[{ author, count, published }]` agrupado por autor
- `tagStats()` → devuelve `[{ tag, count }]` con el conteo de artículos por tag, ordenado de mayor a menor
- `monthlyActivity()` → agrupa artículos por mes/año y devuelve `[{ year, month, count }]`

### Tarea 2 — Referencias y Populate
Asegúrate de que el modelo `Article` tiene `authorRef` con ref a `User`.  
Implementa en el controlador:
- `GET /articles?populate=author` → incluye los datos del usuario autor en la respuesta

### Tarea 3 — Índices (`src/db/indexes.js`)
Crea un script que configure los índices necesarios para:
- Búsqueda por texto en `title` y `content` (índice `text`)
- Consultas frecuentes por `published` y `tags`
- Unicidad en `slug`

Ejecutable con `npm run indexes`.

### Tarea 4 — Búsqueda con índice de texto
Modifica `GET /articles?q=texto` para usar el índice de texto de MongoDB (`$text: { $search: 'texto' }`) en lugar del regex del ejercicio anterior, y ordena por relevancia (`{ score: { $meta: 'textScore' } }`).

## Estructura esperada

```
11-mongodb-advanced/
├── src/
│   ├── db/
│   │   ├── connection.js
│   │   ├── analytics.js    ← Tarea 1
│   │   └── indexes.js      ← Tarea 3
│   ├── models/
│   │   ├── Article.js
│   │   └── User.js
│   ├── controllers/
│   │   └── articles.js
│   └── app.js
├── tests/
│   ├── analytics.test.js
│   └── textSearch.test.js
└── package.json
```

## Criterios de evaluación

- [ ] `articlesByAuthor` agrupa correctamente con `$group`
- [ ] `tagStats` usa `$unwind` antes de agrupar
- [ ] El índice de texto mejora la búsqueda
- [ ] `populate` trae el subdocumento del autor sin exponer la contraseña
- [ ] Los tests pasan
