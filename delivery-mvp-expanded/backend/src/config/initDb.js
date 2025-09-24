const { sequelize, Store, Product, User } = require('../models');

async function seed(){
  await sequelize.sync({ force: true });
  const s = await Store.create({ name: 'Demo Store', description: 'Sample store', address: '123 Demo St' });
  await Product.bulkCreate([
    { storeId: s.id, name: 'Burger', price: 99.00, stock: 50 },
    { storeId: s.id, name: 'Fries', price: 49.00, stock: 100 }
  ]);
  await User.create({ name: 'Admin', email: 'admin@example.com', phone: '9999999999', passwordHash: '$2a$08$CwTycUXWue0Thq9StjUM0uJ8JaYvq0uG.7Jq0ZxV7Q1W/3rT8Mcm', role: 'admin' });
  console.log('Seed complete');
  process.exit(0);
}

seed().catch(e => { console.error(e); process.exit(1); });
