const { Sequelize, DataTypes } = require('sequelize');
const path = require('path');
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, '../../data/database.sqlite'),
  logging: false
});

const db = { sequelize, Sequelize, DataTypes };

db.User = require('./user')(sequelize, DataTypes);
db.Store = require('./store')(sequelize, DataTypes);
db.Product = require('./product')(sequelize, DataTypes);
db.Order = require('./order')(sequelize, DataTypes);
db.OrderItem = require('./orderItem')(sequelize, DataTypes);
db.Tracking = require('./tracking')(sequelize, DataTypes);
db.Address = require('./address')(sequelize, DataTypes);

// Associations
db.User.hasMany(db.Address, { foreignKey: 'userId' });
db.Address.belongsTo(db.User, { foreignKey: 'userId' });

db.Store.hasMany(db.Product, { foreignKey: 'storeId' });
db.Product.belongsTo(db.Store, { foreignKey: 'storeId' });

db.User.hasMany(db.Order, { foreignKey: 'userId' });
db.Order.belongsTo(db.User, { foreignKey: 'userId' });

db.Store.hasMany(db.Order, { foreignKey: 'storeId' });
db.Order.belongsTo(db.Store, { foreignKey: 'storeId' });

db.Order.hasMany(db.OrderItem, { foreignKey: 'orderId' });
db.OrderItem.belongsTo(db.Order, { foreignKey: 'orderId' });

db.User.hasMany(db.Tracking, { foreignKey: 'deliveryPartnerId' });
db.Tracking.belongsTo(db.User, { foreignKey: 'deliveryPartnerId' });
db.Order.hasMany(db.Tracking, { foreignKey: 'orderId' });

module.exports = db;
