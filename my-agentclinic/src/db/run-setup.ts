import { runMigrations } from './migrate';
import { runSeeds } from './seed';

function setup() {
  console.log('=========================================');
  console.log('⚙️ Starting AgentClinic Database Setup...');
  console.log('=========================================');
  
  try {
    runMigrations();
    runSeeds();
    console.log('=========================================');
    console.log('✨ Database setup completed successfully!');
    console.log('=========================================');
    process.exit(0);
  } catch (err) {
    console.error('=========================================');
    console.error('❌ Database setup failed!', err);
    console.error('=========================================');
    process.exit(1);
  }
}

setup();
