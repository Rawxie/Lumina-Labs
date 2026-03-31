export type Lesson = {
  id: string;
  title: string;
  content: string;
  duration: string;
};

export type LabTask = {
  id: string;
  instruction: string;
  initialCode: string;
  expectedOutput?: string;
  validationRegex?: RegExp;
};

export type Course = {
  id: string;
  title: string;
  description: string;
  instructor: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  lessons: Lesson[];
  lab: LabTask;
  image: string;
};

export const DEMO_COURSES: Course[] = [
  {
    id: 'c1',
    title: 'Modern React Fundamentals',
    description: 'Master the core concepts of React, including components, state, and hooks. Build a solid foundation for modern web development.',
    instructor: 'Sarah Drasner',
    duration: '4h 30m',
    level: 'Beginner',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=800&auto=format&fit=crop',
    lessons: [
      { id: 'l1', title: 'Introduction to JSX', content: 'JSX is a syntax extension for JavaScript that looks similar to XML or HTML. It is used with React to describe what the UI should look like.', duration: '15m' },
      { id: 'l2', title: 'Components and Props', content: 'Components let you split the UI into independent, reusable pieces. Props are inputs to components.', duration: '25m' },
      { id: 'l3', title: 'State and Lifecycle', content: 'State allows React components to change their output over time in response to user actions, network responses, and anything else.', duration: '35m' },
    ],
    lab: {
      id: 'lab1',
      instruction: 'Create a simple React component named "Greeting" that takes a "name" prop and renders an h1 tag saying "Hello, {name}!".',
      initialCode: 'export default function App() {\n  return (\n    <div>\n      {/* Use your Greeting component here */}\n    </div>\n  );\n}\n\n// Write your Greeting component below:\n',
      validationRegex: /function\s+Greeting\s*\(\s*\{\s*name\s*\}\s*\)\s*\{[\s\S]*return\s*<\s*h1\s*>\s*Hello,\s*\{\s*name\s*\}\s*!\s*<\s*\/\s*h1\s*>;?\s*\}/i
    }
  },
  {
    id: 'c2',
    title: 'Advanced CSS Layouts',
    description: 'Learn how to build complex, responsive layouts using CSS Grid and Flexbox. Move beyond basic styling to create beautiful interfaces.',
    instructor: 'Kevin Powell',
    duration: '3h 15m',
    level: 'Intermediate',
    image: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?q=80&w=800&auto=format&fit=crop',
    lessons: [
      { id: 'l1', title: 'Flexbox Deep Dive', content: 'Flexbox is designed for one-dimensional layouts - either in a row or a column.', duration: '45m' },
      { id: 'l2', title: 'CSS Grid Mastery', content: 'CSS Grid Layout excels at dividing a page into major regions or defining the relationship in terms of size, position, and layer.', duration: '55m' },
    ],
    lab: {
      id: 'lab2',
      instruction: 'Write CSS to create a 3-column grid layout where the middle column is twice as wide as the outer columns. Use the class ".grid-container".',
      initialCode: '.grid-container {\n  display: grid;\n  /* Add your grid-template-columns here */\n  \n}',
      validationRegex: /grid-template-columns\s*:\s*1fr\s+2fr\s+1fr\s*;/i
    }
  },
  {
    id: 'c3',
    title: 'JavaScript Data Structures',
    description: 'Understand how to organize and manipulate data efficiently in JavaScript. Essential for technical interviews and complex applications.',
    instructor: 'Colt Steele',
    duration: '6h 00m',
    level: 'Advanced',
    image: 'https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=800&auto=format&fit=crop',
    lessons: [
      { id: 'l1', title: 'Arrays and Objects', content: 'The fundamental building blocks of data in JavaScript.', duration: '30m' },
      { id: 'l2', title: 'Maps and Sets', content: 'Newer data structures introduced in ES6 for specific use cases.', duration: '40m' },
      { id: 'l3', title: 'Linked Lists', content: 'A linear collection of data elements whose order is not given by their physical placement in memory.', duration: '60m' },
    ],
    lab: {
      id: 'lab3',
      instruction: 'Write a function named "reverseString" that takes a string and returns it reversed using built-in array methods.',
      initialCode: 'function reverseString(str) {\n  // Your code here\n  \n}',
      validationRegex: /str\.split\(\s*['"]{2}\s*\)\.reverse\(\)\.join\(\s*['"]{2}\s*\)/i
    }
  }
];
