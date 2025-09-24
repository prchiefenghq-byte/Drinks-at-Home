module.exports = (sequelize, DataTypes) => {
  const OrderItem = sequelize.define('OrderItem', {
    id:{ type: DataTypes.INTEGER, primaryKey:true, autoIncrement:true },
    productName: DataTypes.STRING,
    quantity: DataTypes.INTEGER,
    price: DataTypes.DECIMAL(10,2)
  });
  return OrderItem;
};
