const mongoose = require("mongoose");
const Budget = require("../models/Budget");

const ensureBudgetIndexes = async () => {
  const collectionName = Budget.collection.name;
  const collections = await mongoose.connection.db
    .listCollections({ name: collectionName }, { nameOnly: true })
    .toArray();
  if (!collections.length) await Budget.createCollection();

  const indexes = await Budget.collection.indexes();
  const legacyMonthIndex = indexes.find(
    (index) =>
      index.unique &&
      Object.keys(index.key).length === 1 &&
      index.key.month === 1
  );
  if (legacyMonthIndex) await Budget.collection.dropIndex(legacyMonthIndex.name);

  await Budget.collection.createIndex(
    { ownerId: 1, month: 1 },
    { unique: true, name: "ownerId_1_month_1" }
  );
};

const connectDB = async () => {
  if (!process.env.MONGO_URI) {
    console.error("MONGO_URI is not set. Copy .env.example to .env and fill it in.");
    process.exit(1);
  }
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    await ensureBudgetIndexes();
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`);
    if (
      (error.code === "ETIMEOUT" && error.syscall === "querySrv") ||
      error.message.includes("querySrv ETIMEOUT")
    ) {
      console.error(
        "MongoDB Atlas DNS lookup timed out. Verify the hostname in MONGO_URI against Atlas > Connect > Drivers, and check that your network/DNS allows SRV lookups."
      );
    }
    process.exit(1);
  }
};

module.exports = connectDB;
