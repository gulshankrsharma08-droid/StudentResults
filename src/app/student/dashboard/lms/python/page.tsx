'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function PythonCoursePortal() {
  const router = useRouter();
  const [activeModule, setActiveModule] = useState(1);
  const [activeTab, setActiveTab] = useState('overview');

  const [quizAttempts, setQuizAttempts] = useState<any[]>([]);
  const [quizActive, setQuizActive] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [quizSubmitting, setQuizSubmitting] = useState(false);
  const [lastResult, setLastResult] = useState<{score: number, total: number} | null>(null);

  useEffect(() => {
    if (activeTab === 'quiz') {
      fetch('/api/student/quiz-attempts?topic=Python')
        .then(res => res.json())
        .then(data => {
          if (Array.isArray(data)) setQuizAttempts(data);
        });
    }
  }, [activeTab]);

  const quizQuestions = [
    { question: "What is the output of print(2 ** 3)?", options: ["6", "8", "9", "12"], answer: 1 },
    { question: "Which of the following is a mutable data type in Python?", options: ["Tuple", "String", "List", "Integer"], answer: 2 },
    { question: "How do you start a function definition in Python?", options: ["function myFunc():", "def myFunc():", "create myFunc():", "fn myFunc():"], answer: 1 },
    { question: "Which keyword is used for exception handling?", options: ["try", "catch", "except", "Both A and C"], answer: 3 },
    { question: "What is the result of 10 // 3?", options: ["3.33", "3", "4", "1"], answer: 1 },
    { question: "Which method is used to add an element to a list?", options: ["add()", "insert()", "append()", "extend()"], answer: 2 },
    { question: "What does len('Hello') return?", options: ["4", "5", "6", "Error"], answer: 1 },
    { question: "Which data structure uses key-value pairs?", options: ["List", "Tuple", "Dictionary", "Set"], answer: 2 },
    { question: "What is the correct way to import a module?", options: ["include math", "import math", "require math", "using math"], answer: 1 },
    { question: "What is the output of bool('')?", options: ["True", "False", "None", "Error"], answer: 1 },
    { question: "Which of these is not a core Python data type?", options: ["List", "Dictionary", "Tuple", "Class"], answer: 3 },
    { question: "How do you create a single-line comment in Python?", options: ["// comment", "/* comment */", "# comment", "<!-- comment -->"], answer: 2 },
    { question: "What does the 'pass' statement do?", options: ["Skips to the next loop iteration", "Ends the program", "Does nothing", "Returns from a function"], answer: 2 },
    { question: "Which method is used to remove whitespace from both ends of a string?", options: ["strip()", "trim()", "clean()", "remove()"], answer: 0 },
    { question: "What is the output of type([1, 2, 3])?", options: ["<class 'array'>", "<class 'tuple'>", "<class 'list'>", "<class 'set'>"], answer: 2 },
    { question: "Which of the following is an immutable data type?", options: ["List", "Dictionary", "Set", "Tuple"], answer: 3 },
    { question: "What is the output of 'a' + 'b'?", options: ["'ab'", "'a b'", "Error", "None"], answer: 0 },
    { question: "What does the range(5) function generate?", options: ["0, 1, 2, 3, 4, 5", "1, 2, 3, 4, 5", "0, 1, 2, 3, 4", "1, 2, 3, 4"], answer: 2 },
    { question: "How do you declare a dictionary?", options: ["{}", "[]", "()", "<>"], answer: 0 },
    { question: "Which operator is used for string repetition?", options: ["+", "*", "^", "%"], answer: 1 },
    { question: "What is the output of 3 == '3'?", options: ["True", "False", "None", "Error"], answer: 1 },
    { question: "Which function converts a string to an integer?", options: ["str()", "int()", "float()", "convert()"], answer: 1 },
    { question: "How do you check if a key exists in a dictionary?", options: ["key in dict", "dict.has(key)", "dict.contains(key)", "exists(key, dict)"], answer: 0 },
    { question: "What is a lambda function?", options: ["A multi-line function", "An anonymous function", "A built-in function", "A recursive function"], answer: 1 },
    { question: "Which keyword is used to return a value from a function?", options: ["yield", "return", "output", "send"], answer: 1 }
  ];

  const handleAnswer = (selectedIndex: number) => {
    if (selectedIndex === quizQuestions[currentQuestionIndex].answer) {
      setScore(s => s + 1);
    }
    
    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex(i => i + 1);
    } else {
      submitQuiz(score + (selectedIndex === quizQuestions[currentQuestionIndex].answer ? 1 : 0));
    }
  };

  const submitQuiz = async (finalScore: number) => {
    setQuizSubmitting(true);
    try {
      await fetch('/api/student/quiz-attempts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: 'Python', score: finalScore, totalQuestions: quizQuestions.length })
      });
      // refresh attempts
      const res = await fetch('/api/student/quiz-attempts?topic=Python');
      const data = await res.json();
      if (Array.isArray(data)) setQuizAttempts(data);
      setLastResult({ score: finalScore, total: quizQuestions.length });
    } catch (e) {
      console.error(e);
    } finally {
      setQuizSubmitting(false);
      setScore(0);
      setCurrentQuestionIndex(0);
    }
  };

  const modules = [
    { id: 1, title: 'Introduction to Python', duration: '45 mins', completed: true, videoUrl: 'https://www.youtube.com/embed/rfscVS0vtbw?start=0' },
    { id: 2, title: 'Variables & Data Types', duration: '1.2 hours', completed: true, videoUrl: 'https://www.youtube.com/embed/rfscVS0vtbw?start=360' },
    { id: 3, title: 'Control Flow (If/Else)', duration: '2 hours', completed: false, videoUrl: 'https://www.youtube.com/embed/rfscVS0vtbw?start=1200' },
    { id: 4, title: 'Functions & Modules', duration: '1.5 hours', completed: false, videoUrl: 'https://www.youtube.com/embed/rfscVS0vtbw?start=3000' },
    { id: 5, title: 'Object-Oriented Programming', duration: '3 hours', completed: false, videoUrl: 'https://www.youtube.com/embed/rfscVS0vtbw?start=7200' },
    { id: 6, title: 'File Handling & Exceptions', duration: '1.5 hours', completed: false, videoUrl: 'https://www.youtube.com/embed/rfscVS0vtbw?start=10000' },
  ];

  const currentModule = modules.find(m => m.id === activeModule);

  return (
    <div className="container animate-fade-in flex-col gap-4" style={{ flex: 1, width: '100%', paddingTop: '1rem', maxWidth: '1400px' }}>
      {/* Top Navigation / Header */}
      <div className="glass-card student-card flex-center" style={{ justifyContent: 'space-between', padding: '1.5rem 2rem', marginBottom: '1rem', background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.1) 0%, rgba(147, 51, 234, 0.1) 100%)', border: '1px solid rgba(147, 51, 234, 0.3)' }}>
        <div className="flex-center gap-4">
          <button 
            onClick={() => router.push('/student/dashboard/lms')}
            className="glass-button"
            style={{ padding: '0.5rem 1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', boxShadow: 'none' }}
          >
            ← Back
          </button>
          <div>
            <h1 style={{ fontSize: '1.8rem', marginBottom: '0.2rem', paddingBottom: 0, background: 'linear-gradient(to right, #60a5fa, #c084fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Python Masterclass
            </h1>
            <p style={{ fontSize: '0.95rem', margin: 0, color: '#94a3b8' }}>Beginner to Advanced • 40% Complete</p>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: '250px', height: '10px', background: 'rgba(0,0,0,0.3)', borderRadius: '5px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)' }}>
            <div style={{ width: '40%', height: '100%', background: 'linear-gradient(to right, #3b82f6, #8b5cf6)', borderRadius: '5px' }}></div>
          </div>
          <span style={{ fontWeight: 'bold', fontSize: '1.1rem', color: '#f8fafc' }}>40%</span>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
        
        {/* Main Content Area (Video Player & Tabs) */}
        <div className="flex-col gap-4" style={{ flex: '1 1 700px' }}>
          {/* Video Player */}
          <div className="glass-card student-card" style={{ padding: 0, overflow: 'hidden', position: 'relative', aspectRatio: '16/9', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0a0a0a', border: '1px solid rgba(59, 130, 246, 0.3)', boxShadow: '0 20px 50px rgba(0,0,0,0.5)' }}>
            {currentModule?.videoUrl ? (
              <iframe 
                width="100%" 
                height="100%" 
                src={currentModule.videoUrl} 
                title="FreeCodeCamp Python Course" 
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
              {['Overview', 'Q&A', 'Notes', 'Resources', 'Quiz'].map(tab => (
                <div 
                  key={tab}
                  onClick={() => setActiveTab(tab.toLowerCase())}
                  style={{ 
                    padding: '1rem 0', 
                    cursor: 'pointer',
                    fontWeight: activeTab === tab.toLowerCase() ? '600' : '500',
                    color: activeTab === tab.toLowerCase() ? '#fff' : '#64748b',
                    borderBottom: activeTab === tab.toLowerCase() ? '3px solid #3b82f6' : '3px solid transparent',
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
                  <p style={{ fontSize: '1.05rem', color: '#cbd5e1' }}>In this module, you'll learn the core concepts of Python. We will cover the syntax, basic structures, and best practices used by industry professionals.</p>
                  <p style={{ fontSize: '1.05rem', color: '#cbd5e1' }}>By the end of this lesson, you will be able to write basic scripts, understand how Python executes code, and build your first mini-project.</p>
                  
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
                        <div style={{ fontWeight: 'bold', color: '#f8fafc' }}>Beginner</div>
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
                      <span style={{ color: '#64748b', fontSize: '0.8rem' }}>2 days ago</span>
                    </div>
                    <p style={{ fontWeight: '600', marginBottom: '0.5rem', color: '#e2e8f0' }}>How do I install Python?</p>
                    <p style={{ fontSize: '0.95rem', color: '#cbd5e1' }}>You can download it from python.org and run the installer. Make sure to check "Add Python to PATH" during installation.</p>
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
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.2rem', background: 'rgba(59, 130, 246, 0.05)', borderRadius: '12px', border: '1px solid rgba(59, 130, 246, 0.2)', transition: 'all 0.2s', cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(59, 130, 246, 0.1)'} onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(59, 130, 246, 0.05)'}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div style={{ fontSize: '1.8rem' }}>📄</div>
                      <div>
                        <div style={{ fontWeight: '600', color: '#e2e8f0' }}>Lesson Slides</div>
                        <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>PDF Document • 2.4 MB</div>
                      </div>
                    </div>
                    <button className="glass-button" style={{ background: 'transparent', border: '1px solid rgba(59,130,246,0.5)', color: '#60a5fa', boxShadow: 'none' }}>Download</button>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.2rem', background: 'rgba(59, 130, 246, 0.05)', borderRadius: '12px', border: '1px solid rgba(59, 130, 246, 0.2)', transition: 'all 0.2s', cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(59, 130, 246, 0.1)'} onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(59, 130, 246, 0.05)'}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div style={{ fontSize: '1.8rem' }}>💻</div>
                      <div>
                        <div style={{ fontWeight: '600', color: '#e2e8f0' }}>Source Code</div>
                        <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>ZIP Archive • 150 KB</div>
                      </div>
                    </div>
                    <button className="glass-button" style={{ background: 'transparent', border: '1px solid rgba(59,130,246,0.5)', color: '#60a5fa', boxShadow: 'none' }}>Download</button>
                  </div>
                </div>
              )}
              {activeTab === 'quiz' && (
                <div className="animate-fade-in flex-col gap-4">
                  {!quizActive ? (
                    <>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <div>
                          <h3 style={{ color: '#e2e8f0', fontSize: '1.3rem', margin: 0 }}>Python Mastery Quiz</h3>
                          <p style={{ color: '#94a3b8', margin: 0, marginTop: '0.2rem' }}>Test your knowledge and track your progress.</p>
                        </div>
                        <button className="glass-button" onClick={() => setQuizActive(true)} style={{ background: 'rgba(16, 185, 129, 0.2)', border: '1px solid #10b981', color: '#10b981' }}>
                          Start New Quiz
                        </button>
                      </div>
                      
                      {quizAttempts.length > 0 ? (
                        <div className="flex-col gap-3">
                          <h4 style={{ color: '#cbd5e1', marginBottom: '0.5rem' }}>Previous Attempts ({quizAttempts.length})</h4>
                          {quizAttempts.map((attempt, idx) => (
                            <div key={attempt.id || idx} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>
                              <div>
                                <span style={{ color: '#94a3b8', fontSize: '0.9rem' }}>{new Date(attempt.attemptedAt).toLocaleString()}</span>
                              </div>
                              <div style={{ fontWeight: 'bold', color: attempt.score === attempt.totalQuestions ? '#10b981' : '#fbbf24' }}>
                                Score: {attempt.score} / {attempt.totalQuestions}
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div style={{ textAlign: 'center', padding: '2rem', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
                          <p style={{ color: '#64748b' }}>No quiz attempts yet. Start a quiz to test your skills!</p>
                        </div>
                      )}
                    </>
                  ) : lastResult ? (
                    <div style={{ textAlign: 'center', padding: '3rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}>
                      <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: '#10b981' }}>Quiz Completed!</h2>
                      <p style={{ fontSize: '1.2rem', marginBottom: '2rem', color: '#f8fafc' }}>
                        Your Score: <span style={{ fontWeight: 'bold', fontSize: '1.8rem', color: lastResult.score === lastResult.total ? '#10b981' : '#fbbf24' }}>{lastResult.score} / {lastResult.total}</span>
                      </p>
                      <button 
                        className="glass-button" 
                        onClick={() => { setLastResult(null); setQuizActive(false); }}
                        style={{ padding: '0.8rem 2rem', fontSize: '1.1rem' }}
                      >
                        Back to Attempts
                      </button>
                    </div>
                  ) : (
                    <div className="flex-col gap-4">
                      {quizSubmitting ? (
                        <div style={{ textAlign: 'center', padding: '3rem' }}>Submitting your answers...</div>
                      ) : (
                        <>
                          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#94a3b8', fontSize: '0.95rem', marginBottom: '1rem', background: 'rgba(255,255,255,0.05)', padding: '0.8rem 1rem', borderRadius: '8px' }}>
                            <div>
                              <span style={{ color: '#f8fafc', fontWeight: 'bold' }}>Question {currentQuestionIndex + 1}</span> of {quizQuestions.length}
                            </div>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                              <span style={{ color: '#10b981' }}>✓ Attended: {currentQuestionIndex}</span>
                              <span style={{ color: '#fbbf24' }}>⏳ Left: {quizQuestions.length - currentQuestionIndex}</span>
                            </div>
                          </div>
                          <h3 style={{ color: '#f8fafc', fontSize: '1.2rem', marginBottom: '1.5rem', lineHeight: '1.5' }}>
                            {quizQuestions[currentQuestionIndex].question}
                          </h3>
                          <div className="flex-col gap-3">
                            {quizQuestions[currentQuestionIndex].options.map((opt, oIdx) => (
                              <button 
                                key={oIdx}
                                className="glass-button"
                                style={{ textAlign: 'left', padding: '1rem 1.5rem', justifyContent: 'flex-start', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)' }}
                                onClick={() => handleAnswer(oIdx)}
                              >
                                <span style={{ marginRight: '1rem', color: '#60a5fa', fontWeight: 'bold' }}>{String.fromCharCode(65 + oIdx)}.</span> {opt}
                              </button>
                            ))}
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar (Syllabus) */}
        <div className="glass-card student-card flex-col" style={{ flex: '1 1 350px', padding: '0', overflow: 'hidden', background: 'rgba(15, 23, 42, 0.7)' }}>
          <div style={{ padding: '1.5rem 1.5rem 1rem', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
            <h3 style={{ margin: 0, fontSize: '1.3rem', color: '#f8fafc' }}>Course Curriculum</h3>
            <p style={{ margin: 0, marginTop: '0.5rem', fontSize: '0.9rem', color: '#94a3b8' }}>6 modules • 9.7 hours total</p>
          </div>
          
          <div className="flex-col" style={{ padding: '1rem', maxHeight: '750px', overflowY: 'auto' }}>
            {modules.map((mod, index) => (
              <div 
                key={mod.id}
                onClick={() => setActiveModule(mod.id)}
                style={{ 
                  padding: '1.2rem 1rem', 
                  borderRadius: '12px',
                  background: activeModule === mod.id ? 'linear-gradient(90deg, rgba(59, 130, 246, 0.15), rgba(59, 130, 246, 0.05))' : 'transparent',
                  border: activeModule === mod.id ? '1px solid rgba(59, 130, 246, 0.3)' : '1px solid transparent',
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
                  <div style={{ position: 'absolute', left: '-1px', top: '10%', bottom: '10%', width: '4px', background: '#3b82f6', borderRadius: '4px' }}></div>
                )}
                
                <div style={{ 
                  width: '36px', height: '36px', 
                  borderRadius: '50%', 
                  background: mod.completed ? 'rgba(16, 185, 129, 0.2)' : (activeModule === mod.id ? 'rgba(59, 130, 246, 0.2)' : 'rgba(255,255,255,0.05)'),
                  border: mod.completed ? '1px solid #10b981' : (activeModule === mod.id ? '1px solid #3b82f6' : '1px solid rgba(255,255,255,0.1)'),
                  color: mod.completed ? '#10b981' : (activeModule === mod.id ? '#60a5fa' : '#94a3b8'),
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.9rem', fontWeight: 'bold',
                  boxShadow: activeModule === mod.id ? '0 0 15px rgba(59, 130, 246, 0.3)' : 'none'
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
