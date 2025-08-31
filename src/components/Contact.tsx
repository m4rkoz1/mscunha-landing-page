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
  { icon: Award, number: "20", label: "Anos de Experiência" },
  { icon: Clock, number: "24/7", label: "Suporte Técnico" }
];

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-slate-800 via-slate-900 to-slate-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(rgba(16,185,129,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.05)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
        <div className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-3xl animate-float" style={{animationDelay: '3s'}}></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 sm:mb-20 animate-fade-in px-4 sm:px-0">
          <div className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 border border-emerald-500/30 text-emerald-300 text-sm font-semibold mb-8 backdrop-blur-sm">
            <MessageSquare className="w-4 h-4 mr-2 animate-pulse" />
            Fale Conosco
          </div>
          
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black mb-8 text-white">
            Vamos <span className="bg-gradient-to-r from-emerald-400 via-cyan-300 to-blue-400 bg-clip-text text-transparent">Conversar</span>?
          </h2>
          
          <p className="text-xl sm:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed font-light">
            Pronto para transformar a <span className="text-emerald-400 font-semibold">infraestrutura de TI</span> da sua empresa? 
            Nossa equipe especializada está aqui para ajudar.
          </p>
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12 sm:mb-16 px-4 sm:px-0">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="text-center p-4 sm:p-6 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-12 sm:w-16 h-12 sm:h-16 mx-auto mb-3 sm:mb-4 bg-gradient-primary rounded-2xl flex items-center justify-center shadow-lg">
                <stat.icon className="w-6 sm:w-8 h-6 sm:h-8 text-white" />
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-emerald-400 mb-2">{stat.number}</div>
              <div className="text-slate-300 font-medium text-sm sm:text-base">{stat.label}</div>
            </div>
          ))}
        </div>
        
        {/* Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16 px-4 sm:px-0">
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
        

      </div>
    </section>
  );
};

export default Contact;