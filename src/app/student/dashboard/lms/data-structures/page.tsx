'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function DataStructuresCoursePortal() {
  const router = useRouter();
  const [activeModule, setActiveModule] = useState(1);
  const [activeTab, setActiveTab] = useState('overview');

  const modules = [
    { id: 1, title: 'Introduction to Data Structures & Arrays', duration: '1 hour', completed: true, videoUrl: 'https://www.youtube.com/embed/RBSGKlAvoiM?start=0' },
    { id: 2, title: 'Linked Lists', duration: '1.5 hours', completed: false, videoUrl: 'https://www.youtube.com/embed/RBSGKlAvoiM?start=3600' },
    { id: 3, title: 'Stacks & Queues', duration: '1 hour', completed: false, videoUrl: 'https://www.youtube.com/embed/RBSGKlAvoiM?start=9000' },
    { id: 4, title: 'Trees & Binary Search Trees', duration: '2 hours', completed: false, videoUrl: 'https://www.youtube.com/embed/RBSGKlAvoiM?start=12600' },
    { id: 5, title: 'Graphs & Searching Algorithms', duration: '2.5 hours', completed: false, videoUrl: 'https://www.youtube.com/embed/RBSGKlAvoiM?start=19800' },
    { id: 6, title: 'Hash Tables & Hash Maps', duration: '1.5 hours', completed: false, videoUrl: 'https://www.youtube.com/embed/RBSGKlAvoiM?start=28800' },
  ];

  const currentModule = modules.find(m => m.id === activeModule);

  return (
    <div className="container animate-fade-in flex-col gap-4" style={{ flex: 1, width: '100%', paddingTop: '1rem', maxWidth: '1400px' }}>
      {/* Top Navigation / Header */}
      <div className="glass-card student-card flex-center" style={{ justifyContent: 'space-between', padding: '1.5rem 2rem', marginBottom: '1rem', background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(37, 99, 235, 0.1) 100%)', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
        <div className="flex-center gap-4">
          <button 
            onClick={() => router.push('/student/dashboard/lms')}
            className="glass-button"
            style={{ padding: '0.5rem 1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', boxShadow: 'none' }}
          >
            ← Back
          </button>
          <div>
            <h1 style={{ fontSize: '1.8rem', marginBottom: '0.2rem', paddingBottom: 0, background: 'linear-gradient(to right, #34d399, #3b82f6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Data Structures Masterclass
            </h1>
            <p style={{ fontSize: '0.95rem', margin: 0, color: '#94a3b8' }}>Beginner to Advanced • 15% Complete</p>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: '250px', height: '10px', background: 'rgba(0,0,0,0.3)', borderRadius: '5px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)' }}>
            <div style={{ width: '15%', height: '100%', background: 'linear-gradient(to right, #10b981, #3b82f6)', borderRadius: '5px' }}></div>
          </div>
          <span style={{ fontWeight: 'bold', fontSize: '1.1rem', color: '#f8fafc' }}>15%</span>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
        
        {/* Main Content Area (Video Player & Tabs) */}
        <div className="flex-col gap-4" style={{ flex: '1 1 700px' }}>
          {/* Video Player */}
          <div className="glass-card student-card" style={{ padding: 0, overflow: 'hidden', position: 'relative', aspectRatio: '16/9', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0a0a0a', border: '1px solid rgba(16, 185, 129, 0.3)', boxShadow: '0 20px 50px rgba(0,0,0,0.5)' }}>
            {currentModule?.videoUrl ? (
              <iframe 
                width="100%" 
                height="100%" 
                src={currentModule.videoUrl} 
                title="Data Structures Course" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                allowFullScreen
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
              ></iframe>
            ) : (
              <div style={{ color: 'white' }}>Video not available</div>
            )}
          </div>

          {/* Content Tabs */}
          <div className="glass-card student-card" style={{ padding: '1.5rem 2.5rem', background: 'rgba(15, 23, 42, 0.6)' }}>
            <div style={{ display: 'flex', gap: '3rem', borderBottom: '1px solid rgba(255,255,255,0.05)', marginBottom: '2rem' }}>
              {['Overview', 'Q&A', 'Notes', 'Resources'].map(tab => (
                <div 
                  key={tab}
                  onClick={() => setActiveTab(tab.toLowerCase())}
                  style={{ 
                    padding: '1rem 0', 
                    cursor: 'pointer',
                    fontWeight: activeTab === tab.toLowerCase() ? '600' : '500',
                    color: activeTab === tab.toLowerCase() ? '#fff' : '#64748b',
                    borderBottom: activeTab === tab.toLowerCase() ? '3px solid #10b981' : '3px solid transparent',
                    transition: 'all 0.3s ease',
                    position: 'relative',
                    top: '1px'
                  }}
                >
                  {tab}
                </div>
              ))}
            </div>

            <div style={{ minHeight: '250px' }}>
              {activeTab === 'overview' && (
                <div className="animate-fade-in flex-col gap-2">
                  <h3 style={{ color: '#e2e8f0', fontSize: '1.3rem' }}>About this module</h3>
                  <p style={{ fontSize: '1.05rem', color: '#cbd5e1' }}>In this module, you'll learn the core concepts of Data Structures. We will cover {currentModule?.title.toLowerCase()} and the fundamental algorithms used to manipulate them.</p>
                  <p style={{ fontSize: '1.05rem', color: '#cbd5e1' }}>By the end of this lesson, you will be able to write basic implementations, understand their time and space complexity, and know when to apply them.</p>
                  
                  <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                    <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem 1.5rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <span style={{ fontSize: '1.5rem' }}>⏱️</span>
                      <div>
                        <div style={{ fontSize: '0.8rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '1px' }}>Duration</div>
                        <div style={{ fontWeight: 'bold', color: '#f8fafc' }}>{currentModule?.duration}</div>
                      </div>
                    </div>
                    <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem 1.5rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <span style={{ fontSize: '1.5rem' }}>🎯</span>
                      <div>
                        <div style={{ fontSize: '0.8rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '1px' }}>Difficulty</div>
                        <div style={{ fontWeight: 'bold', color: '#f8fafc' }}>Intermediate</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {activeTab === 'q&a' && (
                <div className="animate-fade-in flex-col gap-4">
                  <div style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '0.5rem' }}>
                      <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: 'linear-gradient(45deg, #f59e0b, #ef4444)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '0.8rem' }}>JD</div>
                      <p style={{ fontWeight: 'bold', margin: 0 }}>John Doe</p>
                      <span style={{ color: '#64748b', fontSize: '0.8rem' }}>1 day ago</span>
                    </div>
                    <p style={{ fontWeight: '600', marginBottom: '0.5rem', color: '#e2e8f0' }}>What is the time complexity of an array insertion?</p>
                    <p style={{ fontSize: '0.95rem', color: '#cbd5e1' }}>Inserting at the end is O(1) amortized, but inserting at the beginning or middle is O(n) because you have to shift elements.</p>
                  </div>
                  <div style={{ position: 'relative', marginTop: '1rem' }}>
                    <input type="text" className="glass-input" placeholder="Ask a new question..." style={{ padding: '1rem', paddingRight: '100px' }} />
                    <button className="glass-button" style={{ position: 'absolute', right: '8px', top: '8px', bottom: '8px', padding: '0 1.5rem' }}>Ask</button>
                  </div>
                </div>
              )}
              {activeTab === 'notes' && (
                <div className="animate-fade-in flex-col gap-3">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h4 style={{ color: '#94a3b8', fontWeight: 'normal', margin: 0 }}>Private notes for {currentModule?.title}</h4>
                    <button className="glass-button" style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }}>Save Notes</button>
                  </div>
                  <textarea className="glass-input" rows={8} placeholder="Type your personal notes here... Markdown is supported." style={{ resize: 'vertical', padding: '1.5rem', fontSize: '1rem', background: 'rgba(0,0,0,0.2)' }}></textarea>
                </div>
              )}
              {activeTab === 'resources' && (
                <div className="animate-fade-in flex-col gap-3">
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.2rem', background: 'rgba(16, 185, 129, 0.05)', borderRadius: '12px', border: '1px solid rgba(16, 185, 129, 0.2)', transition: 'all 0.2s', cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(16, 185, 129, 0.1)'} onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(16, 185, 129, 0.05)'}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div style={{ fontSize: '1.8rem' }}>📄</div>
                      <div>
                        <div style={{ fontWeight: '600', color: '#e2e8f0' }}>Lesson Slides</div>
                        <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>PDF Document • 3.1 MB</div>
                      </div>
                    </div>
                    <button className="glass-button" style={{ background: 'transparent', border: '1px solid rgba(16, 185, 129, 0.5)', color: '#34d399', boxShadow: 'none' }}>Download</button>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.2rem', background: 'rgba(16, 185, 129, 0.05)', borderRadius: '12px', border: '1px solid rgba(16, 185, 129, 0.2)', transition: 'all 0.2s', cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(16, 185, 129, 0.1)'} onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(16, 185, 129, 0.05)'}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div style={{ fontSize: '1.8rem' }}>💻</div>
                      <div>
                        <div style={{ fontWeight: '600', color: '#e2e8f0' }}>Code Examples</div>
                        <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>ZIP Archive • 200 KB</div>
                      </div>
                    </div>
                    <button className="glass-button" style={{ background: 'transparent', border: '1px solid rgba(16, 185, 129, 0.5)', color: '#34d399', boxShadow: 'none' }}>Download</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar (Syllabus) */}
        <div className="glass-card student-card flex-col" style={{ flex: '1 1 350px', padding: '0', overflow: 'hidden', background: 'rgba(15, 23, 42, 0.7)' }}>
          <div style={{ padding: '1.5rem 1.5rem 1rem', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
            <h3 style={{ margin: 0, fontSize: '1.3rem', color: '#f8fafc' }}>Course Curriculum</h3>
            <p style={{ margin: 0, marginTop: '0.5rem', fontSize: '0.9rem', color: '#94a3b8' }}>6 modules • 9.5 hours total</p>
          </div>
          
          <div className="flex-col" style={{ padding: '1rem', maxHeight: '750px', overflowY: 'auto' }}>
            {modules.map((mod, index) => (
              <div 
                key={mod.id}
                onClick={() => setActiveModule(mod.id)}
                style={{ 
                  padding: '1.2rem 1rem', 
                  borderRadius: '12px',
                  background: activeModule === mod.id ? 'linear-gradient(90deg, rgba(16, 185, 129, 0.15), rgba(16, 185, 129, 0.05))' : 'transparent',
                  border: activeModule === mod.id ? '1px solid rgba(16, 185, 129, 0.3)' : '1px solid transparent',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '1.2rem',
                  marginBottom: '0.5rem',
                  position: 'relative'
                }}
                onMouseEnter={(e) => { if (activeModule !== mod.id) e.currentTarget.style.background = 'rgba(255,255,255,0.02)' }}
                onMouseLeave={(e) => { if (activeModule !== mod.id) e.currentTarget.style.background = 'transparent' }}
              >
                {activeModule === mod.id && (
                  <div style={{ position: 'absolute', left: '-1px', top: '10%', bottom: '10%', width: '4px', background: '#10b981', borderRadius: '4px' }}></div>
                )}
                
                <div style={{ 
                  width: '36px', height: '36px', 
                  borderRadius: '50%', 
                  background: mod.completed ? 'rgba(16, 185, 129, 0.2)' : (activeModule === mod.id ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255,255,255,0.05)'),
                  border: mod.completed ? '1px solid #10b981' : (activeModule === mod.id ? '1px solid #10b981' : '1px solid rgba(255,255,255,0.1)'),
                  color: mod.completed ? '#10b981' : (activeModule === mod.id ? '#34d399' : '#94a3b8'),
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.9rem', fontWeight: 'bold',
                  boxShadow: activeModule === mod.id ? '0 0 15px rgba(16, 185, 129, 0.3)' : 'none'
                }}>
                  {mod.completed ? '✓' : index + 1}
                </div>
                
                <div style={{ flex: 1 }}>
                  <h4 style={{ margin: 0, fontSize: '1.05rem', color: activeModule === mod.id ? '#f8fafc' : '#cbd5e1', fontWeight: activeModule === mod.id ? '600' : '400', lineHeight: '1.4' }}>{mod.title}</h4>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem', fontSize: '0.85rem', color: activeModule === mod.id ? '#94a3b8' : '#64748b' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                      Video
                    </span>
                    <span>•</span>
                    <span>{mod.duration}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
