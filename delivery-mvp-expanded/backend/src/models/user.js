module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    id:{ type: DataTypes.INTEGER, primaryKey:true, autoIncrement:true },
    name: DataTypes.STRING,
    email: { type: DataTypes.STRING, unique: true },
    phone: { type: DataTypes.STRING, unique: true },
    passwordHash: DataTypes.STRING,
    role: { type: DataTypes.ENUM('customer','delivery_partner','admin'), defaultValue:'customer' }
  });
  return User;
};
