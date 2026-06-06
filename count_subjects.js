const { PrismaClient } = require('@prisma/client');
const { PrismaBetterSqlite3 } = require('@prisma/adapter-better-sqlite3');
const Database = require('better-sqlite3');

const adapter = new PrismaBetterSqlite3({ url: 'file:./dev.db' });
const prisma = new PrismaClient({ adapter });

async function main() {
  const subjects = await prisma.subject.findMany();
  console.log('Subjects:', subjects);
  const lecturers = await prisma.lecturer.findMany();
  console.log('Lecturers:', lecturers);
}
main().then(() => process.exit(0));
