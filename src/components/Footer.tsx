import { Separator } from "@/components/ui/separator";

const Footer = () => {
  return (
    <footer className="bg-tech-secondary text-white py-12">
      <div className="container mx-auto px-6">
        <div className="text-center space-y-6">
          <div>
            <h3 className="text-2xl font-bold bg-tech-gradient bg-clip-text text-transparent mb-2">
              MS Cunha
            </h3>
            <p className="text-white/70 max-w-md mx-auto">
              Soluções completas em TI para o crescimento do seu negócio
            </p>
          </div>
          
          <Separator className="bg-white/20" />
          
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-white/60 text-sm">
              © 2024 MS Cunha. Todos os direitos reservados.
            </div>
            
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6 text-sm text-white/70">
              <span>contato@mscunha.com</span>
              <span className="hidden md:block">•</span>
              <span>(21) 99861-3487</span>
              <span className="hidden md:block">•</span>
              <span>mscunha.com</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;