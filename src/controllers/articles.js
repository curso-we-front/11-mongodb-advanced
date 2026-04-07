const Article = require('../models/Article');

/**
 * GET /articles
 * Query params:
 *   - q=texto       → búsqueda por texto (Tarea 4: usar $text en lugar de regex)
 *   - populate=author → incluye datos del autor (Tarea 2)
 */
async function getArticles(req, res) {
  try {
    const { q, populate } = req.query;

    // TODO (Tarea 4): si hay q, usa $text: { $search: q } y ordena por textScore
    // Por ahora usamos regex como punto de partida
    const filter = { published: true };
    if (q) {
      filter.$or = [
        { title: { $regex: q, $options: 'i' } },
        { content: { $regex: q, $options: 'i' } },
      ];
    }

    let query = Article.find(filter);

    // TODO (Tarea 2): si populate === 'author', usa .populate('authorRef', '-password')
    if (populate === 'author') {
      query = query.populate('authorRef'); // ← sin excluir la contraseña aún (¡mejóralo!)
    }

    const articles = await query;
    res.json(articles);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

/**
 * GET /articles/:slug
 */
async function getArticle(req, res) {
  try {
    const article = await Article.findOne({
      slug: req.params.slug,
      published: true,
    });
    if (!article) return res.status(404).json({ error: 'Artículo no encontrado' });
    res.json(article);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

/**
 * POST /articles
 */
async function createArticle(req, res) {
  try {
    const article = await Article.create(req.body);
    res.status(201).json(article);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

module.exports = { getArticles, getArticle, createArticle };
