export function Problem() {
  return (
    <section id="como-funciona" className="py-20 md:py-32 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <span className="inline-block px-4 py-1.5 rounded-full bg-ember/10 text-ember text-sm font-medium mb-4">
            O PROBLEMA
          </span>
          <h2 className="text-3xl md:text-4xl font-fraunces font-light text-balance">
            Por que <span className="font-bold text-ember">97%</span> não vendem nada online
          </h2>
          <p className="mt-4 text-lg text-clay max-w-2xl mx-auto">
            Não é falta de esforço. É seguir o caminho errado.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: '💸',
              title: 'Gastam o que não têm',
              desc: 'Colocam R$ 500+ no Facebook Ads antes de validar se alguém quer comprar. Queimam grana, desistem.'
            },
            {
              icon: '🎭',
              title: 'Acham que precisam aparecer',
              desc: 'Travam na câmera, perfeccionismo, vergonha. Mês passa, ano passa, zero produto lançado.'
            },
            {
              icon: '🤯',
              title: 'Complicam o simples',
              desc: 'Funis complexos, automações mirabolantes, 17 ferramentas. Paralisa na execução.'
            }
          ].map((item, i) => (
            <div 
              key={i} 
              className="p-8 rounded-2xl bg-cream border border-sand/50 hover:border-ember/30 transition-colors duration-300 hover-lift animate-slide-up"
              style={{animationDelay: `${i * 100}ms`}}
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-fraunces font-medium mb-2">{item.title}</h3>
              <p className="text-clay">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 p-8 md:p-12 rounded-2xl bg-gradient-to-r from-ember to-clay text-cream animate-fade-in">
          <div className="max-w-3xl">
            <h3 className="text-2xl md:text-3xl font-fraunces font-light mb-4">
              A verdade que ninguém te conta:
            </h3>
            <p className="text-lg opacity-90 mb-6">
              <strong>Produto digital não é sobre tecnologia. É sobre resolver um problema específico para alguém que tem pressa de resolver.</strong>
            </p>
            <p className="opacity-90">
              Quem vende todo dia não tem funil perfeito. Tem <strong>oferta clara + página que explica + checkout que funciona + tráfego constante</strong>.
              <br /><br />
              O método <span className="font-bold">Lança em 7 Dias</span> te dá exatamente isso. Nada mais, nada menos.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}