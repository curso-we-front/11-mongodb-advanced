const mongoose = require("mongoose");

const MONGO_URI =
  process.env.MONGO_URI || "mongodb://localhost:27017/articles-advanced";

async function connect() {
  await mongoose.connect(MONGO_URI);
  console.log("Conectado a MongoDB:", MONGO_URI);
}

async function disconnect() {
  await mongoose.disconnect();
}

module.exports = { connect, disconnect };
