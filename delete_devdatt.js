const { PrismaClient } = require('@prisma/client');
const { PrismaBetterSqlite3 } = require('@prisma/adapter-better-sqlite3');
const Database = require('better-sqlite3');

const adapter = new PrismaBetterSqlite3({ url: 'file:./dev.db' });
const prisma = new PrismaClient({ adapter });

async function main() {
  try {
    await prisma.lecturer.delete({ where: { username: 'devdatt' } });
    console.log('Deleted devdatt');
  } catch(e) {
    console.log('Lecturer already deleted or not found');
  }
}
main().then(() => process.exit(0));
