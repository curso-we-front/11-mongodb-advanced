const express = require('express');
const articlesController = require('./controllers/articles');

const app = express();
app.use(express.json());

app.get('/articles', articlesController.getArticles);
app.get('/articles/:slug', articlesController.getArticle);
app.post('/articles', articlesController.createArticle);

module.exports = app;
