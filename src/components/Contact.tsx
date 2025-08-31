import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Phone, MapPin, MessageSquare } from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    title: "E-mail",
    value: "contato@mscunha.com",
    action: () => window.open('mailto:contato@mscunha.com', '_blank')
  },
  {
    icon: Phone,
    title: "WhatsApp",
    value: "(21) 99861-3487",
    action: () => window.open('https://wa.me/5521998613487', '_blank')
  },
  {
    icon: MapPin,
    title: "Website",
    value: "mscunha.com",
    action: () => window.open('https://mscunha.com', '_blank')
  }
];

const Contact = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Entre em <span className="bg-tech-gradient bg-clip-text text-transparent">Contato</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Pronto para transformar sua infraestrutura de TI? Vamos conversar sobre suas necessidades
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {contactInfo.map((contact, index) => (
              <Card 
                key={index}
                className="group cursor-pointer hover:shadow-tech transition-all duration-300 animate-slide-up border-border/50 hover:border-primary/30"
                style={{ animationDelay: `${index * 100}ms` }}
                onClick={contact.action}
              >
                <CardHeader className="text-center pb-4">
                  <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                    <contact.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg text-foreground">{contact.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center pt-0">
                  <CardDescription className="text-muted-foreground font-medium group-hover:text-primary transition-colors">
                    {contact.value}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <Card className="bg-tech-gradient text-white shadow-tech-glow animate-slide-up" style={{ animationDelay: '300ms' }}>
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-bold flex items-center justify-center">
                <MessageSquare className="w-6 h-6 mr-2" />
                Atendimento Especializado
              </CardTitle>
              <CardDescription className="text-white/80 text-lg">
                Nossa equipe está pronta para atender suas demandas em TI
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center space-y-6">
              <p className="text-white/90 leading-relaxed">
                Com anos de experiência no mercado, oferecemos consultoria personalizada e soluções 
                que realmente fazem a diferença para o seu negócio.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg"
                  variant="secondary"
                  className="bg-white/20 hover:bg-white/30 text-white border-white/30 hover:border-white/50"
                  onClick={() => window.open('https://wa.me/5521998613487', '_blank')}
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Chamar no WhatsApp
                </Button>
                
                <Button 
                  size="lg"
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10 hover:border-white/50"
                  onClick={() => window.open('mailto:contato@mscunha.com', '_blank')}
                >
                  <Mail className="w-5 h-5 mr-2" />
                  Enviar E-mail
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;