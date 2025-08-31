import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Server, Shield, Monitor, Key, Code, Cloud, Lock, Database, Scan, Eye, Headphones, LifeBuoy, PhoneCall } from "lucide-react";

const services = [
  {
    icon: Headphones,
    title: "Suporte Técnico 24/7",
    description: "Suporte técnico especializado disponível 24 horas por dia, 7 dias por semana para sua empresa.",
    features: ["Atendimento 24/7", "Suporte remoto", "Técnicos certificados", "SLA garantido"],
    gradient: "from-red-500 to-red-600",
    featured: true
  },
  {
    icon: LifeBuoy,
    title: "Help Desk Corporativo",
    description: "Central de atendimento especializada para resolver problemas de TI de forma rápida e eficiente.",
    features: ["Tickets priorizados", "Resolução rápida", "Base de conhecimento", "Relatórios detalhados"],
    gradient: "from-yellow-500 to-orange-500",
    featured: true
  },
  {
    icon: PhoneCall,
    title: "Telefonia VoIP",
    description: "Soluções completas em telefonia IP para modernizar a comunicação da sua empresa.",
    features: ["Centrais VoIP", "Ramais virtuais", "Gravação de chamadas", "Integração CRM"],
    gradient: "from-green-500 to-teal-500",
    featured: true
  },
  {
    icon: Server,
    title: "Infraestrutura de TI",
    description: "Arquitetura tecnológica robusta e escalável com Proxmox para virtualização empresarial.",
    features: ["Proxmox VE", "Configuração de redes", "Monitoramento 24/7", "Backup automatizado"],
    gradient: "from-blue-500 to-blue-600"
  },
  {
    icon: Cloud,
    title: "Virtualização & Cloud",
    description: "Soluções completas em nuvem com Proxmox e tecnologias de ponta.",
    features: ["Proxmox Cluster", "Backup em nuvem", "Alta disponibilidade", "Disaster Recovery"],
    gradient: "from-cyan-500 to-cyan-600"
  },
  {
    icon: Shield,
    title: "Segurança Eletrônica",
    description: "Sistemas avançados de videomonitoramento inteligente e proteção perimetral completa.",
    features: ["CFTV com IA", "Análise comportamental", "Alarmes integrados", "Monitoramento remoto"],
    gradient: "from-emerald-500 to-emerald-600"
  },
  {
    icon: Scan,
    title: "Controle de Acesso Facial",
    description: "Reconhecimento facial avançado com inteligência artificial para máxima segurança.",
    features: ["Reconhecimento facial IA", "Controle biométrico", "Integração em tempo real", "Anti-spoofing"],
    gradient: "from-purple-500 to-purple-600"
  }
];

const techStack = [
  { icon: Server, name: "Proxmox VE" },
  { icon: Scan, name: "Reconhecimento Facial" },
  { icon: Database, name: "Banco de Dados" },
  { icon: Shield, name: "Segurança Avançada" },
  { icon: Cloud, name: "Cloud Computing" },
  { icon: Eye, name: "Visão Computacional" }
];

const Services = () => {
  return (
    <section id="services" className="py-16 sm:py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(rgba(59,130,246,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.05)_1px,transparent_1px)] bg-[size:60px_60px]"></div>
        <div className="absolute top-20 right-20 w-72 h-72 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl animate-pulse-glow"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-full blur-3xl animate-pulse-glow" style={{animationDelay: '2s'}}></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 sm:mb-20 animate-fade-in px-4 sm:px-0">
          <div className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/30 text-blue-300 text-sm font-semibold mb-8 backdrop-blur-sm">
            <Server className="w-4 h-4 mr-2 animate-pulse" />
            Nossas Especialidades
          </div>
          
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black mb-8 text-white">
            Soluções <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">Avançadas</span> em TI
          </h2>
          
          <p className="text-xl sm:text-2xl text-slate-300 max-w-4xl mx-auto leading-relaxed font-light">
            Oferecemos um ecossistema tecnológico de <span className="text-cyan-400 font-semibold">última geração</span> para empresas que buscam 
            inovação, segurança e performance em suas operações digitais.
          </p>
        </div>
        
        {/* Featured Services - First Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 px-4 sm:px-0 justify-items-center max-w-5xl mx-auto">
          {services.filter(service => service.featured).map((service, index) => (
            <Card 
              key={index} 
              className="group relative overflow-hidden transition-all duration-500 animate-slide-up border-2 border-yellow-500/50 shadow-2xl hover:shadow-yellow-500/25 bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-sm glow-effect"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Featured Badge */}
              <div className="absolute top-4 right-4 z-20">
                <div className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg animate-pulse">
                  EM FOCO
                </div>
              </div>
              
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
              
              <CardHeader className="relative z-10 pb-4">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-2xl`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                
                <CardTitle className="text-2xl font-bold transition-colors duration-300 text-white group-hover:text-yellow-300">
                  {service.title}
                </CardTitle>
              </CardHeader>
              
              <CardContent className="relative z-10 space-y-6">
                <CardDescription className="text-lg leading-relaxed text-slate-300">
                  {service.description}
                </CardDescription>
                
                <div className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center text-sm text-slate-300">
                      <div className="w-1.5 h-1.5 rounded-full mr-3 transition-colors bg-yellow-500 group-hover:bg-orange-400"></div>
                      <span className="font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Regular Services - Second Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-16 sm:mb-20 px-4 sm:px-0 justify-items-center max-w-7xl mx-auto">
          {services.filter(service => !service.featured).map((service, index) => (
            <Card 
              key={index} 
              className="group relative overflow-hidden transition-all duration-500 animate-slide-up border-border/50 hover:border-primary/30 hover:shadow-xl glow-effect"
              style={{ animationDelay: `${(index + 3) * 150}ms` }}
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
              
              <CardHeader className="relative z-10 pb-4">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                
                <CardTitle className="text-2xl font-bold transition-colors duration-300 text-foreground group-hover:text-primary">
                  {service.title}
                </CardTitle>
              </CardHeader>
              
              <CardContent className="relative z-10 space-y-6">
                <CardDescription className="text-lg leading-relaxed text-muted-foreground">
                  {service.description}
                </CardDescription>
                
                <div className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full mr-3 transition-colors bg-primary group-hover:bg-accent"></div>
                      <span className="font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Tech Stack */}
        <div className="text-center animate-fade-in px-4 sm:px-0">
          <h3 className="text-2xl sm:text-3xl font-bold mb-8 sm:mb-12 text-white">
            Tecnologias de <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Ponta</span>
          </h3>
          
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {techStack.map((tech, index) => (
              <div 
                key={index}
                className="flex items-center px-6 sm:px-8 py-3 sm:py-4 rounded-2xl bg-slate-800/60 border border-slate-600/50 hover:border-cyan-500/50 hover:bg-slate-700/60 backdrop-blur-sm transition-all duration-300 group shadow-xl hover:shadow-cyan-500/25"
              >
                <tech.icon className="w-5 sm:w-6 h-5 sm:h-6 mr-3 sm:mr-4 text-cyan-400 group-hover:scale-110 group-hover:text-emerald-400 transition-all duration-300" />
                <span className="font-semibold text-slate-200 text-sm sm:text-base group-hover:text-white transition-colors">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;