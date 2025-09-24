module.exports = (sequelize, DataTypes) => {
  const Store = sequelize.define('Store', {
    id:{ type: DataTypes.INTEGER, primaryKey:true, autoIncrement:true },
    name: { type: DataTypes.STRING, allowNull:false },
    description: DataTypes.TEXT,
    address: DataTypes.TEXT,
    lat: DataTypes.DECIMAL,
    lng: DataTypes.DECIMAL,
    phone: DataTypes.STRING
  });
  return Store;
};
