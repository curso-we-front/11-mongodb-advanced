const Article = require("../models/Article")

async function articlesByAuthor() {
  const result = await Article.aggregate([
    {
      $group: {
        _id: "$author",
        count: {
          $sum: 1,
        },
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
  ])
  return result
}

async function tagStats() {
  const result = Article.aggregate([
    {
      $unwind: "$tags",
    },
    {
      $group: {
        _id: "$tags",
        count: {
          $sum: 1,
        },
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
  ])
  return result
}

async function monthlyActivity() {
  const result = await Article.aggregate([
    {
      $group: {
        _id: {
          year: {
            $year: "$createdAt",
          },
          month: {
            $month: "$createdAt",
          },
        },
        count: {
          $sum: 1,
        },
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
  ])
  return result
}

module.exports = { articlesByAuthor, tagStats, monthlyActivity }
