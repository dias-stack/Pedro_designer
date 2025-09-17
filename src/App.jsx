import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Menu, X, Mail, Phone, MapPin, Github, Linkedin, Instagram } from 'lucide-react'
import './App.css'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'portfolio', 'services', 'contact']
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const offsetTop = element.offsetTop
          const offsetHeight = element.offsetHeight
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-sm border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-xl font-bold">
              <span className="text-white">PEDRO</span>
              <span className="text-cyan-400 ml-2">DIAS</span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {['home', 'about', 'portfolio', 'services', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`text-sm font-medium uppercase tracking-wider transition-colors duration-300 hover:text-cyan-400 ${
                    activeSection === item ? 'text-cyan-400' : 'text-gray-300'
                  }`}
                >
                  {item === 'about' ? 'Sobre' : 
                   item === 'portfolio' ? 'Portfólio' : 
                   item === 'services' ? 'Serviços' : 
                   item === 'contact' ? 'Contato' : 
                   item.charAt(0).toUpperCase() + item.slice(1)}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={toggleMenu} className="text-white hover:text-cyan-400">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-black/95 backdrop-blur-sm">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {['home', 'about', 'portfolio', 'services', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block px-3 py-2 text-base font-medium text-gray-300 hover:text-cyan-400 uppercase tracking-wider w-full text-left"
                >
                  {item === 'about' ? 'Sobre' : 
                   item === 'portfolio' ? 'Portfólio' : 
                   item === 'services' ? 'Serviços' : 
                   item === 'contact' ? 'Contato' : 
                   item.charAt(0).toUpperCase() + item.slice(1)}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-800"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-32 h-32 border-2 border-cyan-400 rotate-45"></div>
          <div className="absolute bottom-20 right-10 w-24 h-24 border-2 border-orange-500 rotate-12"></div>
          <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-cyan-400/20 rotate-45"></div>
        </div>
        
        <div className="relative z-10 text-center px-4">
          <div className="mb-8">
            <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-4">
              <span className="block text-white">PEDRO</span>
              <span className="block text-transparent bg-gradient-to-r from-cyan-400 to-orange-500 bg-clip-text">DIAS</span>
            </h1>
            <div className="flex items-center justify-center space-x-4 mb-6">
              <div className="h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent w-20"></div>
              <p className="text-xl md:text-2xl text-gray-300 uppercase tracking-widest">Designer</p>
              <div className="h-px bg-gradient-to-r from-transparent via-orange-500 to-transparent w-20"></div>
            </div>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8">
              Criando experiências visuais únicas com um toque urbano e moderno. 
              Especializado em branding, web design e identidade visual.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={() => scrollToSection('portfolio')}
              className="bg-gradient-to-r from-cyan-400 to-cyan-600 hover:from-cyan-500 hover:to-cyan-700 text-black font-bold py-3 px-8 text-lg uppercase tracking-wider"
            >
              Ver Portfólio
            </Button>
            <Button 
              onClick={() => scrollToSection('contact')}
              variant="outline"
              className="border-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-black font-bold py-3 px-8 text-lg uppercase tracking-wider"
            >
              Contato
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-900 relative">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 right-10 w-40 h-40 border border-cyan-400 rotate-45"></div>
          <div className="absolute bottom-10 left-10 w-32 h-32 bg-orange-500/10 rotate-12"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="w-full max-w-md mx-auto lg:mx-0">
                <div className="relative">
                  <div className="absolute -top-4 -left-4 w-full h-full border-2 border-cyan-400/30 rotate-3"></div>
                  <div className="relative bg-gray-800 p-8 border border-gray-700">
                    <div className="w-full h-80 bg-gradient-to-br from-gray-700 to-gray-600 flex items-center justify-center text-gray-400">
                      <span className="text-lg">Foto do Pedro</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <div>
                <h2 className="text-4xl md:text-5xl font-black uppercase mb-4">
                  <span className="text-white">Sobre</span>
                  <span className="text-cyan-400 ml-3">Mim</span>
                </h2>
                <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-orange-500 mb-6"></div>
              </div>
              
              <div className="space-y-4 text-gray-300">
                <p className="text-lg leading-relaxed">
                  <span className="text-orange-500 font-bold">Pedro Dias, 20 anos</span> - Designer apaixonado por criar 
                  experiências visuais que conectam marcas com pessoas de forma autêntica e impactante.
                </p>
                <p className="leading-relaxed">
                  Minha abordagem combina elementos urbanos contemporâneos com funcionalidade moderna, 
                  criando designs que não apenas impressionam visualmente, mas também comunicam 
                  efetivamente a mensagem da marca.
                </p>
                <p className="leading-relaxed">
                  Especializo-me em identidade visual, web design e branding, sempre buscando 
                  soluções criativas que se destacam no mercado atual.
                </p>
              </div>
              
              <div className="space-y-4 mt-8">
                <h3 className="text-xl font-bold text-white uppercase tracking-wider">Habilidades</h3>
                {[
                  { skill: 'Design Gráfico', level: 90 },
                  { skill: 'Branding', level: 85 },
                  { skill: 'Web Design', level: 80 },
                  { skill: 'Ilustração', level: 75 }
                ].map((item, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-300 uppercase tracking-wider">{item.skill}</span>
                      <span className="text-cyan-400">{item.level}%</span>
                    </div>
                    <div className="w-full bg-gray-700 h-2">
                      <div 
                        className="h-2 bg-gradient-to-r from-cyan-400 to-orange-500 transition-all duration-1000"
                        style={{ width: `${item.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 bg-black relative">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-20 w-24 h-24 border border-orange-500 rotate-45"></div>
          <div className="absolute bottom-20 right-20 w-32 h-32 bg-cyan-400/10 rotate-12"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black uppercase mb-4">
              <span className="text-white">Meu</span>
              <span className="text-cyan-400 ml-3">Portfólio</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-orange-500 mx-auto mb-6"></div>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Projetos em desenvolvimento. Em breve você poderá conferir meus trabalhos mais recentes.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="group relative overflow-hidden bg-gray-900 border border-gray-800 hover:border-cyan-400/50 transition-all duration-300">
                <div className="aspect-square bg-gradient-to-br from-gray-800 to-gray-700 flex items-center justify-center">
                  <span className="text-gray-500 text-lg">Projeto {item}</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-white font-bold text-lg mb-2">Projeto {item}</h3>
                    <p className="text-gray-300 text-sm">Em desenvolvimento</p>
                  </div>
                </div>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-8 h-8 bg-cyan-400 flex items-center justify-center">
                    <span className="text-black text-xs font-bold">→</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-900 relative">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-1/4 w-16 h-16 border border-cyan-400 rotate-45"></div>
          <div className="absolute bottom-10 right-1/4 w-20 h-20 bg-orange-500/10 rotate-12"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black uppercase mb-4">
              <span className="text-white">Meus</span>
              <span className="text-cyan-400 ml-3">Serviços</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-orange-500 mx-auto mb-6"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Identidade Visual',
                description: 'Criação de logotipos, paletas de cores e elementos visuais que representam a essência da sua marca.',
                icon: '🎨'
              },
              {
                title: 'Web Design',
                description: 'Desenvolvimento de interfaces modernas e responsivas que proporcionam excelente experiência do usuário.',
                icon: '💻'
              },
              {
                title: 'Branding',
                description: 'Estratégia completa de marca, desde o conceito até a aplicação em diferentes materiais e mídias.',
                icon: '🚀'
              },
              {
                title: 'Design Editorial',
                description: 'Criação de layouts para revistas, livros, catálogos e materiais impressos com design impactante.',
                icon: '📖'
              },
              {
                title: 'Ilustração Digital',
                description: 'Ilustrações personalizadas para diversos fins, desde materiais promocionais até arte conceitual.',
                icon: '✏️'
              },
              {
                title: 'Motion Graphics',
                description: 'Animações e vídeos promocionais que dão vida às suas ideias e engajam seu público.',
                icon: '🎬'
              }
            ].map((service, index) => (
              <div key={index} className="group bg-black border border-gray-800 p-8 hover:border-cyan-400/50 transition-all duration-300 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 to-orange-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-wider">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-black relative">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 right-20 w-32 h-32 border border-cyan-400 rotate-45"></div>
          <div className="absolute bottom-20 left-20 w-24 h-24 bg-orange-500/10 rotate-12"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black uppercase mb-4">
              <span className="text-white">Entre em</span>
              <span className="text-cyan-400 ml-3">Contato</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-orange-500 mx-auto mb-6"></div>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Pronto para dar vida ao seu projeto? Vamos conversar sobre como posso ajudar a transformar suas ideias em realidade.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="space-y-6">
                {[
                  { icon: Mail, label: 'Email', value: 'pedro.dias@email.com' },
                  { icon: Phone, label: 'Telefone', value: '+55 (11) 99999-9999' },
                  { icon: MapPin, label: 'Localização', value: 'São Paulo, SP' }
                ].map((item, index) => (
                  <div key={index} className="flex items-center space-x-4 group">
                    <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 to-orange-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <item.icon className="text-black" size={20} />
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm uppercase tracking-wider">{item.label}</p>
                      <p className="text-white font-medium">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="pt-8">
                <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-wider">Redes Sociais</h3>
                <div className="flex space-x-4">
                  {[
                    { icon: Github, href: '#' },
                    { icon: Linkedin, href: '#' },
                    { icon: Instagram, href: '#' }
                  ].map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      className="w-12 h-12 border-2 border-gray-700 flex items-center justify-center hover:border-cyan-400 hover:text-cyan-400 transition-all duration-300 group"
                    >
                      <social.icon size={20} className="group-hover:scale-110 transition-transform duration-300" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="bg-gray-900 p-8 border border-gray-800">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-400 text-sm uppercase tracking-wider mb-2">Nome</label>
                    <input
                      type="text"
                      className="w-full bg-black border border-gray-700 px-4 py-3 text-white focus:border-cyan-400 focus:outline-none transition-colors duration-300"
                      placeholder="Seu nome"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 text-sm uppercase tracking-wider mb-2">Email</label>
                    <input
                      type="email"
                      className="w-full bg-black border border-gray-700 px-4 py-3 text-white focus:border-cyan-400 focus:outline-none transition-colors duration-300"
                      placeholder="seu@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-gray-400 text-sm uppercase tracking-wider mb-2">Assunto</label>
                  <input
                    type="text"
                    className="w-full bg-black border border-gray-700 px-4 py-3 text-white focus:border-cyan-400 focus:outline-none transition-colors duration-300"
                    placeholder="Assunto da mensagem"
                  />
                </div>
                <div>
                  <label className="block text-gray-400 text-sm uppercase tracking-wider mb-2">Mensagem</label>
                  <textarea
                    rows={6}
                    className="w-full bg-black border border-gray-700 px-4 py-3 text-white focus:border-cyan-400 focus:outline-none transition-colors duration-300 resize-none"
                    placeholder="Conte-me sobre seu projeto..."
                  ></textarea>
                </div>
                <Button className="w-full bg-gradient-to-r from-cyan-400 to-orange-500 hover:from-cyan-500 hover:to-orange-600 text-black font-bold py-3 text-lg uppercase tracking-wider">
                  Enviar Mensagem
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-400">
              © 2024 Pedro Dias. Todos os direitos reservados.
            </p>
            <p className="text-gray-500 text-sm mt-2">
              Desenvolvido com paixão e muito café ☕
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

