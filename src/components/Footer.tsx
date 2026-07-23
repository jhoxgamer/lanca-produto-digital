export function Footer() {
  return (
    <footer className="py-12 px-6 bg-noir text-cream border-t border-clay/20">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div>
            <h3 className="font-fraunces text-2xl font-light mb-4">Lança Produto 7D</h3>
            <p className="text-sand text-sm leading-relaxed">
              Método validado para criar e vender seu primeiro produto digital em 7 dias.
              Sem ads, sem aparecer, sem tecnologia. Só execução.
            </p>
          </div>
          <div>
            <h4 className="font-medium mb-4">Links Rápidos</h4>
            <ul className="space-y-2 text-sm text-sand">
              <li><a href="#como-funciona" className="hover:text-ember transition-colors">Como Funciona</a></li>
              <li><a href="#depoimentos" className="hover:text-ember transition-colors">Depoimentos</a></li>
              <li><a href="#checkout" className="hover:text-ember transition-colors">Preços</a></li>
              <li><a href="#" className="hover:text-ember transition-colors">Garantia 7 Dias</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-4">Contato</h4>
            <ul className="space-y-2 text-sm text-sand">
              <li>suporte@lancaproduto7d.com</li>
              <li>WhatsApp: +55 11 99999-9999</li>
              <li>Seg-Sex, 9h-18h</li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-clay/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-clay">
            © 2025 Lança Produto 7D. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-6 text-sm text-clay">
            <a href="#" className="hover:text-ember transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-ember transition-colors">Política de Privacidade</a>
            <a href="#" className="hover:text-ember transition-colors">Aviso Legal</a>
          </div>
        </div>
      </div>
    </footer>
  );
}