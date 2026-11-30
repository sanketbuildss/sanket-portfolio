import TechIcon from '../ui/TechIcon'

const technologies = [
  'Python',
  'C',
  'C++',
  'R',
  'SQL',
  'Pandas',
  'NumPy',
  'React',
  'TypeScript',
  'Firebase',
  'GitHub',
  'Vite',
]

export default function TechnologyMarquee() {
  return (
    <div
      className="technology-marquee"
      aria-hidden="true"
    >
      <div className="marquee-track">
        {[0, 1].map(copy => (
          <div className="marquee-group" key={copy}>
            {technologies.map(tech => (
              <div className="marquee-item" key={tech}>
                <TechIcon name={tech} />
                <span>{tech}</span>
                <span className="marquee-star">✳</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
