import { FaCode, FaRocket, FaMobile, FaLightbulb, FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa'
import { HiMail } from 'react-icons/hi'

const projects = [
  {
    name: 'plathis.app',
    description: 'A revolutionary platform for DJs to receive and manage music requests in real-time, creating interactive experiences between performers and audiences.',
    url: 'https://plathis.app',
    tags: ['Real-time', 'Entertainment', 'Interactive'],
    color: 'from-purple-500 to-pink-500'
  },
  {
    name: 'booklio.live',
    description: 'An immersive online book streaming service that brings the Netflix experience to literature, making reading more accessible and engaging.',
    url: 'https://booklio.live',
    tags: ['Streaming', 'Entertainment', 'Content'],
    color: 'from-blue-500 to-cyan-500'
  },
  {
    name: 'workin-croatia.com',
    description: 'A comprehensive job portal connecting talented professionals with opportunities in Croatia, streamlining the recruitment process.',
    url: 'https://workin-croatia.com',
    tags: ['Jobs', 'Career', 'Platform'],
    color: 'from-green-500 to-emerald-500'
  }
]

const services = [
  {
    icon: <FaCode className="w-8 h-8" />,
    title: 'Custom Web Applications',
    description: 'Tailored solutions built with modern technologies to meet your specific business needs.'
  },
  {
    icon: <FaRocket className="w-8 h-8" />,
    title: 'MVP Development',
    description: 'Rapid prototyping and development to get your product to market quickly and efficiently.'
  },
  {
    icon: <FaMobile className="w-8 h-8" />,
    title: 'Responsive Design',
    description: 'Beautiful, mobile-first interfaces that work seamlessly across all devices.'
  },
  {
    icon: <FaLightbulb className="w-8 h-8" />,
    title: 'Technical Consulting',
    description: 'Expert guidance on architecture, technology stack, and best practices.'
  }
]

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 dark:bg-black/80 backdrop-blur-md z-50 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                PlayThis.agency
              </span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#services" className="hover:text-primary transition-colors">Services</a>
              <a href="#work" className="hover:text-primary transition-colors">Our Work</a>
              <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center animate-fade-in">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent animate-slide-up">
              We Build Digital Experiences
            </h1>
            <p className="text-xl sm:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto animate-slide-up">
              Transform your ideas into powerful web applications. We specialize in creating innovative, scalable solutions that drive business growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
              <a
                href="#contact"
                className="px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all"
              >
                Start Your Project
              </a>
              <a
                href="#work"
                className="px-8 py-4 border-2 border-primary text-primary rounded-full font-semibold hover:bg-primary hover:text-white transition-all"
              >
                View Our Work
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">What We Do</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Full-stack development services to bring your vision to life
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-105"
              >
                <div className="text-primary mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="work" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Our Work</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Innovative solutions that make an impact
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <a
                key={index}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all hover:scale-105"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-90 group-hover:opacity-100 transition-opacity`} />
                <div className="relative p-8 h-full flex flex-col justify-between min-h-[300px]">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-3">{project.name}</h3>
                    <p className="text-white/90 mb-4">{project.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-sm rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 bg-gradient-to-r from-primary to-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Let's collaborate and create something extraordinary together.
          </p>
          <a
            href="mailto:hello@playthis.agency"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all"
          >
            <HiMail className="w-5 h-5" />
            Get In Touch
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                PlayThis.agency
              </h3>
              <p className="text-gray-400">
                Crafting exceptional web applications that drive business success.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#services" className="hover:text-primary transition-colors">Services</a></li>
                <li><a href="#work" className="hover:text-primary transition-colors">Our Work</a></li>
                <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <div className="flex gap-4">
                <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                  <FaGithub className="w-6 h-6" />
                </a>
                <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                  <FaLinkedin className="w-6 h-6" />
                </a>
                <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                  <FaTwitter className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} PlayThis Agency. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
