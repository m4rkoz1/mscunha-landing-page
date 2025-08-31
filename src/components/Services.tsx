import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Server, Shield, Monitor, Key } from "lucide-react";

const services = [
  {
    icon: Server,
    title: "Infraestrutura de TI",
    description: "Planejamento, implementação e manutenção de infraestrutura tecnológica completa para sua empresa.",
    features: ["Análise de necessidades", "Configuração de redes", "Manutenção preventiva"]
  },
  {
    icon: Shield,
    title: "Segurança Eletrônica",
    description: "Sistemas de videomonitoramento e segurança eletrônica com tecnologia de ponta.",
    features: ["Câmeras de segurança", "Sistemas de alarme", "Monitoramento 24/7"]
  },
  {
    icon: Monitor,
    title: "Servidores Físicos e Virtuais",
    description: "Criação, configuração e gerenciamento de servidores físicos e ambientes virtualizados.",
    features: ["Virtualização", "Backup automático", "Alta disponibilidade"]
  },
  {
    icon: Key,
    title: "Controle de Acesso",
    description: "Soluções inteligentes para controle de acesso e segurança perimetral.",
    features: ["Biometria", "Cartões de acesso", "Integração com sistemas"]
  }
];

const Services = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Nossos <span className="bg-tech-gradient bg-clip-text text-transparent">Serviços</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Oferecemos soluções completas em tecnologia da informação para empresas de todos os portes
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-tech-glow transition-all duration-300 animate-slide-up border-border/50 hover:border-primary/30"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <CardHeader className="text-center">
                <div className="mx-auto w-16 h-16 bg-tech-gradient rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {service.description}
                </CardDescription>
                <ul className="text-sm text-muted-foreground space-y-1">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center justify-center">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;