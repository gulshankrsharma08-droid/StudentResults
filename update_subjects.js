const { PrismaClient } = require('@prisma/client');
const { PrismaBetterSqlite3 } = require('@prisma/adapter-better-sqlite3');
const Database = require('better-sqlite3');

const adapter = new PrismaBetterSqlite3({ url: 'file:./dev.db' });
const prisma = new PrismaClient({ adapter });

async function main() {
  try {
    await prisma.subject.updateMany({
      where: { code: 'CS102' },
      data: { code: 'PY101' }
    });
    console.log('Updated Python code to PY101');
    
    await prisma.subject.updateMany({
      where: { code: 'CS201' },
      data: { code: 'DSA101' }
    });
    console.log('Updated DSA code to DSA101');
  } catch(e) {
    console.log('Error updating subjects:', e);
  }
}
main().then(() => process.exit(0));
