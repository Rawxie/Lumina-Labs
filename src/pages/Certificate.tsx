import React, { useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { DEMO_COURSES } from '../data/courses';
import { useAuth } from '../context/AuthContext';
import { Download, Share2, ArrowLeft, Award } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Certificate() {
  const { courseId } = useParams();
  const { user, progress } = useAuth();
  const navigate = useNavigate();
  const course = DEMO_COURSES.find(c => c.id === courseId);
  const certRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  useEffect(() => {
    if (course && progress.completedCourses.includes(course.id)) {
      const duration = 3 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const interval: any = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
      }, 250);

      return () => clearInterval(interval);
    }
  }, [course, progress.completedCourses]);

  if (!course || !user) return <div>Loading...</div>;

  if (!progress.completedCourses.includes(course.id)) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-serif text-primary mb-4">Certificate Not Earned Yet</h2>
        <p className="text-gray-500 mb-8">You must complete the course and pass the Live Lab to earn this certificate.</p>
        <Link to={`/course/${course.id}`} className="text-primary hover:underline">Return to Course</Link>
      </div>
    );
  }

  const issueDate = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  const score = progress.labScores[course.id] || 100;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <Link to="/dashboard" className="flex items-center gap-2 text-gray-500 hover:text-primary transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>
        <div className="flex gap-4">
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors text-sm font-medium">
            <Share2 className="w-4 h-4" />
            Share
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white hover:bg-primary/90 transition-colors text-sm font-medium">
            <Download className="w-4 h-4" />
            Download PDF
          </button>
        </div>
      </div>

      <div 
        ref={certRef}
        className="bg-white p-12 md:p-20 rounded-2xl shadow-xl border border-gray-100 relative overflow-hidden"
        style={{
          backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(232, 243, 241, 0.5) 0%, rgba(255, 255, 255, 0) 70%)'
        }}
      >
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-32 h-32 border-t-4 border-l-4 border-primary/10 rounded-tl-3xl m-8"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 border-b-4 border-r-4 border-primary/10 rounded-br-3xl m-8"></div>
        
        <div className="text-center relative z-10">
          <div className="w-20 h-20 mx-auto bg-accent rounded-full flex items-center justify-center mb-8">
            <Award className="w-10 h-10 text-primary" />
          </div>
          
          <h1 className="font-serif text-5xl md:text-6xl text-primary mb-4 tracking-tight">Certificate of Completion</h1>
          <p className="text-lg text-gray-500 uppercase tracking-widest mb-12">This is to certify that</p>
          
          <h2 className="font-serif text-4xl md:text-5xl text-gray-900 mb-12 border-b border-gray-200 inline-block pb-4 px-12">
            {user.name}
          </h2>
          
          <p className="text-lg text-gray-500 mb-4">has successfully completed the course</p>
          <h3 className="font-serif text-3xl text-primary mb-12">{course.title}</h3>
          
          <div className="flex justify-center gap-16 text-left mt-16 border-t border-gray-100 pt-12">
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Date of Issue</p>
              <p className="font-medium text-gray-900">{issueDate}</p>
            </div>
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Instructor</p>
              <p className="font-medium text-gray-900">{course.instructor}</p>
            </div>
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Lab Score</p>
              <p className="font-medium text-gray-900">{score}%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
