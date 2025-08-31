import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Construction, Mail, Phone, ChevronDown } from "lucide-react";
import modernTechBg from "@/assets/modern-tech-bg.jpg";
import logo from "@/assets/logo-ms-cunha.png";

const Hero = () => {
  return (
    <>
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img src={logo} alt="MS Cunha" className="h-8 w-auto" />
              <span className="text-xl font-bold font-mono">MS Cunha</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#services" className="text-muted-foreground hover:text-foreground transition-colors">Serviços</a>
              <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">Sobre</a>
              <a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">Contato</a>
            </div>
            
            <Button 
              size="sm" 
              onClick={() => window.open('https://wa.me/5521998613487', '_blank')}
              className="bg-gradient-primary hover:scale-105 transition-transform shadow-glow"
            >
              <Phone className="w-4 h-4 mr-2" />
              Contato
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-muted/30 to-background">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-pulse-glow"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse-glow delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-conic from-primary/20 via-transparent to-accent/20 rounded-full blur-2xl animate-gradient-shift"></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 container mx-auto px-6 text-center pt-20">
          <div className="max-w-4xl mx-auto">
            {/* Construction Badge */}
            <div className="animate-fade-in">
              <Badge variant="outline" className="mb-8 px-4 py-2 text-sm font-medium bg-muted/50 border-primary/20 hover:bg-primary/10 transition-all duration-300">
                <Construction className="w-4 h-4 mr-2 text-primary" />
                Site em Construção - Novidades em Breve
              </Badge>
            </div>
            
            {/* Main Headline */}
            <div className="animate-slide-up delay-200">
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
                <span className="bg-gradient-primary bg-clip-text text-transparent block">
                  MS Cunha
                </span>
                <span className="text-2xl md:text-3xl lg:text-4xl font-light text-muted-foreground block mt-4">
                  Infraestrutura de TI Empresarial
                </span>
              </h1>
            </div>
            
            {/* Subtitle */}
            <div className="animate-slide-up delay-400">
              <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed font-light">
                Transformamos a tecnologia da sua empresa com soluções modernas em 
                <span className="text-primary font-medium"> infraestrutura</span>, 
                <span className="text-accent font-medium"> segurança eletrônica</span> e 
                <span className="text-primary font-medium"> servidores</span>.
              </p>
            </div>
            
            {/* CTA Buttons */}
            <div className="animate-slide-up delay-600">
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
                <Button 
                  size="lg" 
                  className="bg-gradient-primary hover:scale-105 text-white shadow-xl hover:shadow-glow transition-all duration-300 px-8 py-4 text-lg group"
                  onClick={() => window.open('https://wa.me/5521998613487', '_blank')}
                >
                  <Phone className="w-5 h-5 mr-3" />
                  Falar com Especialista
                  <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" />
                </Button>
                
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-2 border-border hover:border-primary hover:bg-primary/5 transition-all duration-300 px-8 py-4 text-lg"
                  onClick={() => window.open('mailto:contato@mscunha.com', '_blank')}
                >
                  <Mail className="w-5 h-5 mr-3" />
                  Enviar E-mail
                </Button>
              </div>
            </div>
            
            {/* Status Message */}
            <div className="animate-slide-up delay-800">
              <div className="inline-flex items-center px-6 py-3 rounded-full bg-muted/50 backdrop-blur-sm border border-border/50">
                <div className="w-2 h-2 bg-accent rounded-full mr-3 animate-pulse"></div>
                <span className="text-sm text-muted-foreground font-medium">
                  🚀 Finalizando nosso novo portal digital
                </span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-float">
          <ChevronDown className="w-6 h-6 text-muted-foreground" />
        </div>
      </section>
    </>
  );
};

export default Hero;