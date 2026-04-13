const Article = require("../models/Article");

/**
 * Tarea 1: Implementa las funciones de analytics con aggregation pipeline.
 */

/**
 * Artículos agrupados por autor.
 * Resultado esperado:
 * [
 *   { author: "Ana García", count: 3, publishedCount: 2 },
 *   ...
 * ]
 */
async function articlesByAuthor() {
  return Article.aggregate([
    {
      $group: {
        _id: "$author",
        count: { $sum: 1 },
        publishedCount: {
          $sum: {
            $cond: ["$published", 1, 0],
          },
        },
      },
    },
    {
      $project: {
        author: "$_id",
        count: 1,
        publishedCount: 1,
        _id: 0,
      },
    },
  ]);
}

/**
 * Conteo de artículos por tag, ordenado de mayor a menor.
 * Resultado esperado:
 * [
 *   { tag: "nodejs", count: 5 },
 *   { tag: "express", count: 3 },
 *   ...
 * ]
 */
async function tagStats() {
  return Article.aggregate([
    { $unwind: "$tags" },
    {
      $group: {
        _id: "$tags",
        count: { $sum: 1 },
      },
    },
    { $sort: { count: -1 } },
    {
      $project: {
        tag: "$_id",
        count: 1,
        _id: 0,
      },
    },
  ]);
}

/**
 * Actividad mensual: artículos creados por mes.
 * Resultado esperado:
 * [
 *   { year: 2024, month: 1, count: 3 },
 *   ...
 * ]
 */
async function monthlyActivity() {
  return Article.aggregate([
    {
      $group: {
        _id: {
          year: { $year: "$createdAt" },
          month: { $month: "$createdAt" },
        },
        count: { $sum: 1 },
      },
    },
    {
      $sort: {
        "_id.year": 1,
        "_id.month": 1,
      },
    },
    {
      $project: {
        year: "$_id.year",
        month: "$_id.month",
        count: 1,
        _id: 0,
      },
    },
  ]);
}

module.exports = { articlesByAuthor, tagStats, monthlyActivity };
