export interface Agent {
  id?: number;
  name: string;
  role: 'agent' | 'staff';
  specialty?: string;
  status: 'active' | 'inactive' | 'on_leave';
  created_at?: string;
}

export interface Ailment {
  id?: number;
  name: string;
  description?: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
}

export interface Therapy {
  id?: number;
  name: string;
  description?: string;
  duration_minutes: number;
}

export interface AgentAilment {
  id?: number;
  agent_id: number;
  ailment_id: number;
  status: 'active' | 'resolved';
  created_at?: string;
}

export interface Appointment {
  id?: number;
  agent_id: number;
  staff_id: number;
  ailment_id?: number;
  therapy_id?: number;
  appointment_date: string; // ISO 8601
  status: 'scheduled' | 'completed' | 'cancelled';
  notes?: string;
  created_at?: string;
}
