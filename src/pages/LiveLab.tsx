import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { DEMO_COURSES } from '../data/courses';
import { useAuth } from '../context/AuthContext';
import { Terminal, CheckCircle, XCircle, ArrowRight, Award, PlayCircle } from 'lucide-react';

export default function LiveLab() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { user, submitLabScore } = useAuth();
  
  const course = DEMO_COURSES.find(c => c.id === courseId);
  const lab = course?.lab;

  const [code, setCode] = useState(lab?.initialCode || '');
  const [status, setStatus] = useState<'idle' | 'evaluating' | 'success' | 'failed'>('idle');
  const [score, setScore] = useState<number | null>(null);

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!course || !lab) return <div>Lab not found</div>;

  const handleRunCode = () => {
    setStatus('evaluating');
    
    // Simulate API call/evaluation delay
    setTimeout(() => {
      let passed = false;
      if (lab.validationRegex) {
        passed = lab.validationRegex.test(code);
      } else {
        // Fallback simple validation
        passed = code.length > lab.initialCode.length + 10;
      }

      const finalScore = passed ? Math.floor(Math.random() * 11) + 90 : Math.floor(Math.random() * 30) + 30; // 90-100 for pass, 30-60 for fail
      
      setScore(finalScore);
      setStatus(passed ? 'success' : 'failed');
      
      if (passed) {
        submitLabScore(course.id, finalScore);
      }
    }, 1500);
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-3 text-sm font-medium text-primary mb-2">
          <Terminal className="w-5 h-5" />
          <span>Live Lab Evaluation</span>
        </div>
        <h1 className="font-serif text-3xl font-semibold text-primary">{course.title}</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Instructions Panel */}
        <div className="lg:col-span-1 bg-white rounded-2xl border border-gray-100 p-6 flex flex-col">
          <h3 className="font-medium text-gray-900 mb-4 uppercase tracking-wider text-xs">Task Instructions</h3>
          <div className="prose prose-sm text-gray-600 flex-1">
            <p className="text-base leading-relaxed">{lab.instruction}</p>
          </div>
          
          <div className="mt-8 pt-6 border-t border-gray-100">
            {status === 'idle' && (
              <div className="text-sm text-gray-500 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                Awaiting submission
              </div>
            )}
            {status === 'evaluating' && (
              <div className="text-sm text-blue-500 flex items-center gap-2 animate-pulse">
                <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                Running test suite...
              </div>
            )}
            {status === 'success' && (
              <div className="space-y-4">
                <div className="text-sm text-green-600 flex items-center gap-2 font-medium">
                  <CheckCircle className="w-5 h-5" />
                  All tests passed!
                </div>
                <div className="bg-green-50 rounded-xl p-4">
                  <div className="text-xs text-green-800 uppercase tracking-wider mb-1">Final Score</div>
                  <div className="text-3xl font-serif text-green-700">{score}%</div>
                </div>
                <button
                  onClick={() => navigate(`/certificate/${course.id}`)}
                  className="w-full bg-primary text-white py-3 rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors"
                >
                  <Award className="w-5 h-5" />
                  Claim Certificate
                </button>
              </div>
            )}
            {status === 'failed' && (
              <div className="space-y-4">
                <div className="text-sm text-red-600 flex items-center gap-2 font-medium">
                  <XCircle className="w-5 h-5" />
                  Tests failed. Try again.
                </div>
                <div className="bg-red-50 rounded-xl p-4">
                  <div className="text-xs text-red-800 uppercase tracking-wider mb-1">Score</div>
                  <div className="text-3xl font-serif text-red-700">{score}%</div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Editor Panel */}
        <div className="lg:col-span-2 bg-[#1E1E1E] rounded-2xl overflow-hidden flex flex-col border border-gray-800 shadow-xl">
          <div className="bg-[#2D2D2D] px-4 py-3 flex items-center justify-between border-b border-gray-800">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
            </div>
            <div className="text-xs text-gray-400 font-mono">solution.js</div>
            <div className="w-16"></div> {/* Spacer for balance */}
          </div>
          
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="flex-1 w-full bg-transparent text-gray-300 font-mono text-sm p-6 focus:outline-none resize-none"
            spellCheck="false"
            style={{ minHeight: '400px' }}
          />
          
          <div className="bg-[#2D2D2D] p-4 flex justify-end border-t border-gray-800">
            <button
              onClick={handleRunCode}
              disabled={status === 'evaluating' || status === 'success'}
              className="bg-green-600 hover:bg-green-500 text-white px-6 py-2 rounded-lg font-medium text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <PlayCircle className="w-4 h-4" />
              Run Code
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
