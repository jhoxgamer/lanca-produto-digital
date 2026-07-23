export function CTA() {
  const packages = [
    {
      name: 'ESSENCIAL',
      price: 'R$ 147',
      originalPrice: 'R$ 297',
      features: [
        'Método 7 Dias completo (PDF + Vídeos)',
        'Templates: Produto, Página, E-mails',
        'Checklist de lançamento dia a dia',
        'Acesso vitalício + atualizações',
        'Garantia 7 dias'
      ],
      cta: 'Começar Agora',
      popular: false
    },
    {
      name: 'COMPLETO',
      price: 'R$ 297',
      originalPrice: 'R$ 597',
      features: [
        'Tudo do Essencial +',
        'Pack 50 Templates Pinterest/Instagram',
        'Scripts de Copy para cada dia',
        'Planilha de Métricas + Dashboard Notion',
        'Comunidade privada (Discord)',
        '2 Sessões de tira-dúvidas ao vivo/mês',
        'Suporte prioritário por 90 dias'
      ],
      cta: 'Quero o Completo',
      popular: true
    },
    {
      name: 'IMPLEMENTAÇÃO',
      price: 'R$ 497',
      originalPrice: 'R$ 1.497',
      features: [
        'Tudo do Completo +',
        'Nós construímos sua página de vendas',
        'Seu checkout configurado e testado',
        'Seus 30 pins Pinterest criados por nós',
        'Sequência de 5 e-mails escrita para você',
        'Revisão completa do seu lançamento',
        'Acompanhamento 30 dias via WhatsApp'
      ],
      cta: 'Fazer Comigo',
      popular: false
    }
  ];

  return (
    <section id="checkout" className="py-20 md:py-32 px-6 bg-cream">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <span className="inline-block px-4 py-1.5 rounded-full bg-ember/10 text-ember text-sm font-medium mb-4">
            ESCOLHA SEU PLANO
          </span>
          <h2 className="text-3xl md:text-4xl font-fraunces font-light text-balance">
            Comece hoje. <span className="font-bold text-ember">Primeira venda em 7 dias.</span>
          </h2>
          <p className="mt-4 text-lg text-clay max-w-2xl mx-auto">
            Risco zero: se não fizer sua primeira venda seguindo o método, devolvemos 100% do seu dinheiro.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {packages.map((pkg, i) => (
            <div 
              key={i} 
              className={`relative p-8 rounded-2xl bg-white border-2 transition-all duration-300 hover-lift animate-slide-up ${
                pkg.popular 
                  ? 'border-ember shadow-[0_0_40px_rgba(232,93,58,0.15)]' 
                  : 'border-sand/50 hover:border-clay/30'
              }`}
              style={{animationDelay: `${i * 100}ms`}}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-ember text-cream text-sm font-medium rounded-full">
                  MAIS ESCOLHIDO
                </div>
              )}
              
              <div className="text-center mb-6">
                <h3 className="font-fraunces text-2xl font-medium">{pkg.name}</h3>
                <div className="mt-4 flex items-baseline justify-center gap-2">
                  <span className="text-4xl font-bold text-noir">{pkg.price}</span>
                  <span className="text-clay line-through text-lg">{pkg.originalPrice}</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {pkg.features.map((feat, fi) => (
                  <li key={fi} className="flex items-start gap-3 text-clay text-sm">
                    <svg className="w-5 h-5 text-ember flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feat}
                  </li>
                ))}
              </ul>

              <a 
                href="https://gumroad.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className={`block w-full py-4 px-6 rounded-lg text-center font-inter font-medium text-lg transition-all duration-300 ${
                  pkg.popular 
                    ? 'bg-ember text-cream hover:bg-ember/90 hover-glow' 
                    : 'bg-noir text-cream hover:bg-noir/90'
                }`}
              >
                {pkg.cta}
              </a>

              <p className="mt-4 text-center text-xs text-clay">
                Pagamento seguro via Kiwify/Gumroad • Acesso imediato
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center animate-fade-in">
          <p className="text-clay mb-4">
            <strong className="text-noir">Garantia Incondicional de 7 Dias:</strong> Aplica o método, se não vender, devolve 100%. Simples assim.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-clay">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-ember" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Pagamento 100% seguro
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-ember" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              Acesso vitalício
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-ember" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Suporte por e-mail
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}