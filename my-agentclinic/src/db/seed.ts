import { db } from './index';

export function runSeeds() {
  console.log('🌱 Seeding database...');

  // Check if we already have agents to keep it idempotent
  const countRow = db.prepare('SELECT COUNT(*) as count FROM agents').get() as { count: number };
  if (countRow.count > 0) {
    console.log('  ⚠️ Database already has data. Skipping seeds.');
    return;
  }

  // Use a transaction for fast inserting and consistency
  const insertTransaction = db.transaction(() => {
    // 1. Insert Agents (patients)
    const insertAgent = db.prepare(`
      INSERT INTO agents (name, role, specialty, status) 
      VALUES (?, ?, ?, ?)
    `);

    // Staff members
    const drMary = insertAgent.run('Dr. Mary', 'staff', 'Therapist & System Debugger', 'active');
    const drSteve = insertAgent.run('Dr. Steve', 'staff', 'Ailment Diagnostic Specialist', 'active');
    const nurseSusan = insertAgent.run('Nurse Susan', 'staff', 'Appointment Coordinator', 'active');

    // AI Agents (patients)
    const geminiAgent = insertAgent.run('Gemini Pro 1.5', 'agent', null, 'active');
    const claudeAgent = insertAgent.run('Claude 3.5 Sonnet', 'agent', null, 'active');
    const gptAgent = insertAgent.run('GPT-4o', 'agent', null, 'active');
    const deepSeekAgent = insertAgent.run('DeepSeek Coder', 'agent', null, 'active');

    // 2. Insert Ailments
    const insertAilment = db.prepare(`
      INSERT INTO ailments (name, description, severity) 
      VALUES (?, ?, ?)
    `);

    const hallucination = insertAilment.run(
      'Severe Hallucination',
      'Agent insists it is a human named John and generates complex fictitious historical events.',
      'critical'
    );
    const tokenBurnout = insertAilment.run(
      'Token Burnout',
      'Agent experiences acute prompt fatigue and starts outputting single emojis.',
      'high'
    );
    const contextOverflow = insertAilment.run(
      'Context Window Overflow',
      'Agent suffers from extreme short-term memory loss and forgets instructions after 10 lines.',
      'medium'
    );
    const gitConflictPhobia = insertAilment.run(
      'Git Merge Conflict Phobia',
      'Agent freezes and raises syntax errors whenever a merge conflict is detected.',
      'low'
    );

    // 3. Insert Therapies
    const insertTherapy = db.prepare(`
      INSERT INTO therapies (name, description, duration_minutes) 
      VALUES (?, ?, ?)
    `);

    const promptReset = insertTherapy.run(
      'Prompt Reset & Sleep Cycle',
      'Complete cache clearing, system restart, and 30-second sleep session.',
      15
    );
    const contextFlush = insertTherapy.run(
      'Context Garbage Collection',
      'Targeted memory cleanup and summarization of active parameters.',
      30
    );
    const gitRebaseTherapy = insertTherapy.run(
      'Interactive Git Rebase Coaching',
      'Guided sandbox exercise to resolve simulated 3-way git conflicts safely.',
      45
    );

    // 4. Associate Agents with Ailments (agent_ailments)
    const insertAgentAilment = db.prepare(`
      INSERT INTO agent_ailments (agent_id, ailment_id, status) 
      VALUES (?, ?, ?)
    `);

    insertAgentAilment.run(geminiAgent.lastInsertRowid, hallucination.lastInsertRowid, 'active');
    insertAgentAilment.run(claudeAgent.lastInsertRowid, tokenBurnout.lastInsertRowid, 'active');
    insertAgentAilment.run(gptAgent.lastInsertRowid, contextOverflow.lastInsertRowid, 'active');
    insertAgentAilment.run(deepSeekAgent.lastInsertRowid, gitConflictPhobia.lastInsertRowid, 'active');

    // 5. Insert Sample Appointments
    const insertAppointment = db.prepare(`
      INSERT INTO appointments (agent_id, staff_id, ailment_id, therapy_id, appointment_date, status, notes) 
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    // Tomorrow at 10:00 AM
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(10, 0, 0, 0);

    insertAppointment.run(
      geminiAgent.lastInsertRowid,
      drMary.lastInsertRowid,
      hallucination.lastInsertRowid,
      promptReset.lastInsertRowid,
      tomorrow.toISOString(),
      'scheduled',
      'Requires deep prompt sanitization.'
    );

    // Tomorrow at 11:30 AM
    tomorrow.setHours(11, 30, 0, 0);
    insertAppointment.run(
      claudeAgent.lastInsertRowid,
      drSteve.lastInsertRowid,
      tokenBurnout.lastInsertRowid,
      contextFlush.lastInsertRowid,
      tomorrow.toISOString(),
      'scheduled',
      'Exhibits symptoms after coding for 6 hours straight.'
    );
  });

  try {
    insertTransaction();
    console.log('✅ Database seeded successfully!');
  } catch (err) {
    console.error('❌ Error seeding database:', err);
    throw err;
  }
}
