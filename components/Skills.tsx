import React from 'react'
import {
  SiJavascript,
  SiTypescript,
  SiPostgresql,
  SiNodedotjs,
  SiMongodb,
  SiExpress,
  SiGraphql,
  SiReact,
  SiHtml5,
  SiCss3,
  SiRedux,
  SiJest,
  SiGit,
  SiAmazonwebservices,
  SiNextdotjs,
  SiTailwindcss,
  SiDocker,
} from 'react-icons/si'
import type { IconType } from 'react-icons'

interface Skill {
  name: string
  icon: IconType | 'azure' | 'vscode'
  color: string
}

interface SkillSection {
  title: string
  skills: Skill[]
}

const skillSections: SkillSection[] = [
  {
    title: 'Programming Languages',
    skills: [
      { name: 'JavaScript', icon: SiJavascript, color: 'text-yellow-400' },
      { name: 'TypeScript', icon: SiTypescript, color: 'text-blue-500' },
      { name: 'SQL', icon: SiPostgresql, color: 'text-blue-400' },
    ],
  },
  {
    title: 'Backend Technologies',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs, color: 'text-green-500' },
      { name: 'MongoDB', icon: SiMongodb, color: 'text-green-600' },
      { name: 'Express', icon: SiExpress, color: 'text-gray-300' },
      { name: 'GraphQL', icon: SiGraphql, color: 'text-pink-500' },
    ],
  },
  {
    title: 'Frontend Technologies',
    skills: [
      { name: 'React', icon: SiReact, color: 'text-cyan-400' },
      { name: 'HTML5', icon: SiHtml5, color: 'text-orange-500' },
      { name: 'CSS3', icon: SiCss3, color: 'text-blue-500' },
      { name: 'Redux', icon: SiRedux, color: 'text-purple-500' },
      { name: 'Jest', icon: SiJest, color: 'text-pink-500' },
      { name: 'Next.js', icon: SiNextdotjs, color: 'text-white' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: 'text-cyan-400' },
    ],
  },
  {
    title: 'Developer Tools',
    skills: [
      { name: 'Git', icon: SiGit, color: 'text-orange-500' },
      { name: 'AWS', icon: SiAmazonwebservices, color: 'text-orange-500' },
      { name: 'VS Code', icon: 'vscode', color: 'text-blue-500' },
      { name: 'Docker', icon: SiDocker, color: 'text-blue-500' },
    ],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Skills & Technologies
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Technologies and tools I work with to build modern web applications
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillSections.map((section) => (
            <div key={section.title} className="space-y-4">
              <h3 className="text-xl font-semibold text-white mb-4">
                {section.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {section.skills.map((skill) => {
                  const renderIcon = () => {
                    if (typeof skill.icon === 'string') {
                      // Fallback icons for technologies without react-icons
                      switch (skill.icon) {
                        case 'azure':
                          return <span className="text-lg font-bold">☁️</span>
                        case 'vscode':
                          return <span className="text-lg font-bold">💻</span>
                        default:
                          return null
                      }
                    }
                    const IconComponent = skill.icon as IconType
                    return <IconComponent />
                  }
                  
                  return (
                    <div
                      key={skill.name}
                      className="group flex items-center gap-2.5 px-3 py-2 bg-slate-800/80 hover:bg-slate-800 rounded-lg border border-slate-700 hover:border-slate-600 transition-all duration-200 hover:scale-105 cursor-default"
                    >
                      {/* Icon/Logo */}
                      <div className={`text-xl ${skill.color} flex-shrink-0`}>
                        {renderIcon()}
                      </div>
                      
                      {/* Skill Name */}
                      <span className="text-white font-medium text-sm whitespace-nowrap">
                        {skill.name}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

