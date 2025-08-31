import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Server, Shield, Monitor, Key, Code, Cloud, Lock, Database } from "lucide-react";

const services = [
  {
    icon: Server,
    title: "Infraestrutura de TI",
    description: "Arquitetura tecnológica robusta e escalável para o crescimento do seu negócio.",
    features: ["Análise de infraestrutura", "Configuração de redes", "Monitoramento 24/7"],
    gradient: "from-blue-500 to-blue-600"
  },
  {
    icon: Shield,
    title: "Segurança Eletrônica",
    description: "Sistemas avançados de videomonitoramento e proteção perimetral.",
    features: ["CFTV Inteligente", "Controle de acesso", "Alarmes integrados"],
    gradient: "from-emerald-500 to-emerald-600"
  },
  {
    icon: Cloud,
    title: "Servidores & Cloud",
    description: "Virtualização, cloud computing e backup automático para máxima disponibilidade.",
    features: ["Virtualização VMware", "Backup automatizado", "Alta disponibilidade"],
    gradient: "from-purple-500 to-purple-600"
  },
  {
    icon: Lock,
    title: "Controle de Acesso",
    description: "Soluções biométricas e sistemas inteligentes de controle perimetral.",
    features: ["Biometria avançada", "Cartões inteligentes", "Integração completa"],
    gradient: "from-orange-500 to-orange-600"
  }
];

const techStack = [
  { icon: Code, name: "Desenvolvimento" },
  { icon: Database, name: "Banco de Dados" },
  { icon: Shield, name: "Segurança" },
  { icon: Cloud, name: "Cloud Computing" }
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20 animate-fade-in">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <Server className="w-4 h-4 mr-2" />
            Nossas Especialidades
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Soluções <span className="bg-gradient-primary bg-clip-text text-transparent">Completas</span> em TI
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Oferecemos um ecossistema tecnológico integrado para empresas que buscam 
            inovação, segurança e performance em suas operações digitais.
          </p>
        </div>
        
        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="group relative overflow-hidden hover:shadow-xl transition-all duration-500 animate-slide-up border-border/50 hover:border-primary/30 glow-effect"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
              
              <CardHeader className="relative z-10 pb-4">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                
                <CardTitle className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </CardTitle>
              </CardHeader>
              
              <CardContent className="relative z-10 space-y-6">
                <CardDescription className="text-muted-foreground text-lg leading-relaxed">
                  {service.description}
                </CardDescription>
                
                <div className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mr-3 group-hover:bg-accent transition-colors"></div>
                      <span className="font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Tech Stack */}
        <div className="text-center animate-fade-in">
          <h3 className="text-2xl font-semibold mb-8 text-foreground">
            Tecnologias que <span className="text-primary">Dominamos</span>
          </h3>
          
          <div className="flex flex-wrap justify-center gap-6">
            {techStack.map((tech, index) => (
              <div 
                key={index}
                className="flex items-center px-6 py-3 rounded-full bg-card border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300 group"
              >
                <tech.icon className="w-5 h-5 mr-3 text-primary group-hover:scale-110 transition-transform" />
                <span className="font-medium text-foreground">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;