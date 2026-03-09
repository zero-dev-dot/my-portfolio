import { useState } from 'react';

const skills = [
  { name: 'React/Next/Astro', level: 95 },
  { name: 'Node.js/Express/Nest', level: 92 },
  { name: 'Angular/AngularJS', level: 88 },
  { name: 'Django/Flask/FastAPI', level: 85 },
  { name: 'Vue/Nuxt', level: 90 },
  { name: 'GraphQL/Hasura', level: 87 },
  { name: 'Styling & UI', level: 93 },
  { name: 'Database', level: 90 },
  { name: 'ERP (SAP/1C)', level: 80 },
  { name: 'AI', level: 85 }
];

export default function Skills() {
  return (
    <div className="space-y-6">
      {skills.map((skill) => (
        <div key={skill.name}>
          <div className="flex justify-between mb-2">
            <span className="text-gray-300 font-medium">{skill.name}</span>
            <span className="text-blue-400">{skill.level}%</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-blue-500 to-purple-600 h-full rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${skill.level}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
