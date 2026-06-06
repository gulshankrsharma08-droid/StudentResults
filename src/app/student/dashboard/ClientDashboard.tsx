'use client';

import { useState } from 'react';

export default function ClientDashboard({ student, semesters }: any) {
  const [selectedSemester, setSelectedSemester] = useState(semesters[0]?.id || '');

  const filteredResults = student.results.filter((r: any) => r.semesterId === selectedSemester);

  const totalMarks = filteredResults.reduce((acc: number, r: any) => acc + r.marks, 0);
  const averageMarks = filteredResults.length ? Math.round(totalMarks / filteredResults.length) : 0;

  // A simple calculation for CGPA style average (using 10 point scale)
  const gpa = (averageMarks / 10).toFixed(1);

  return (
    <div className="container animate-fade-in flex-col gap-4" style={{ flex: 1, width: '100%', paddingTop: '2rem' }}>

      <div className="glass-card student-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2>Academic Results</h2>
          <p>Select a semester to view detailed breakdown.</p>
        </div>
        <select
          className="glass-input"
          style={{ width: 'auto', minWidth: '200px' }}
          value={selectedSemester}
          onChange={(e) => setSelectedSemester(e.target.value)}
        >
          {semesters.map((sem: any) => (
            <option key={sem.id} value={sem.id} style={{ color: '#000' }}>{sem.name}</option>
          ))}
        </select>
      </div>

      <div className="flex-center gap-4" style={{ flexWrap: 'wrap' }}>
        <div className="glass-card student-card flex-col flex-center" style={{ flex: '1 1 200px', padding: '2rem' }}>
          <h3 style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>Average Marks</h3>
          <div style={{ position: 'relative', width: '120px', height: '120px' }}>
            <svg viewBox="0 0 36 36" style={{ width: '100%', height: '100%' }}>
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="rgba(255, 255, 255, 0.06)"
                strokeWidth="3"
              />
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke={averageMarks >= 75 ? 'var(--success)' : averageMarks >= 50 ? 'var(--warning)' : 'var(--danger)'}
                strokeWidth="3"
                strokeDasharray={`${averageMarks}, 100`}
                className="animate-fade-in"
              />
            </svg>
            <div className="flex-center" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', fontSize: '1.5rem', fontWeight: 700 }}>
              {averageMarks}%
            </div>
          </div>
        </div>

        <div className="glass-card student-card flex-col flex-center" style={{ flex: '1 1 200px', padding: '2rem' }}>
          <h3 style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>Semester GPA</h3>
          <div style={{ fontSize: '3.5rem', fontWeight: 700, background: 'linear-gradient(to right, #4a84ccff, #c084fcff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            {gpa}
          </div>
          <p style={{ marginTop: '0.5rem' }}>Out of 10.0</p>
        </div>
      </div>

      <div className="glass-card student-card">
        <h3>Subject Breakdown</h3>
        <div style={{ overflowX: 'auto', marginTop: '1.5rem' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--glass-border)', textAlign: 'left' }}>
                <th style={{ padding: '1rem' }}>Code</th>
                <th style={{ padding: '1rem' }}>Subject</th>
                <th style={{ padding: '1rem' }}>Marks</th>
                <th style={{ padding: '1rem' }}>Grade</th>
              </tr>
            </thead>
            <tbody>
              {filteredResults.map((result: any) => (
                <tr key={result.id} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>
                  <td style={{ padding: '1rem', fontWeight: 600, color: 'var(--accent-color)' }}>{result.subject.code}</td>
                  <td style={{ padding: '1rem' }}>{result.subject.name}</td>
                  <td style={{ padding: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <span style={{ width: '30px' }}>{result.marks}</span>
                      <div style={{ flex: 1, height: '8px', background: 'rgba(255, 255, 255, 0.16)', borderRadius: '4px', overflow: 'hidden' }}>
                        <div style={{ width: `${result.marks}%`, height: '100%', background: 'var(--accent-color)', borderRadius: '4px' }}></div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '1rem', fontWeight: 700 }}>
                    <span style={{
                      padding: '0.25rem 0.5rem',
                      borderRadius: '4px',
                      background: result.grade.includes('A') ? 'rgba(16, 185, 129, 0.2)' : result.grade.includes('B') ? 'rgba(12, 77, 181, 0.2)' : 'rgba(245, 158, 11, 0.2)',
                      color: result.grade.includes('A') ? 'var(--success)' : result.grade.includes('B') ? 'var(--accent-color)' : 'var(--warning)'
                    }}>
                      {result.grade}
                    </span>
                  </td>
                </tr>
              ))}
              {filteredResults.length === 0 && (
                <tr>
                  <td colSpan={4} style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                    No results published for this semester yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
