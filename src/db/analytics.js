const Article = require('../models/Article');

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
}

module.exports = { articlesByAuthor, tagStats, monthlyActivity };
