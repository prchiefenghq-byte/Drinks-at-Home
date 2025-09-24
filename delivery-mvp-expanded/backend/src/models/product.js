module.exports = (sequelize, DataTypes) => {
  const Product = sequelize.define('Product', {
    id:{ type: DataTypes.INTEGER, primaryKey:true, autoIncrement:true },
    storeId: { type: DataTypes.INTEGER },
    name: { type: DataTypes.STRING, allowNull:false },
    description: DataTypes.TEXT,
    price: DataTypes.DECIMAL(10,2),
    stock: { type: DataTypes.INTEGER, defaultValue: 0 }
  });
  return Product;
};
