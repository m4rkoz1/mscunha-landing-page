import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Phone, MapPin, MessageSquare, Clock, Users, Award, ExternalLink } from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    title: "E-mail Corporativo",
    value: "contato@mscunha.com",
    description: "Resposta em até 2 horas",
    action: () => window.open('mailto:contato@mscunha.com', '_blank')
  },
  {
    icon: Phone,
    title: "WhatsApp Business",
    value: "(21) 99861-3487",
    description: "Atendimento imediato",
    action: () => window.open('https://wa.me/5521998613487', '_blank')
  },
  {
    icon: MapPin,
    title: "Portal Online",
    value: "mscunha.com",
    description: "Acesse nosso site oficial",
    action: () => window.open('https://mscunha.com', '_blank')
  }
];

const stats = [
  { icon: Users, number: "50+", label: "Clientes Atendidos" },
  { icon: Award, number: "5+", label: "Anos de Experiência" },
  { icon: Clock, number: "24/7", label: "Suporte Técnico" }
];

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20 animate-fade-in">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            <MessageSquare className="w-4 h-4 mr-2" />
            Fale Conosco
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Vamos <span className="bg-gradient-primary bg-clip-text text-transparent">Conversar</span>?
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Pronto para transformar a infraestrutura de TI da sua empresa? 
            Nossa equipe especializada está aqui para ajudar.
          </p>
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="text-center p-6 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-primary rounded-2xl flex items-center justify-center shadow-lg">
                <stat.icon className="w-8 h-8 text-white" />
              </div>
              <div className="text-3xl font-bold text-foreground mb-2">{stat.number}</div>
              <div className="text-muted-foreground font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
        
        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {contactInfo.map((contact, index) => (
            <Card 
              key={index}
              className="group cursor-pointer hover:shadow-xl transition-all duration-500 animate-slide-up border-border/50 hover:border-primary/30 glow-effect overflow-hidden"
              style={{ animationDelay: `${index * 150}ms` }}
              onClick={contact.action}
            >
              {/* Gradient Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <CardHeader className="text-center pb-4 relative z-10">
                <div className="mx-auto w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <contact.icon className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {contact.title}
                </CardTitle>
              </CardHeader>
              
              <CardContent className="text-center pt-0 relative z-10 space-y-3">
                <div className="text-lg font-semibold text-foreground">{contact.value}</div>
                <CardDescription className="text-muted-foreground">
                  {contact.description}
                </CardDescription>
                <div className="flex items-center justify-center text-primary group-hover:text-accent transition-colors">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  <span className="text-sm font-medium">Acessar</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* CTA Section */}
        <Card className="relative overflow-hidden shadow-xl animate-slide-up border-primary/20" style={{ animationDelay: '500ms' }}>
          {/* Animated Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-accent bg-[length:400%_400%] animate-gradient-shift"></div>
          <div className="absolute inset-0 bg-black/20"></div>
          
          <CardHeader className="text-center relative z-10 text-white">
            <CardTitle className="text-3xl md:text-4xl font-bold flex items-center justify-center mb-4">
              <MessageSquare className="w-8 h-8 mr-3" />
              Consultoria Especializada
            </CardTitle>
            <CardDescription className="text-white/90 text-xl max-w-2xl mx-auto">
              Nossa equipe técnica possui certificações internacionais e anos de experiência 
              em projetos de infraestrutura empresarial.
            </CardDescription>
          </CardHeader>
          
          <CardContent className="text-center space-y-8 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-white/90 max-w-2xl mx-auto">
              <div className="space-y-2">
                <div className="font-semibold">Diagnóstico Gratuito</div>
                <div className="text-sm">Análise completa da sua infraestrutura atual</div>
              </div>
              <div className="space-y-2">
                <div className="font-semibold">Proposta Personalizada</div>
                <div className="text-sm">Soluções sob medida para seu negócio</div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button 
                size="lg"
                variant="secondary"
                className="bg-white hover:bg-white/90 text-primary border-0 shadow-lg hover:scale-105 transition-all duration-300 px-8 py-4"
                onClick={() => window.open('https://wa.me/5521998613487', '_blank')}
              >
                <Phone className="w-5 h-5 mr-3" />
                Iniciar Conversa no WhatsApp
              </Button>
              
              <Button 
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10 hover:border-white/50 px-8 py-4 transition-all duration-300"
                onClick={() => window.open('mailto:contato@mscunha.com', '_blank')}
              >
                <Mail className="w-5 h-5 mr-3" />
                Solicitar Orçamento
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Contact;