const mongoose = require("mongoose");

// connect to database before running test
beforeAll(async () => {
  process.env.NODE_ENV = "test";
  if (mongoose.connection.readyState === 0) {
    const mongoUri = "mongodb://localhost:27017/crudapp_test";
    await mongoose.connect(mongoUri);
  }
});

//clean up database after each test
afterEach(async () => {
  const collections = mongoose.connection.collections;
  for (const key in collections) {
    const collection = collections[key];
    await collection.deleteMany({});
  }
});

// Close database connection after all test
afterAll(async () => {
  await mongoose.connection.close();
});
