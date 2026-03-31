import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { DEMO_COURSES } from '../data/courses';
import { useAuth } from '../context/AuthContext';
import { CheckCircle, PlayCircle, Lock, ArrowRight, Code } from 'lucide-react';

export default function CourseView() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { user, progress, markLessonComplete } = useAuth();
  const course = DEMO_COURSES.find(c => c.id === courseId);
  
  const [activeLessonIndex, setActiveLessonIndex] = useState(0);

  if (!course) return <div>Course not found</div>;

  const activeLesson = course.lessons[activeLessonIndex];
  const isCompleted = progress.completedLessons.includes(activeLesson.id);
  
  const allLessonsCompleted = course.lessons.every(l => progress.completedLessons.includes(l.id));

  const handleComplete = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    markLessonComplete(activeLesson.id);
    if (activeLessonIndex < course.lessons.length - 1) {
      setActiveLessonIndex(prev => prev + 1);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Sidebar */}
      <div className="w-full lg:w-80 shrink-0">
        <div className="bg-white rounded-2xl border border-gray-100 p-6 sticky top-24">
          <h2 className="font-serif text-xl font-semibold text-primary mb-6">{course.title}</h2>
          
          <div className="space-y-2">
            {course.lessons.map((lesson, index) => {
              const completed = progress.completedLessons.includes(lesson.id);
              const isActive = index === activeLessonIndex;
              
              return (
                <button
                  key={lesson.id}
                  onClick={() => setActiveLessonIndex(index)}
                  className={`w-full text-left px-4 py-3 rounded-xl flex items-start gap-3 transition-colors ${
                    isActive ? 'bg-accent text-primary' : 'hover:bg-gray-50 text-gray-600'
                  }`}
                >
                  <div className="mt-0.5">
                    {completed ? (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    ) : (
                      <PlayCircle className={`w-5 h-5 ${isActive ? 'text-primary' : 'text-gray-400'}`} />
                    )}
                  </div>
                  <div>
                    <div className={`font-medium text-sm ${isActive ? 'text-primary' : ''}`}>
                      {index + 1}. {lesson.title}
                    </div>
                    <div className="text-xs text-gray-400 mt-1">{lesson.duration}</div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-8 pt-6 border-t border-gray-100">
            <Link
              to={allLessonsCompleted ? `/course/${course.id}/lab` : '#'}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl font-medium transition-all ${
                allLessonsCompleted 
                  ? 'bg-primary text-white hover:bg-primary/90' 
                  : 'bg-gray-50 text-gray-400 cursor-not-allowed'
              }`}
            >
              <span className="flex items-center gap-2">
                <Code className="w-5 h-5" />
                Live Lab
              </span>
              {allLessonsCompleted ? <ArrowRight className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
            </Link>
            {!allLessonsCompleted && (
              <p className="text-xs text-gray-400 mt-3 text-center">
                Complete all lessons to unlock the Live Lab.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <div className="aspect-video bg-gray-900 flex items-center justify-center relative group">
            <img 
              src={course.image} 
              alt="Course cover" 
              className="absolute inset-0 w-full h-full object-cover opacity-40"
              referrerPolicy="no-referrer"
            />
            <div className="relative z-10 w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center cursor-pointer hover:bg-white/30 transition-colors">
              <PlayCircle className="w-8 h-8 text-white ml-1" />
            </div>
          </div>
          
          <div className="p-8 md:p-12">
            <div className="flex items-center gap-3 text-sm text-gray-500 mb-4">
              <span>Lesson {activeLessonIndex + 1} of {course.lessons.length}</span>
              <span>•</span>
              <span>{activeLesson.duration}</span>
            </div>
            
            <h1 className="font-serif text-3xl md:text-4xl font-semibold text-primary mb-8">
              {activeLesson.title}
            </h1>
            
            <div className="prose prose-gray max-w-none text-gray-600">
              <p className="text-lg leading-relaxed">{activeLesson.content}</p>
              
              {/* Mock extended content for visual weight */}
              <p className="mt-6">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 my-8">
                <h4 className="font-medium text-primary mb-2">Key Takeaway</h4>
                <p className="text-sm text-gray-600 m-0">
                  Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.
                </p>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-gray-100 flex justify-between items-center">
              <button
                onClick={() => setActiveLessonIndex(prev => Math.max(0, prev - 1))}
                disabled={activeLessonIndex === 0}
                className="px-6 py-2.5 rounded-full font-medium text-sm text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Previous
              </button>
              
              <button
                onClick={handleComplete}
                className={`px-8 py-2.5 rounded-full font-medium text-sm transition-colors flex items-center gap-2 ${
                  isCompleted 
                    ? 'bg-green-50 text-green-600' 
                    : 'bg-primary text-white hover:bg-primary/90'
                }`}
              >
                {isCompleted ? (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    Completed
                  </>
                ) : (
                  'Mark as Complete'
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
