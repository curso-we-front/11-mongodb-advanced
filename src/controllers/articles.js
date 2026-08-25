const Article = require("../models/Article")

async function getArticles(req, res) {
  try {
    const { q, populate } = req.query

    const filter = { published: true }
    if (q) {
      filter.$text = {
        $search: q,
      }
    }

    let query = Article.find(filter)
    if (q) {
      query = query.sort({
        textScore: {
          $meta: "textScore",
        },
      })
    }
    if (populate === "author") {
      query = query.populate("authorRef", "-password")
    }

    const articles = await query
    res.json(articles)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

async function getArticle(req, res) {
  try {
    const article = await Article.findOne({
      slug: req.params.slug,
      published: true,
    })
    if (!article) return res.status(404).json({ error: "Artículo no encontrado" })
    res.json(article)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

async function createArticle(req, res) {
  try {
    const article = await Article.create(req.body)
    res.status(201).json(article)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
}

module.exports = { getArticles, getArticle, createArticle }
