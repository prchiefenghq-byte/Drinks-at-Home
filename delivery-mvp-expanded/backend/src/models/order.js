module.exports = (sequelize, DataTypes) => {
  const Order = sequelize.define('Order', {
    id:{ type: DataTypes.INTEGER, primaryKey:true, autoIncrement:true },
    status: { type: DataTypes.ENUM('pending','accepted','picked_up','on_the_way','delivered','cancelled'), defaultValue:'pending' },
    totalAmount: DataTypes.DECIMAL(10,2),
    paymentMethod: DataTypes.ENUM('COD','CARD','WALLET'),
    paymentStatus: DataTypes.ENUM('paid','unpaid','refunded')
  });
  return Order;
};
