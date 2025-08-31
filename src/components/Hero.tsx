import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Construction, Mail, Phone } from "lucide-react";
import heroImage from "@/assets/hero-tech.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="MS Cunha - Infraestrutura de TI" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-tech-gradient-dark opacity-90"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center text-white">
        <div className="animate-fade-in">
          <Badge variant="secondary" className="mb-6 bg-primary/20 border-primary/30 text-primary-foreground hover:bg-primary/30">
            <Construction className="w-4 h-4 mr-2" />
            Site em Construção
          </Badge>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-tech-gradient bg-clip-text text-transparent">
              MS Cunha
            </span>
            <br />
            <span className="text-2xl md:text-4xl lg:text-5xl font-normal text-muted-foreground">
              Soluções em TI
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            Especialistas em infraestrutura de TI, segurança eletrônica e gerenciamento de servidores. 
            Sua tecnologia em boas mãos.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary-dark text-primary-foreground shadow-tech group transition-all duration-300"
              onClick={() => window.open('https://wa.me/5521998613487', '_blank')}
            >
              <Phone className="w-5 h-5 mr-2" />
              Entrar em Contato
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              className="border-primary/30 text-white hover:bg-primary/10 hover:border-primary"
              onClick={() => window.open('mailto:contato@mscunha.com', '_blank')}
            >
              <Mail className="w-5 h-5 mr-2" />
              Enviar E-mail
            </Button>
          </div>
          
          <div className="text-sm text-muted-foreground animate-pulse">
            🚀 Estamos finalizando nosso novo site. Em breve, muito mais!
          </div>
        </div>
      </div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 border border-primary/20 rounded-full animate-float hidden lg:block"></div>
      <div className="absolute bottom-20 right-10 w-16 h-16 border border-accent/20 rounded-full animate-float delay-1000 hidden lg:block"></div>
      <div className="absolute top-1/2 right-20 w-12 h-12 border border-primary/30 rounded-full animate-float delay-500 hidden lg:block"></div>
    </section>
  );
};

export default Hero;