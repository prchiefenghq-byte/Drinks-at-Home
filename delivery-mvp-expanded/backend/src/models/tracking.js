module.exports = (sequelize, DataTypes) => {
  const Tracking = sequelize.define('Tracking', {
    id:{ type: DataTypes.INTEGER, primaryKey:true, autoIncrement:true },
    lat: DataTypes.DECIMAL,
    lng: DataTypes.DECIMAL,
    timestamp: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
  });
  return Tracking;
};
