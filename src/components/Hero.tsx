import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Construction, Mail, Phone, ChevronDown, Shield, Server, Zap, Globe, Headphones } from "lucide-react";
import modernTechBg from "@/assets/modern-tech-bg.jpg";
import newLogo from "@/assets/logo-ms-cunha-new.svg";

const Hero = () => {
  return (
    <>
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-slate-900/95 backdrop-blur-xl border-b border-slate-700/50 shadow-2xl">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <img src={newLogo} alt="MS Cunha" className="h-10 w-auto" />
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#services" className="text-slate-300 hover:text-white transition-all duration-300 font-medium relative group">
                Serviços
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-primary transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a href="#about" className="text-slate-300 hover:text-white transition-all duration-300 font-medium relative group">
                Sobre
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-primary transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a href="#contact" className="text-slate-300 hover:text-white transition-all duration-300 font-medium relative group">
                Contato
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-primary transition-all duration-300 group-hover:w-full"></span>
              </a>
            </div>
            
            <Button 
              size="sm" 
              onClick={() => window.open('https://wa.me/5521998613487', '_blank')}
              className="bg-gradient-primary hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-glow text-white font-semibold"
            >
              <Phone className="w-4 h-4 mr-2" />
              Contato
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        {/* Advanced Tech Background */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Circuit Board Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.08)_1px,transparent_1px)] bg-[size:40px_40px] animate-pulse-glow"></div>
          
          {/* Hexagonal Tech Pattern */}
          <div className="absolute inset-0 opacity-30">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="hexPattern" x="0" y="0" width="60" height="52" patternUnits="userSpaceOnUse">
                  <polygon points="30,2 50,15 50,37 30,50 10,37 10,15" fill="none" stroke="rgba(59,130,246,0.1)" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#hexPattern)"/>
            </svg>
          </div>
          
          {/* Data Flow Lines */}
          <div className="absolute top-0 left-0 w-full h-full">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="dataFlow" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="rgba(59,130,246,0.6)"/>
                  <stop offset="50%" stopColor="rgba(6,182,212,0.4)"/>
                  <stop offset="100%" stopColor="rgba(16,185,129,0.6)"/>
                </linearGradient>
              </defs>
              <path d="M0,100 Q200,50 400,80 T800,60 L1200,40" stroke="url(#dataFlow)" strokeWidth="2" fill="none" opacity="0.6">
                <animate attributeName="stroke-dasharray" values="0,1000;1000,0" dur="8s" repeatCount="indefinite"/>
              </path>
              <path d="M0,200 Q300,150 600,180 T1200,160" stroke="url(#dataFlow)" strokeWidth="1.5" fill="none" opacity="0.4">
                <animate attributeName="stroke-dasharray" values="0,800;800,0" dur="6s" repeatCount="indefinite" begin="2s"/>
              </path>
            </svg>
          </div>
          
          {/* Floating Tech Orbs */}
          <div className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-r from-blue-500/15 to-cyan-500/15 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-emerald-500/15 to-teal-500/15 rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
          <div className="absolute top-1/3 right-1/4 w-48 h-48 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl animate-float" style={{animationDelay: '4s'}}></div>
          
          {/* Central Tech Glow */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-conic from-primary/8 via-transparent to-accent/8 rounded-full blur-2xl animate-gradient-shift"></div>
          
          {/* Binary Rain Effect */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-10 left-10 text-blue-400 font-mono text-xs animate-pulse">01001101</div>
            <div className="absolute top-32 right-20 text-cyan-400 font-mono text-xs animate-pulse" style={{animationDelay: '1s'}}>01010011</div>
            <div className="absolute bottom-40 left-1/4 text-emerald-400 font-mono text-xs animate-pulse" style={{animationDelay: '2s'}}>01000011</div>
            <div className="absolute top-1/2 right-1/3 text-purple-400 font-mono text-xs animate-pulse" style={{animationDelay: '3s'}}>01010101</div>
          </div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 container mx-auto px-6 text-center pt-20">
          <div className="max-w-6xl mx-auto">

            
            {/* Main Headline */}
            <div className="animate-slide-up delay-200">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-8 leading-tight perspective-1000">
                <span className="block drop-shadow-2xl transform-gpu animate-pulse hover:scale-110 transition-all duration-700 hover:rotate-y-12 hover:rotate-x-6 cursor-pointer">
                  <span className="inline-block animate-bounce text-blue-400" style={{animationDelay: '0ms'}}>m</span>
                  <span className="inline-block animate-bounce text-cyan-400" style={{animationDelay: '100ms'}}>s</span>
                  <span className="inline-block animate-bounce text-emerald-400" style={{animationDelay: '200ms'}}>c</span>
                  <span className="inline-block animate-bounce text-blue-300" style={{animationDelay: '300ms'}}>u</span>
                  <span className="inline-block animate-bounce text-cyan-300" style={{animationDelay: '400ms'}}>n</span>
                  <span className="inline-block animate-bounce text-emerald-300" style={{animationDelay: '500ms'}}>h</span>
                  <span className="inline-block animate-bounce text-blue-400" style={{animationDelay: '600ms'}}>a</span>
                  <span className="inline-block animate-bounce text-emerald-400" style={{animationDelay: '700ms'}}>.</span>
                  <span className="inline-block animate-bounce text-cyan-400" style={{animationDelay: '800ms'}}>c</span>
                  <span className="inline-block animate-bounce text-blue-400" style={{animationDelay: '900ms'}}>o</span>
                  <span className="inline-block animate-bounce text-emerald-400" style={{animationDelay: '1000ms'}}>m</span>
                </span>
                <span className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-light text-slate-300 block mt-4 tracking-wide animate-pulse">
                  INFRAESTRUTURA • SEGURANÇA • INOVAÇÃO
                </span>
              </h1>
            </div>
            
            {/* Feature Icons */}
            <div className="animate-slide-up delay-300 mb-8">
              <div className="flex justify-center items-center space-x-8 text-slate-400">
                <div className="flex flex-col items-center group cursor-pointer">
                  <Shield className="w-8 h-8 mb-2 group-hover:text-blue-400 transition-colors" />
                  <span className="text-xs font-medium">Segurança</span>
                </div>
                <div className="flex flex-col items-center group cursor-pointer">
                  <Server className="w-8 h-8 mb-2 group-hover:text-emerald-400 transition-colors" />
                  <span className="text-xs font-medium">Servidores</span>
                </div>
                <div className="flex flex-col items-center group cursor-pointer">
                  <Globe className="w-8 h-8 mb-2 group-hover:text-cyan-400 transition-colors" />
                  <span className="text-xs font-medium">Cloud</span>
                </div>
              </div>
            </div>
            
            {/* Subtitle */}
            <div className="animate-slide-up delay-400">
              <p className="text-xl sm:text-2xl md:text-3xl text-slate-300 mb-12 max-w-4xl mx-auto leading-relaxed font-light px-4 sm:px-0">
                Transformamos empresas através de 
                <span className="text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text font-semibold">tecnologia avançada</span>, 
                <span className="text-transparent bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text font-semibold">segurança inteligente</span> e 
                <span className="text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text font-semibold">infraestrutura robusta</span>.
              </p>
            </div>
            
            {/* CTA Buttons */}
            <div className="animate-slide-up delay-600">
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16 px-4 sm:px-0">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 px-8 py-4 text-lg font-semibold group w-full sm:w-auto border-0 hover:scale-105"
                  onClick={() => window.open('https://wa.me/5521998613487', '_blank')}
                >
                  <Phone className="w-5 h-5 mr-3 group-hover:animate-pulse" />
                  <span className="hidden sm:inline">Consultoria Especializada</span>
                  <span className="sm:hidden">WhatsApp</span>
                  <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" />
                </Button>
                
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-2xl hover:shadow-emerald-500/25 transition-all duration-300 px-8 py-4 text-lg font-semibold group w-full sm:w-auto border-0 hover:scale-105"
                  onClick={() => window.open('mailto:contato@mscunha.com', '_blank')}
                >
                  <Mail className="w-5 h-5 mr-3 group-hover:animate-pulse" />
                  <span className="hidden sm:inline">Solicitar Orçamento</span>
                  <span className="sm:hidden">E-mail</span>
                  <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
            
            {/* Support Highlight */}
            <div className="animate-slide-up delay-800">
              <div className="bg-gradient-to-r from-red-600/20 to-orange-600/20 border border-red-500/30 rounded-2xl p-6 backdrop-blur-xl shadow-2xl mb-8">
                <div className="flex items-center justify-center mb-4">
                  <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg animate-pulse mr-3">
                    DESTAQUE
                  </div>
                  <Headphones className="w-6 h-6 text-red-400 animate-pulse" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2 text-center">Suporte Técnico 24/7</h3>
                <p className="text-slate-300 text-center text-sm">
                  Atendimento especializado disponível 24 horas por dia, 7 dias por semana
                </p>
              </div>
              
              <div className="inline-flex items-center px-8 py-4 rounded-2xl bg-slate-800/60 backdrop-blur-xl border border-slate-600/50 shadow-2xl">
                <div className="w-3 h-3 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full mr-4 animate-pulse shadow-lg"></div>
                <span className="text-sm text-slate-300 font-medium">
                  ⚡ Infraestrutura de alta performance • Help Desk Corporativo • Certificações internacionais
                </span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="fixed bottom-8 right-8 z-40 animate-float cursor-pointer group bg-slate-800/80 backdrop-blur-sm rounded-2xl p-4 border border-slate-600/50 shadow-2xl hover:shadow-cyan-500/25 transition-all duration-300" onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}>
          <div className="flex flex-col items-center space-y-2">
            <div className="w-6 h-10 border-2 border-slate-300 rounded-full flex justify-center group-hover:border-cyan-400 transition-colors duration-300">
              <div className="w-1 h-3 bg-slate-300 rounded-full mt-2 animate-bounce group-hover:bg-cyan-400 transition-colors duration-300"></div>
            </div>
            <span className="text-xs text-slate-200 font-medium group-hover:text-cyan-300 transition-colors duration-300">Role para baixo</span>
            <ChevronDown className="w-4 h-4 text-slate-200 animate-bounce group-hover:text-cyan-300 transition-colors duration-300" />
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;