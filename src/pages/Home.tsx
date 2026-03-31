import React from 'react';
import { Link } from 'react-router-dom';
import { DEMO_COURSES } from '../data/courses';
import { Clock, BookOpen, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="space-y-16">
      <section className="text-center max-w-3xl mx-auto py-12">
        <h1 className="font-serif text-5xl md:text-6xl font-semibold text-primary leading-tight mb-6">
          Master new skills with <span className="italic text-secondary">purpose</span>.
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Curated courses designed for deep understanding. Learn the theory, then prove your knowledge in our interactive Live Labs.
        </p>
      </section>

      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-serif text-3xl font-semibold text-primary">Available Courses</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DEMO_COURSES.map((course) => (
            <Link 
              key={course.id} 
              to={`/course/${course.id}`}
              className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <img 
                  src={course.image} 
                  alt={course.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-primary">
                  {course.level}
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-serif text-xl font-semibold text-primary mb-2 group-hover:text-secondary transition-colors">
                  {course.title}
                </h3>
                <p className="text-gray-500 text-sm mb-6 line-clamp-2 flex-1">
                  {course.description}
                </p>
                
                <div className="flex items-center justify-between text-sm text-gray-400 mt-auto pt-4 border-t border-gray-50">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4" />
                      {course.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4" />
                      {course.lessons.length} lessons
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
