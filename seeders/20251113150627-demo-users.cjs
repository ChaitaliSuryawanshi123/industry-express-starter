const bcrypt = require("bcrypt");

module.exports = {
  async up (queryInterface, Sequelize) {
    const passwordHash = await bcrypt.hash("Password123!", 10);

    await queryInterface.bulkInsert("Users", [
      {
        id: "d1111111-1111-1111-1111-111111111111",
        email: "admin@example.com",
        password: passwordHash,
        full_name: "Admin User",
        role: "admin",
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: "d2222222-2222-2222-2222-222222222222",
        email: "user@example.com",
        password: passwordHash,
        full_name: "Regular User",
        role: "user",
        created_at: new Date(),
        updated_at: new Date()
      }
    ]);
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete("Users", null, {});
  }
};
