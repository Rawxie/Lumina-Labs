import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { DEMO_COURSES } from '../data/courses';
import { Award, BookOpen, Clock, ArrowRight } from 'lucide-react';

export default function Dashboard() {
  const { user, progress } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) return null;

  const completedCoursesData = DEMO_COURSES.filter(c => progress.completedCourses.includes(c.id));
  const inProgressCoursesData = DEMO_COURSES.filter(c => 
    !progress.completedCourses.includes(c.id) && 
    c.lessons.some(l => progress.completedLessons.includes(l.id))
  );

  return (
    <div className="max-w-5xl mx-auto space-y-12">
      <section>
        <h1 className="font-serif text-4xl font-semibold text-primary mb-2">Welcome back, {user.name.split(' ')[0]}</h1>
        <p className="text-gray-500">Track your progress and continue your learning journey.</p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center">
            <BookOpen className="w-6 h-6 text-primary" />
          </div>
          <div>
            <div className="text-2xl font-serif font-semibold text-primary">{inProgressCoursesData.length}</div>
            <div className="text-sm text-gray-500">In Progress</div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center">
            <Award className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <div className="text-2xl font-serif font-semibold text-primary">{completedCoursesData.length}</div>
            <div className="text-sm text-gray-500">Completed</div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
            <Clock className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <div className="text-2xl font-serif font-semibold text-primary">{progress.completedLessons.length}</div>
            <div className="text-sm text-gray-500">Lessons Finished</div>
          </div>
        </div>
      </div>

      {inProgressCoursesData.length > 0 && (
        <section>
          <h2 className="font-serif text-2xl font-semibold text-primary mb-6">Continue Learning</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {inProgressCoursesData.map(course => {
              const completedLessonsCount = course.lessons.filter(l => progress.completedLessons.includes(l.id)).length;
              const percentComplete = Math.round((completedLessonsCount / course.lessons.length) * 100);
              
              return (
                <Link 
                  key={course.id} 
                  to={`/course/${course.id}`}
                  className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all group flex gap-6"
                >
                  <div className="w-24 h-24 rounded-xl overflow-hidden shrink-0">
                    <img src={course.image} alt={course.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex-1 flex flex-col justify-center">
                    <h3 className="font-serif text-lg font-semibold text-primary mb-2 group-hover:text-secondary transition-colors">{course.title}</h3>
                    <div className="w-full bg-gray-100 rounded-full h-2 mb-2">
                      <div className="bg-primary h-2 rounded-full transition-all" style={{ width: `${percentComplete}%` }}></div>
                    </div>
                    <div className="text-xs text-gray-500 flex justify-between">
                      <span>{percentComplete}% Complete</span>
                      <span>{completedLessonsCount}/{course.lessons.length} Lessons</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {completedCoursesData.length > 0 && (
        <section>
          <h2 className="font-serif text-2xl font-semibold text-primary mb-6">Your Certificates</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {completedCoursesData.map(course => (
              <Link 
                key={course.id} 
                to={`/certificate/${course.id}`}
                className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all group flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Award className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-primary mb-1">{course.title}</h3>
                <p className="text-sm text-gray-500 mb-4">Score: {progress.labScores[course.id]}%</p>
                <span className="text-sm font-medium text-primary flex items-center gap-1 group-hover:gap-2 transition-all">
                  View Certificate <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {inProgressCoursesData.length === 0 && completedCoursesData.length === 0 && (
        <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
          <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="font-serif text-xl font-semibold text-primary mb-2">No courses yet</h3>
          <p className="text-gray-500 mb-6">Start your learning journey by exploring our available courses.</p>
          <Link to="/" className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-medium hover:bg-primary/90 transition-colors">
            Explore Courses <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </div>
  );
}
