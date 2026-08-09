module.exports = {
  client: {
    adapter: "sqlite",
    url: process.env.DATABASE_URL || "file:./dev.db",
  },
};
