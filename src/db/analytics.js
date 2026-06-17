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
  // TODO: usa $group y $sum
  const result = await Article.aggregate([
    {
      $group: {
        _id: "$author",
        count: { $sum: 1 },
        publishedCount: {
          $sum: {
            $cond: [{ $eq: ["$published", true] }, 1, 0],
          },
        },
      },
    },
    {
      $project: {
        _id: 0,
        author: "$_id",
        count: 1,
        publishedCount: 1,
      },
    },
  ]);
  console.log(result);
  
  return result;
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
  // TODO: usa $unwind, $group y $sort
  const result = await Article.aggregate([
    { $unwind: "$tags" },
    {
      $group: {
        _id: "$tags",
        count: { $sum: 1 },
      },
    },
    {
      $sort: {
        count: -1,
      },
    },
    {
      $project: {
        tag: "$_id",
        count: 1,
        _id: 0,
      },
    },
  ]);
  return result;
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
  // TODO: usa $group con $year y $month de $createdAt
  const result = await Article.aggregate([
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
      $project: {
        _id: 0,
        year: "$_id.year",
        month: "$_id.month",
        count: 1,
      },
    },
  ]);
  return result;
}

module.exports = { articlesByAuthor, tagStats, monthlyActivity };
