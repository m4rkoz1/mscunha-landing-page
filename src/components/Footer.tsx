import { Separator } from "@/components/ui/separator";
import logo from "@/assets/logo-ms-cunha.png";
import { Mail, Phone, ExternalLink } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand Section */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <img src={logo} alt="MS Cunha" className="h-10 w-auto" />
              <span className="text-2xl font-bold font-mono">MS Cunha</span>
            </div>
            
            <p className="text-slate-300 leading-relaxed">
              Especialistas em infraestrutura de TI, oferecendo soluções tecnológicas 
              inovadoras para o crescimento sustentável do seu negócio.
            </p>
            
            <div className="flex items-center text-sm text-slate-400">
              <div className="w-2 h-2 bg-emerald-500 rounded-full mr-2 animate-pulse"></div>
              Sistema online e operacional
            </div>
          </div>
          
          {/* Services */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-white">Serviços</h3>
            <div className="space-y-3">
              {[
                "Infraestrutura de TI",
                "Segurança Eletrônica",
                "Servidores & Virtualização",
                "Controle de Acesso",
                "Suporte Técnico 24/7"
              ].map((service, index) => (
                <div key={index} className="flex items-center text-slate-300 hover:text-white transition-colors cursor-pointer">
                  <div className="w-1 h-1 bg-blue-500 rounded-full mr-3"></div>
                  {service}
                </div>
              ))}
            </div>
          </div>
          
          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-white">Contato Direto</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-slate-300 hover:text-white transition-colors cursor-pointer group"
                   onClick={() => window.open('mailto:contato@mscunha.com', '_blank')}>
                <Mail className="w-5 h-5 text-blue-500 group-hover:scale-110 transition-transform" />
                <span>contato@mscunha.com</span>
                <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              
              <div className="flex items-center space-x-3 text-slate-300 hover:text-white transition-colors cursor-pointer group"
                   onClick={() => window.open('https://wa.me/5521998613487', '_blank')}>
                <Phone className="w-5 h-5 text-emerald-500 group-hover:scale-110 transition-transform" />
                <span>(21) 99861-3487</span>
                <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              
              <div className="flex items-center space-x-3 text-slate-300 hover:text-white transition-colors cursor-pointer group"
                   onClick={() => window.open('https://mscunha.com', '_blank')}>
                <ExternalLink className="w-5 h-5 text-purple-500 group-hover:scale-110 transition-transform" />
                <span>mscunha.com</span>
              </div>
            </div>
            
            <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
              <div className="text-sm text-slate-400 mb-2">Horário de Atendimento</div>
              <div className="text-white font-medium">Segunda a Sexta: 8h às 18h</div>
              <div className="text-emerald-400 text-sm">Suporte de emergência 24/7</div>
            </div>
          </div>
        </div>
        
        <Separator className="bg-slate-700 mb-8" />
        
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-slate-400 text-sm">
            © 2024 MS Cunha - Soluções em TI. Todos os direitos reservados.
          </div>
          
          <div className="flex items-center space-x-6 text-sm text-slate-400">
            <span className="hover:text-white transition-colors cursor-pointer">Política de Privacidade</span>
            <span>•</span>
            <span className="hover:text-white transition-colors cursor-pointer">Termos de Uso</span>
            <span>•</span>
            <div className="flex items-center">
              <span>Desenvolvido com</span>
              <span className="text-red-500 mx-1">♥</span>
              <span>pela MS Cunha</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;