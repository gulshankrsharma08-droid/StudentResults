'use client';

import { useState } from 'react';

export default function LecturerResultsManager({ students, semesters, subjects }: any) {
  const [studentId, setStudentId] = useState('');
  const [semesterId, setSemesterId] = useState('');
  const [subjectId, setSubjectId] = useState('');
  const [marks, setMarks] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  const calculateGrade = (m: number) => {
    if (m >= 90) return 'A+';
    if (m >= 80) return 'A';
    if (m >= 70) return 'B';
    if (m >= 60) return 'C';
    if (m >= 50) return 'D';
    return 'F';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: '', type: '' });

    const m = parseInt(marks);
    if (isNaN(m) || m < 0 || m > 100) {
      setMessage({ text: 'Marks must be between 0 and 100', type: 'error' });
      setLoading(false);
      return;
    }

    const grade = calculateGrade(m);

    try {
      const res = await fetch('/api/lecturer/results', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentId, semesterId, subjectId, marks: m, grade }),
      });

      if (res.ok) {
        setMessage({ text: 'Result published successfully!', type: 'success' });
        setMarks(''); // Reset marks, keep selections
      } else {
        const data = await res.json();
        setMessage({ text: data.error || 'Failed to publish result', type: 'error' });
      }
    } catch (err) {
      setMessage({ text: 'An error occurred.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-card flex-col gap-2" style={{ maxWidth: '600px', margin: '0 auto', border: '1px solid rgba(168, 85, 247, 0.4)' }}>
      <h2 style={{ color: '#c084fc' }}>Manage Results</h2>
      <p style={{ marginBottom: '1rem' }}>Enter marks for your assigned subjects.</p>
      
      <form onSubmit={handleSubmit} className="flex-col gap-2">
        <div className="flex-col gap-1">
          <label>Student</label>
          <select className="glass-input" value={studentId} onChange={(e) => setStudentId(e.target.value)} required>
            <option value="">Select Student</option>
            {students.map((s: any) => (
              <option key={s.id} value={s.id} style={{ color: '#000' }}>{s.studentId} - {s.name}</option>
            ))}
          </select>
        </div>

        <div className="flex-col gap-1">
          <label>Semester</label>
          <select className="glass-input" value={semesterId} onChange={(e) => setSemesterId(e.target.value)} required>
            <option value="">Select Semester</option>
            {semesters.map((s: any) => (
              <option key={s.id} value={s.id} style={{ color: '#000' }}>{s.name}</option>
            ))}
          </select>
        </div>

        <div className="flex-col gap-1">
          <label>Subject</label>
          <select className="glass-input" value={subjectId} onChange={(e) => setSubjectId(e.target.value)} required>
            <option value="">Select Subject</option>
            {subjects.map((s: any) => (
              <option key={s.id} value={s.id} style={{ color: '#000' }}>{s.code} - {s.name}</option>
            ))}
          </select>
        </div>

        <div className="flex-col gap-1">
          <label>Marks (0-100)</label>
          <input 
            type="number" 
            min="0" 
            max="100" 
            className="glass-input" 
            value={marks} 
            onChange={(e) => setMarks(e.target.value)} 
            required 
          />
        </div>

        {message.text && (
          <div style={{ color: message.type === 'error' ? 'var(--danger)' : 'var(--success)', marginTop: '0.5rem', fontWeight: 600 }}>
            {message.text}
          </div>
        )}

        <button type="submit" className="glass-button" style={{ marginTop: '1rem', background: '#a855f7' }} disabled={loading}>
          {loading ? 'Publishing...' : 'Publish Result'}
        </button>
      </form>
    </div>
  );
}
