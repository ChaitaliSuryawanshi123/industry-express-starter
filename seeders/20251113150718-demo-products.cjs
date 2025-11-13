module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert("Products", [
      {
        id: 1,
        sku: "SKU-1001",
        name: "Wireless Mouse",
        description: "Ergonomic wireless mouse",
        price: 499.99,
        stock: 50,
        categories: JSON.stringify(["electronics", "computer"]),
        availability_status: "in_stock",
        launch_date: new Date("2024-01-01"),
        attributes: JSON.stringify({ color: "black" }),
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 2,
        sku: "SKU-1002",
        name: "Mechanical Keyboard",
        description: "RGB mechanical gaming keyboard",
        price: 1599.99,
        stock: 30,
        categories: JSON.stringify(["electronics", "gaming"]),
        availability_status: "in_stock",
        launch_date: new Date("2024-02-01"),
        attributes: JSON.stringify({ switches: "red" }),
        created_at: new Date(),
        updated_at: new Date()
      }
    ]);
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete("Products", null, {});
  }
};
