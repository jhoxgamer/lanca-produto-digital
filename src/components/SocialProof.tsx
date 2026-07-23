export function SocialProof() {
  const testimonials = [
    {
      name: 'Mariana S.',
      role: 'Professora → R$ 4.2k/mês',
      avatar: 'MS',
      text: '"Fiz meu primeiro checklist de organização de estudos no Dia 2. Vendi 3 no Dia 6. Hoje tenho 4 produtos e vivo disso. O método tira a paralisia."',
      result: 'R$ 12.600 em 90 dias'
    },
    {
      name: 'Rafael K.',
      role: 'Mecânico → R$ 8.1k/mês',
      avatar: 'RK',
      text: '"Nunca tinha feito nada online. Dia 3 a página tava no ar. Dia 7 primeira venda de R$ 97. O template de página vale o curso sozinho."',
      result: 'R$ 24.300 em 90 dias'
    },
    {
      name: 'Juliana P.',
      role: 'Mãe em casa → R$ 3.7k/mês',
      avatar: 'JP',
      text: '"1h/dia enquanto bebê dormia. Planilha de controle financeiro para famílias. Vendia 1 por dia na semana 2. Escalou só fazendo mais pins."',
      result: 'R$ 11.100 em 90 dias'
    }
  ];

  const stats = [
    { value: '147+', label: 'Alunos ativos' },
    { value: 'R$ 230k+', label: 'Em vendas orgânicas' },
    { value: '94%', label: 'Fazem 1ª venda em 14 dias' },
    { value: '4.8/5', label: 'Nota de satisfação' }
  ];

  return (
    <section id="depoimentos" className="py-20 md:py-32 px-6 bg-noir text-cream">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <span className="inline-block px-4 py-1.5 rounded-full bg-ember/10 text-ember text-sm font-medium mb-4">
            RESULTADOS REAIS
          </span>
          <h2 className="text-3xl md:text-4xl font-fraunces font-light text-balance">
            Pessoas normais, <span className="font-bold text-ember">resultados reais</span>
          </h2>
          <p className="mt-4 text-lg text-sand max-w-2xl mx-auto">
            Sem atores, sem prints comprados. Alunos que aplicaram e mandaram print no WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 animate-fade-in">
          {stats.map((stat, i) => (
            <div 
              key={i} 
              className="p-6 rounded-2xl bg-cream/5 border border-clay/20 text-center hover:border-ember/30 transition-colors animate-slide-up"
              style={{animationDelay: `${i * 100}ms`}}
            >
              <div className="text-3xl md:text-4xl font-fraunces font-bold text-ember">{stat.value}</div>
              <div className="text-sm text-sand mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div 
              key={i} 
              className="p-8 rounded-2xl bg-cream/5 border border-clay/20 hover:border-ember/30 transition-all duration-300 hover-lift animate-slide-up"
              style={{animationDelay: `${i * 100}ms`}}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-ember to-clay flex items-center justify-center font-bold text-xl">
                  {t.avatar}
                </div>
                <div>
                  <div className="font-medium text-cream">{t.name}</div>
                  <div className="text-sm text-ember">{t.role}</div>
                </div>
              </div>
              <p className="text-sand mb-6 italic">"{t.text}"</p>
              <div className="pt-4 border-t border-clay/20">
                <span className="font-medium text-ember">{t.result}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}