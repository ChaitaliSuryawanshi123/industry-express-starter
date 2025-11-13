module.exports = {
  async up(queryInterface, Sequelize) {
    // USERS TABLE
    await queryInterface.addColumn('Users', 'deleted_at', {
      type: Sequelize.DATE,
      allowNull: true,
    });

    // PRODUCTS TABLE
    await queryInterface.addColumn('Products', 'deleted_at', {
      type: Sequelize.DATE,
      allowNull: true,
    });

    // ORDERS TABLE
    await queryInterface.addColumn('Orders', 'deleted_at', {
      type: Sequelize.DATE,
      allowNull: true,
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('Users', 'deleted_at');
    await queryInterface.removeColumn('Products', 'deleted_at');
    await queryInterface.removeColumn('Orders', 'deleted_at');
  }
};