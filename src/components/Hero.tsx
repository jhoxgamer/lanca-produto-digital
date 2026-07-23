export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-cream via-sand/50 to-cream" />
      <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-30" />
      
      <div className="relative max-w-6xl mx-auto px-6 py-20 text-center">
        <div className="animate-fade-in mb-8">
          <span className="inline-block px-4 py-2 rounded-full bg-ember/10 text-ember text-sm font-medium tracking-wide">
            MÉTODO VALIDADO • 147+ ALUNOS • R$ 0 INVESTIMENTO INICIAL
          </span>
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-fraunces font-light leading-[1.1] text-balance animate-slide-up">
          Lance seu <span className="font-bold">Produto Digital</span> em <span className="text-ember">7 Dias</span>
        </h1>
        
        <p className="mt-8 text-lg md:text-xl text-clay max-w-3xl mx-auto animate-slide-up" style={{animationDelay: '100ms'}}>
          Do zero à primeira venda sem gastar com tráfego, sem aparecer, sem conhecimento técnico.
          <br /><br />
          <span className="font-inter font-medium text-noir">Método passo a passo que já gerou R$ 230k+ em vendas orgânicas.</span>
        </p>
        
        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{animationDelay: '200ms'}}>
          <a 
            href="#checkout"
            className="group px-8 py-4 rounded-lg bg-ember text-cream font-inter font-medium text-lg hover-lift hover-glow transition-all duration-300 border-2 border-ember hover:bg-ember/90"
          >
            Quero meu Primeiro Produto →
          </a>
          <a 
            href="#como-funciona"
            className="px-8 py-4 rounded-lg border-2 border-clay text-clay font-inter font-medium text-lg hover-lift hover:bg-clay/10 transition-all duration-300"
          >
            Ver Como Funciona
          </a>
        </div>
        
        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-sm text-clay animate-fade-in" style={{animationDelay: '300ms'}}>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-ember animate-pulse" />
            <span>Sem investimento em ads</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-ember animate-pulse" style={{animationDelay: '200ms'}} />
            <span>Sem aparecer no rosto</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-ember animate-pulse" style={{animationDelay: '400ms'}} />
            <span>Primeira venda em 7 dias</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-ember animate-pulse" style={{animationDelay: '600ms'}} />
            <span>Garantia 7 dias</span>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-clay" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}