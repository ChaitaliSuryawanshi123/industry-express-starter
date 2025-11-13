module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert("Orders", [
      {
        id: "e1111111-1111-1111-1111-111111111111",
        order_number: "ORD-1001",
        user_id: "d1111111-1111-1111-1111-111111111111",      // admin
        product_id: 1,                                       // Wireless Mouse
        quantity: 2,
        total_amount: 999.98,
        shipping_address: JSON.stringify({
          line1: "123 Street",
          city: "Mumbai",
          zip: "400001"
        }),
        status: "pending",
        placed_at: new Date(),
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: "e2222222-2222-2222-2222-222222222222",
        order_number: "ORD-1002",
        user_id: "d2222222-2222-2222-2222-222222222222",      // regular user
        product_id: 2,
        quantity: 1,
        total_amount: 1599.99,
        shipping_address: JSON.stringify({
          line1: "221B Baker Street",
          city: "Pune",
          zip: "411001"
        }),
        status: "paid",
        placed_at: new Date(),
        created_at: new Date(),
        updated_at: new Date()
      }
    ]);
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete("Orders", null, {});
  }
};
