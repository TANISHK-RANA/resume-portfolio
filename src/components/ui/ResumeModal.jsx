import { useEffect } from 'react'
import { getSectionById } from '../../data/resumeData'

// Section content renderers
function AboutSection({ content }) {
  return (
    <div className="space-y-6">
      <p className="text-lg text-gray-300 leading-relaxed font-retro">
        {content.summary}
      </p>
      
      <div>
        <h4 className="text-retro-cyan font-pixel text-sm mb-3">HIGHLIGHTS</h4>
        <ul className="space-y-2">
          {content.highlights.map((highlight, i) => (
            <li key={i} className="flex items-start gap-3 text-gray-300 font-retro">
              <span className="text-retro-green">▸</span>
              {highlight}
            </li>
          ))}
        </ul>
      </div>
      
      <div>
        <h4 className="text-retro-cyan font-pixel text-sm mb-3">INTERESTS</h4>
        <div className="flex flex-wrap gap-2">
          {content.interests.map((interest, i) => (
            <span 
              key={i}
              className="px-3 py-1 bg-retro-dark border border-retro-green text-retro-green font-retro text-sm"
            >
              {interest}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

function SkillsSection({ content }) {
  return (
    <div className="space-y-6">
      {content.categories.map((category, i) => (
        <div key={i}>
          <h4 className="text-retro-cyan font-pixel text-sm mb-3">{category.name.toUpperCase()}</h4>
          <div className="space-y-3">
            {category.skills.map((skill, j) => (
              <div key={j}>
                <div className="flex justify-between mb-1">
                  <span className="text-gray-300 font-retro">{skill.name}</span>
                  <span className="text-retro-green font-retro text-sm">{skill.level}%</span>
                </div>
                <div className="h-3 bg-retro-dark border border-gray-700 overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-retro-green to-retro-cyan transition-all duration-500"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function ExperienceSection({ content }) {
  return (
    <div className="space-y-8">
      {content.jobs.map((job, i) => (
        <div key={i} className="border-l-2 border-retro-orange pl-4">
          <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
            <div>
              <h4 className="text-retro-orange font-pixel text-sm">{job.role}</h4>
              <p className="text-white font-retro text-lg">{job.company}</p>
            </div>
            <div className="text-right">
              <p className="text-retro-cyan font-retro text-sm">{job.period}</p>
              <p className="text-gray-500 font-retro text-xs">{job.location}</p>
            </div>
          </div>
          
          <p className="text-gray-400 font-retro mb-3">{job.description}</p>
          
          <ul className="space-y-1 mb-3">
            {job.achievements.map((achievement, j) => (
              <li key={j} className="flex items-start gap-2 text-gray-300 font-retro text-sm">
                <span className="text-retro-green">•</span>
                {achievement}
              </li>
            ))}
          </ul>
          
          <div className="flex flex-wrap gap-2">
            {job.technologies.map((tech, j) => (
              <span 
                key={j}
                className="px-2 py-0.5 bg-retro-darker text-retro-cyan font-retro text-xs border border-retro-cyan/30"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function EducationSection({ content }) {
  return (
    <div className="space-y-8">
      {content.degrees.map((degree, i) => (
        <div key={i} className="border-l-2 border-retro-purple pl-4">
          <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
            <div>
              <h4 className="text-retro-purple font-pixel text-sm">{degree.degree}</h4>
              <p className="text-white font-retro text-lg">{degree.institution}</p>
            </div>
            <div className="text-right">
              <p className="text-retro-cyan font-retro text-sm">{degree.period}</p>
              <p className="text-gray-500 font-retro text-xs">{degree.location}</p>
            </div>
          </div>
          
          <p className="text-retro-green font-retro mb-3">GPA: {degree.gpa}</p>
          
          <div className="mb-4">
            <h5 className="text-retro-cyan font-pixel text-xs mb-2">HIGHLIGHTS</h5>
            <ul className="space-y-1">
              {degree.highlights.map((highlight, j) => (
                <li key={j} className="flex items-start gap-2 text-gray-300 font-retro text-sm">
                  <span className="text-retro-yellow">★</span>
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h5 className="text-retro-cyan font-pixel text-xs mb-2">COURSEWORK</h5>
            <div className="flex flex-wrap gap-2">
              {degree.coursework.map((course, j) => (
                <span 
                  key={j}
                  className="px-2 py-0.5 bg-retro-darker text-gray-400 font-retro text-xs border border-gray-600"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}
      
      {content.certifications && (
        <div>
          <h4 className="text-retro-cyan font-pixel text-sm mb-3">ADDITIONAL CERTIFICATIONS</h4>
          <div className="space-y-2">
            {content.certifications.map((cert, i) => (
              <div key={i} className="flex justify-between items-center text-gray-300 font-retro text-sm">
                <span>{cert.name}</span>
                <span className="text-gray-500">{cert.year}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function ProjectsSection({ content }) {
  return (
    <div className="space-y-8">
      <div className="space-y-6">
        {content.featured.map((project, i) => (
          <div key={i} className="bg-retro-darker border border-retro-magenta/30 p-4">
            <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
              <h4 className="text-retro-magenta font-pixel text-sm">{project.name}</h4>
              <div className="flex gap-2">
                {project.links.live && (
                  <a 
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-retro-green hover:text-white font-retro text-xs underline"
                  >
                    [LIVE]
                  </a>
                )}
                {project.links.github && (
                  <a 
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-retro-cyan hover:text-white font-retro text-xs underline"
                  >
                    [CODE]
                  </a>
                )}
              </div>
            </div>
            
            <p className="text-gray-400 font-retro text-sm mb-3">{project.description}</p>
            
            <ul className="space-y-1 mb-3">
              {project.highlights.map((highlight, j) => (
                <li key={j} className="flex items-start gap-2 text-gray-300 font-retro text-xs">
                  <span className="text-retro-green">▸</span>
                  {highlight}
                </li>
              ))}
            </ul>
            
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech, j) => (
                <span 
                  key={j}
                  className="px-2 py-0.5 bg-retro-dark text-retro-magenta font-retro text-xs border border-retro-magenta/30"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      
      {content.other && (
        <div>
          <h4 className="text-retro-cyan font-pixel text-xs mb-3">OTHER ACHIEVEMENTS</h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {content.other.map((item, i) => (
              <div key={i} className="bg-retro-dark border border-gray-700 p-3 text-center">
                <p className="text-retro-green font-pixel text-lg">{item.count}</p>
                <p className="text-gray-400 font-retro text-xs">{item.name}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function CertificationsSection({ content }) {
  return (
    <div className="space-y-4">
      {content.certs.map((cert, i) => (
        <div key={i} className="bg-retro-darker border border-retro-yellow/30 p-4">
          <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
            <h4 className="text-retro-yellow font-pixel text-sm">{cert.name}</h4>
            <span className="text-retro-cyan font-retro text-sm">{cert.date}</span>
          </div>
          
          <p className="text-gray-400 font-retro text-sm mb-2">{cert.issuer}</p>
          <p className="text-gray-500 font-retro text-xs mb-3">{cert.description}</p>
          
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-gray-600 font-retro text-xs">ID: {cert.credentialId}</span>
            {cert.verifyUrl && (
              <a 
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-retro-green hover:text-white font-retro text-xs underline"
              >
                [VERIFY]
              </a>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

function AchievementsSection({ content }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {content.stats.map((stat, i) => (
          <div key={i} className="bg-retro-dark border border-retro-yellow p-3 text-center">
            <p className="text-retro-yellow font-pixel text-lg md:text-xl">{stat.value}</p>
            <p className="text-gray-400 font-retro text-xs">{stat.label}</p>
          </div>
        ))}
      </div>
      
      <div className="space-y-4">
        {content.awards.map((award, i) => (
          <div key={i} className="flex items-start gap-4 p-3 bg-retro-darker border-l-4 border-retro-yellow">
            <div className="text-3xl">🏆</div>
            <div>
              <h4 className="text-retro-yellow font-pixel text-sm">{award.title}</h4>
              <p className="text-gray-400 font-retro text-sm">{award.organization} • {award.year}</p>
              <p className="text-gray-500 font-retro text-xs mt-1">{award.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function ContactSection({ content }) {
  return (
    <div className="space-y-6">
      <p className="text-gray-300 font-retro text-lg">{content.message}</p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {content.methods.map((method, i) => (
          <a 
            key={i}
            href={method.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-4 bg-retro-darker border border-retro-green/30 hover:border-retro-green hover:bg-retro-dark transition-all group"
          >
            <span className="text-3xl">{method.icon}</span>
            <div>
              <p className="text-retro-green font-pixel text-sm group-hover:text-white">{method.label}</p>
              <p className="text-gray-400 font-retro text-sm">{method.value}</p>
            </div>
          </a>
        ))}
      </div>
      
      {content.availability && (
        <div className="p-4 bg-retro-dark border border-retro-cyan mt-6">
          <div className="flex items-center gap-2 mb-2">
            <span className={`w-3 h-3 rounded-full ${content.availability.status === 'open' ? 'bg-retro-green animate-pulse' : 'bg-gray-500'}`} />
            <span className="text-retro-cyan font-pixel text-sm">AVAILABILITY</span>
          </div>
          <p className="text-gray-300 font-retro text-sm">{content.availability.message}</p>
          <p className="text-gray-500 font-retro text-xs mt-1">Timezone: {content.availability.timezone}</p>
        </div>
      )}
    </div>
  )
}

// Section renderer map
const sectionRenderers = {
  about: AboutSection,
  skills: SkillsSection,
  experience: ExperienceSection,
  education: EducationSection,
  projects: ProjectsSection,
  certifications: CertificationsSection,
  achievements: AchievementsSection,
  contact: ContactSection,
}

export default function ResumeModal({ section, onClose }) {
  const sectionData = getSectionById(section)
  
  // Close on escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])
  
  if (!sectionData) return null
  
  const SectionRenderer = sectionRenderers[section]
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div 
        className="relative w-full max-w-2xl max-h-[85vh] overflow-hidden bg-retro-darker border-2 border-opacity-50 animate-in fade-in zoom-in-95 duration-200"
        style={{ borderColor: sectionData.color }}
      >
        {/* Header */}
        <div 
          className="sticky top-0 z-10 flex items-center justify-between p-4 border-b border-opacity-30"
          style={{ borderColor: sectionData.color, backgroundColor: '#0a0a0a' }}
        >
          <div className="flex items-center gap-3">
            <span className="text-3xl">{sectionData.icon}</span>
            <h2 
              className="font-pixel text-lg md:text-xl text-glow"
              style={{ color: sectionData.color }}
            >
              {sectionData.title}
            </h2>
          </div>
          
          <button
            onClick={onClose}
            className="px-3 py-1 border border-gray-600 hover:border-red-500 hover:text-red-500 text-gray-400 font-pixel text-sm transition-colors"
          >
            [ESC]
          </button>
        </div>
        
        {/* Content */}
        <div className="p-4 md:p-6 overflow-y-auto max-h-[calc(85vh-80px)]">
          {SectionRenderer && <SectionRenderer content={sectionData.content} />}
        </div>
        
        {/* Scanline effect */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.1)_2px,rgba(0,0,0,0.1)_4px)]" />
        </div>
        
        {/* Corner decorations */}
        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2" style={{ borderColor: sectionData.color }} />
        <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2" style={{ borderColor: sectionData.color }} />
        <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2" style={{ borderColor: sectionData.color }} />
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2" style={{ borderColor: sectionData.color }} />
      </div>
    </div>
  )
}

