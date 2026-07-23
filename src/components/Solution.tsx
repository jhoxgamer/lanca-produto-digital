export function Solution() {
  return (
    <section id="como-funciona" className="py-20 md:py-32 px-6 bg-cream">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <span className="inline-block px-4 py-1.5 rounded-full bg-ember/10 text-ember text-sm font-medium mb-4">
            O MÉTODO 7D
          </span>
          <h2 className="text-3xl md:text-4xl font-fraunces font-light text-balance">
            Do zero à primeira venda em <span className="font-bold text-ember">7 dias</span>
          </h2>
          <p className="mt-4 text-lg text-clay max-w-2xl mx-auto">
            Um passo a passo validado que elimina adivinhação, técnica, vergonha e risco financeiro.
          </p>
        </div>

        <div className="space-y-12">
          {[
            {
              day: 'DIA 1',
              title: 'Ideia Validada em 30 min',
              desc: 'Framework "Problema → Solução → Pagamento" para encontrar sua oferta vencedora sem adivinhar.',
              icon: '🎯',
              color: 'ember'
            },
            {
              day: 'DIA 2',
              title: 'Produto Pronto (Sem Código)',
              desc: 'Templates prontos: eBook, checklist, planilha, mini-curso. Você só preenche os espaços.',
              icon: '📦',
              color: 'clay'
            },
            {
              day: 'DIA 3',
              title: 'Página de Vendas que Converte',
              desc: 'Copy + Design + Estrutura testada. Copia, cola, adapta. Zero conhecimento técnico.',
              icon: '📄',
              color: 'ember'
            },
            {
              day: 'DIA 4',
              title: 'Checkout + Entrega Automatizada',
              desc: 'Kiwify/Gumroad/Stripe configurado. Comprou, recebeu. Você dorme, o sistema entrega.',
              icon: '⚡',
              color: 'clay'
            },
            {
              day: 'DIA 5',
              title: 'Tráfego Orgânico que Vende',
              desc: 'Pinterest + Twitter + SEO. Scripts de post, templates de pin, cronograma 30 dias. R$ 0 em ads.',
              icon: '🌱',
              color: 'ember'
            },
            {
              day: 'DIA 6',
              title: 'E-mail que Nutre e Vende',
              desc: 'Sequência de 5 e-mails (Gancho → História → Prova → Oferta → Urgência). Automatizado no Kit/ConvertKit.',
              icon: '📧',
              color: 'clay'
            },
            {
              day: 'DIA 7',
              title: 'Primeira Venda + Escala',
              desc: 'Checklist de lançamento, métricas para acompanhar, como reinvestir lucro e escalar para R$ 10k/mês.',
              icon: '🚀',
              color: 'ember'
            }
          ].map((step, i) => (
            <div 
              key={i} 
              className="flex flex-col md:flex-row gap-8 items-start p-8 rounded-2xl bg-white border border-sand/50 hover:border-ember/30 transition-colors duration-300 animate-slide-up"
              style={{animationDelay: `${i * 100}ms`}}
            >
              <div className={`w-16 h-16 rounded-xl flex items-center justify-center text-3xl bg-${step.color}/10 flex-shrink-0`}>
                {step.icon}
              </div>
              <div className="flex-1 text-center md:text-left">
                <span className={`text-sm font-medium text-${step.color} uppercase tracking-wide`}>{step.day}</span>
                <h3 className="mt-2 text-xl font-fraunces font-medium">{step.title}</h3>
                <p className="mt-2 text-clay">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}