import { createApp } from './app.js';
import { config } from './config.js';
import { connectDB } from './db.js';
import { seedIfEmpty } from './seed.js';

async function main() {
  await connectDB();
  console.log('MongoDB connected');
  await seedIfEmpty();
  const app = createApp();
  app.listen(config.port, () => console.log(`Qanoon Asaan API listening on http://localhost:${config.port}`));
}

main().catch((err) => {
  console.error('Failed to start server:', err.message);
  process.exit(1);
});
