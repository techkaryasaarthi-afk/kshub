import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const target = process.argv[2] || 'sqlite';
const schemaPath = path.join(__dirname, '../prisma/schema.prisma');

if (!fs.existsSync(schemaPath)) {
  console.error('schema.prisma not found at:', schemaPath);
  process.exit(1);
}

let content = fs.readFileSync(schemaPath, 'utf8');

if (target.toLowerCase() === 'postgres' || target.toLowerCase() === 'postgresql') {
  content = content.replace(/provider\s*=\s*"sqlite"/, 'provider = "postgresql"');
  fs.writeFileSync(schemaPath, content, 'utf8');
  console.log('✅ Prisma schema switched to: POSTGRESQL');
  console.log('👉 Make sure DATABASE_URL in backend/.env is set to your PostgreSQL connection string, e.g.:');
  console.log('   DATABASE_URL="postgresql://postgres:password@localhost:5432/kshub?schema=public"');
  console.log('👉 Then run: npm run prisma:push --prefix backend && npm run prisma:seed --prefix backend');
} else if (target.toLowerCase() === 'sqlite') {
  content = content.replace(/provider\s*=\s*"postgresql"/, 'provider = "sqlite"');
  fs.writeFileSync(schemaPath, content, 'utf8');
  console.log('✅ Prisma schema switched to: SQLITE');
  console.log('👉 DATABASE_URL in backend/.env: "file:./dev.db"');
} else {
  console.log('Usage: node scripts/switch-db.js [postgres|sqlite]');
}
