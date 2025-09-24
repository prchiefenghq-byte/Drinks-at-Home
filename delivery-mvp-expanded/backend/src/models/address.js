module.exports = (sequelize, DataTypes) => {
  const Address = sequelize.define('Address', {
    id:{ type: DataTypes.INTEGER, primaryKey:true, autoIncrement:true },
    addressLine: DataTypes.TEXT,
    city: DataTypes.STRING,
    state: DataTypes.STRING,
    pincode: DataTypes.STRING,
    lat: DataTypes.DECIMAL,
    lng: DataTypes.DECIMAL,
    isDefault: { type: DataTypes.BOOLEAN, defaultValue: false }
  });
  return Address;
};
