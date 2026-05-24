-- Create appointments table
CREATE TABLE IF NOT EXISTS appointments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  agent_id INTEGER NOT NULL,
  staff_id INTEGER NOT NULL,
  ailment_id INTEGER,
  therapy_id INTEGER,
  appointment_date TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'completed', 'cancelled')),
  notes TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (agent_id) REFERENCES agents(id) ON DELETE CASCADE,
  FOREIGN KEY (staff_id) REFERENCES agents(id) ON DELETE SET NULL,
  FOREIGN KEY (ailment_id) REFERENCES ailments(id) ON DELETE SET NULL,
  FOREIGN KEY (therapy_id) REFERENCES therapies(id) ON DELETE SET NULL
);
