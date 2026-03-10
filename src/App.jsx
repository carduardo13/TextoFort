import React, { useEffect, useRef, useState } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Brain, Sparkles, Target, Activity, FileText } from 'lucide-react';
import './index.css';
import Quiz from './Quiz';

gsap.registerPlugin(ScrollTrigger);

// --- Componentes Compartilhados ---

const NoiseOverlay = () => (
  <svg className="noise-overlay" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <filter id="noiseFilter">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
    </filter>
    <rect width="100%" height="100%" filter="url(#noiseFilter)" />
  </svg>
);

const Navbar = () => {
  const navRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    let ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 'top -50',
        end: 99999,
        toggleClass: { className: 'nav-scrolled', targets: navRef.current },
      });
    }, navRef);
    return () => ctx.revert();
  }, []);

  return (
    <nav
      ref={navRef}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-4xl rounded-full py-4 px-8 flex justify-between items-center transition-all duration-500 bg-transparent text-foreground [&.nav-scrolled]:bg-background/80 [&.nav-scrolled]:backdrop-blur-xl [&.nav-scrolled]:border [&.nav-scrolled]:border-white/10"
    >
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo(0, 0)}>
         {/* Tentativa de carregar a Logo. Se falhar, mostra o fallback do texto TextoFort */}
         <img src="/logo.png" alt="TextoFort" className="h-8" onError={(e) => { 
             e.target.style.display='none'; 
             e.target.nextSibling.style.display='flex'; 
          }} />
         <div className="hidden font-bold text-xl tracking-tighter items-center gap-2">
            <Sparkles className="w-5 h-5 text-accent" />
            Texto<span className="text-accent">Fort</span>
         </div>
      </div>
      
      <div className="hidden md:flex items-center gap-8 text-sm font-medium">
        <a href="#funcionalidades" className="hover:text-accent transition-colors">Método</a>
        <a href="#manifesto" className="hover:text-accent transition-colors">Visão</a>
        <a href="#protocolo" className="hover:text-accent transition-colors">Como Funciona</a>
      </div>
      
      <button onClick={() => navigate('/quiz')} className="group relative overflow-hidden bg-accent text-white px-6 py-2 rounded-full font-medium text-sm transition-transform hover:scale-105 duration-300">
        <span className="relative z-10 flex items-center gap-2">
          Descobrir Nota <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </span>
        <div className="absolute inset-0 bg-accent-glow translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
      </button>
    </nav>
  );
};


// --- Hero Section ---

const Hero = () => {
  const navigate = useNavigate();
  const container = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.hero-anim', 
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.15, ease: 'power3.out', delay: 0.2 }
      );
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} className="relative min-h-[100dvh] flex items-end pb-24 px-6 md:px-16 overflow-hidden bg-black pt-32">
      <div className="absolute inset-0 z-0 opacity-0 animate-in fade-in duration-1000 fill-mode-forwards">
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent z-10" />
        <div className="absolute inset-0 bg-accent/10 mix-blend-overlay z-10" />
        <img 
          src="https://images.unsplash.com/photo-1620121692029-d088224ddc74?q=80&w=2832&auto=format&fit=crop" 
          alt="Neon Technology Background" 
          className="w-full h-full object-cover opacity-60 mix-blend-screen mix-blend-lighten"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(91,124,255,0.1)_0%,transparent_70%)] z-10" />
      </div>

      <div className="relative z-20 w-full max-w-7xl mx-auto flex flex-col items-center text-center gap-8">
        <div className="max-w-4xl flex flex-col items-center">
          <div className="hero-anim opacity-0 inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/40 bg-accent/10 text-accent text-xs font-data mb-8 font-medium">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse shadow-neon" />
            SISTEMA DE ANÁLISE ATIVO
          </div>
          <h1 className="hero-anim opacity-0 text-5xl md:text-7xl font-bold tracking-tighter leading-[1.1] mb-6 text-balance">
            Descubra sua nota real além da <br />
            <span className="font-drama text-6xl md:text-8xl text-accent-glow font-normal px-4">média.</span>
          </h1>
          <p className="hero-anim opacity-0 text-lg md:text-xl text-foreground/70 max-w-2xl font-light mb-10 text-balance">
            IA analisa estrutura, argumentação e gramática em segundos. Receba correções inteligentes e treine com simulações reais para alcançar nota 900 no ENEM com o <strong className="text-white">TextoFort</strong>.
          </p>
          <div className="hero-anim opacity-0 flex flex-col sm:flex-row gap-4">
            <button onClick={() => navigate('/quiz')} className="group relative overflow-hidden bg-white text-black px-8 py-4 rounded-full font-medium text-lg transition-transform hover:scale-105 duration-300 shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:shadow-[0_0_40px_rgba(255,255,255,0.4)]">
              <span className="relative z-10 flex items-center justify-center gap-2">
                Descobrir minha nota <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};


// --- Features Cards ---
const DiagnosticShuffler = () => {
    // ... (Mantendo a mesma lógica interativa da versão anterior, limpa e funcional)
    const [items, setItems] = useState([
      { id: 1, title: 'Competência 1', score: 180, status: 'Gramática excelente', color: 'text-green-400' },
      { id: 2, title: 'Competência 2', score: 160, status: 'Fuga parcial do tema', color: 'text-amber-400' },
      { id: 3, title: 'Competência 3', score: 200, status: 'Argumentação impecável', color: 'text-green-400' },
    ]);
  
    useEffect(() => {
      const interval = setInterval(() => {
        setItems(current => {
          const newArray = [...current];
          const last = newArray.pop();
          newArray.unshift(last);
          return newArray;
        });
      }, 3000);
      return () => clearInterval(interval);
    }, []);
  
    return (
      <div className="relative h-64 w-full perspective-1000 flex items-center justify-center">
        {items.map((item, index) => {
          const isTop = index === 0;
          const isMiddle = index === 1;
          return (
            <div 
              key={item.id}
              className={`absolute w-full max-w-[280px] p-5 rounded-2xl border border-white/5 bg-background shadow-xl backdrop-blur-md transition-all duration-[600ms] ease-out-back ${
                isTop ? 'z-30 translate-y-0 scale-100 opacity-100' : 
                isMiddle ? 'z-20 translate-y-4 scale-95 opacity-60' : 
                'z-10 translate-y-8 scale-90 opacity-20'
              }`}
               style={{ transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }}
            >
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-data text-foreground/50">{item.title}</span>
                <Activity className={`w-4 h-4 ${item.color}`} />
              </div>
              <div className="text-3xl font-bold font-sora mb-1 tracking-tight">{item.score}<span className="text-sm font-light text-foreground/40">/200</span></div>
              <div className={`text-xs ${item.color} bg-white/5 px-2 py-1 rounded inline-flex`}>{item.status}</div>
            </div>
          );
        })}
      </div>
    );
  };
  
const TelemetryTypewriter = () => {
    const fullText = "Identificamos um erro de regência na linha 14: 'Assistir o filme' deve ser 'Assistir ao filme'. Além disso, o segundo parágrafo carece de um conectivo de oposição (sugerido: 'Por outro lado'). Reestruturando...";
    const [displayedText, setDisplayedText] = useState("");
    const [index, setIndex] = useState(0);
  
    useEffect(() => {
      if (index < fullText.length) {
        const timeout = setTimeout(() => {
          setDisplayedText(prev => prev + fullText[index]);
          setIndex(index + 1);
        }, 30);
        return () => clearTimeout(timeout);
      } else {
          const resetInterval = setTimeout(() => { setDisplayedText(""); setIndex(0); }, 5000);
          return () => clearTimeout(resetInterval);
      }
    }, [index, fullText]);
  
    return (
      <div className="h-64 w-full bg-[#050508] border border-white/10 rounded-2xl p-6 relative overflow-hidden font-data text-sm">
        <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-2">
           <div className="w-2 h-2 rounded-full bg-accent animate-pulse shadow-neon" />
           <span className="text-xs text-foreground/50 uppercase tracking-widest">Live Feed de Análise</span>
        </div>
        <div className="text-cyan leading-relaxed">
          {displayedText}
          <span className="inline-block w-2 h-4 bg-accent ml-1 animate-pulse" />
        </div>
      </div>
    );
};
  
const CursorProtocolScheduler = () => {
      const days = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
      const containerRef = useRef(null);
  
      useEffect(() => {
          let ctx = gsap.context(() => {
              const tl = gsap.timeline({ repeat: -1 });
              tl.to('.cursor-svg', { opacity: 1, duration: 0.5 })
                .to('.cursor-svg', { x: 120, y: 50, duration: 1.5, ease: "power2.inOut" })
                .to('.cursor-svg', { scale: 0.8, duration: 0.1 })
                .to('.day-target', { backgroundColor: 'var(--accent)', color: '#fff', scale: 1.1, duration: 0.2 }, '<')
                .to('.cursor-svg', { scale: 1, duration: 0.1 })
                .to('.day-target', { scale: 1, duration: 0.2 }, '<')
                .to('.cursor-svg', { x: 200, y: 180, duration: 1.2, ease: "power2.inOut", delay: 0.5 })
                .to('.cursor-svg', { scale: 0.8, duration: 0.1 })
                .to('.save-btn', { backgroundColor: 'var(--accent)', scale: 0.95, duration: 0.2 }, '<')
                .to('.cursor-svg', { scale: 1, duration: 0.1 })
                .to('.save-btn', { scale: 1, duration: 0.2 }, '<')
                .to('.cursor-svg', { opacity: 0, duration: 0.5, delay: 0.5 })
                .set('.cursor-svg', { x: 0, y: 0 })
                .set('.day-target', { backgroundColor: 'rgba(255,255,255,0.05)', color: 'var(--foreground)'})
                .set('.save-btn', { backgroundColor: 'transparent' });
          }, containerRef);
          return () => ctx.revert();
      }, []);
  
      return (
          <div ref={containerRef} className="h-64 w-full bg-background border border-white/10 rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between">
              <div>
                  <div className="text-xs font-data text-foreground/50 mb-4">CRONOGRAMA DE TREINOS</div>
                  <div className="grid grid-cols-7 gap-1">
                      {days.map((day, i) => (
                          <div key={i} className={`aspect-square rounded-lg bg-white/5 flex items-center justify-center text-xs font-medium border border-white/5 ${i === 3 ? 'day-target' : ''}`}>
                              {day}
                          </div>
                      ))}
                  </div>
              </div>
               <svg className="cursor-svg absolute top-0 left-0 w-6 h-6 z-50 opacity-0 pointer-events-none drop-shadow-lg" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="3 3 10 21 14 14 21 10 3 3" fill="var(--accent)" stroke="white" strokeWidth="1.5" />
               </svg>
              <div className="flex justify-between items-center bg-white/5 p-3 rounded-xl border border-white/5">
                  <div className="flex items-center gap-2">
                      <Target className="w-4 h-4 text-accent" />
                       <span className="text-xs">Simulado ENEM</span>
                  </div>
                  <button className="save-btn px-3 py-1 text-xs rounded-md border border-white/10 bg-transparent transition-colors">
                      Agendar
                  </button>
              </div>
          </div>
      )
}

const Features = () => {
    return (
      <section id="funcionalidades" className="py-24 px-6 md:px-16 bg-primary relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <div className="bg-background/50 border border-white/5 p-8 rounded-[2rem] hover:bg-white/[0.02] transition-colors group">
              <DiagnosticShuffler />
              <div className="mt-8">
                <h3 className="text-xl font-bold mb-2">Descubra sua nota real</h3>
                <p className="text-foreground/60 text-sm leading-relaxed">
                  IA analisa sua redação em segundos, identificando pontos cegos na competência 1 a 5 com precisão cirúrgica.
                </p>
              </div>
            </div>
            <div className="bg-background/50 border border-white/5 p-8 rounded-[2rem] hover:bg-white/[0.02] transition-colors group">
              <TelemetryTypewriter />
              <div className="mt-8">
                 <h3 className="text-xl font-bold mb-2">Correções inteligentes</h3>
                <p className="text-foreground/60 text-sm leading-relaxed">
                  Veja exatamente como melhorar. Sugestões de vocabulário, conectivos e reestruturação de repertório sociocultural.
                </p>
              </div>
            </div>
            <div className="bg-background/50 border border-white/5 p-8 rounded-[2rem] hover:bg-white/[0.02] transition-colors group">
               <CursorProtocolScheduler />
               <div className="mt-8">
                 <h3 className="text-xl font-bold mb-2">Treino para nota 900</h3>
                <p className="text-foreground/60 text-sm leading-relaxed">
                  Simulações reais baseadas nos critérios oficiais do ENEM. Planeje seus simulados com TextoFort.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
};


// --- Philosophy Section ---

const Philosophy = () => {
    const containerRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.fromTo('.phil-line', 
                { y: 30, opacity: 0 },
                {
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: 'top 70%',
                    },
                    y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: 'power3.out'
                }
            );
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section id="manifesto" ref={containerRef} className="py-32 px-6 md:px-16 bg-primary relative overflow-hidden">
             <div className="absolute inset-0 z-0">
                <img 
                    src="https://images.unsplash.com/photo-1618044733300-9472054094ee?q=80&w=2671&auto=format&fit=crop" 
                    alt="Bioluminescence abstract" 
                    className="w-full h-full object-cover opacity-10 mix-blend-screen"
                />
            </div>
            
            <div className="max-w-4xl mx-auto relative z-10 flex flex-col gap-12">
                <p className="phil-line opacity-0 text-xl md:text-2xl text-foreground/50 font-light tracking-wide">
                    A maioria das plataformas foca em: <span className="text-foreground/80">correções demoradas e subjetivas por humanos lentos.</span>
                </p>
                <p className="phil-line opacity-0 text-4xl md:text-6xl font-drama tracking-tight leading-tight">
                    Nós focamos em: analisar sua estrutura e devolver <span className="text-accent-glow font-sora italic font-bold not-italic px-1">padrões verificáveis</span> instantaneamente.
                </p>
            </div>
        </section>
    )
}

// --- Protocol (Sticky Stacking) ---

const ProtocolCard = ({ step, title, desc, children }) => {
     return (
        <div className="protocol-card w-full h-[80vh] sticky top-[10vh] rounded-[3rem] bg-background border border-white/10 shadow-2xl p-8 md:p-12 mb-24 flex flex-col md:flex-row gap-12 items-center justify-between overflow-hidden">
             <div className="w-full md:w-1/2 flex flex-col items-start gap-6 relative z-10">
                 <div className="font-data text-accent text-sm pb-4 border-b border-white/10 w-full">ESTÁGIO {step}</div>
                 <h2 className="text-4xl md:text-5xl font-bold tracking-tight">{title}</h2>
                 <p className="text-lg text-foreground/60 leading-relaxed max-w-md">{desc}</p>
             </div>
             <div className="w-full md:w-1/2 h-full rounded-2xl bg-black/50 border border-white/5 relative overflow-hidden flex items-center justify-center">
                 <div className="absolute inset-0 bg-accent/5 mix-blend-overlay" />
                 {children}
             </div>
        </div>
     )
}

const Protocol = () => {
    const containerRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            const cards = gsap.utils.toArray('.protocol-card');
            cards.forEach((card, i) => {
                const nextCard = cards[i + 1];
                if (nextCard) {
                    gsap.to(card, {
                        scrollTrigger: {
                            trigger: nextCard,
                            start: 'top 80%',
                            end: 'top 20%',
                            scrub: true,
                        },
                        scale: 0.9, opacity: 0.5, filter: 'blur(10px)'
                    });
                }
            });

            gsap.fromTo('.progress-ring', 
                { strokeDashoffset: 502 },
                { 
                    strokeDashoffset: 100,
                    duration: 2.5,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: '.progress-ring',
                        start: 'top 80%'
                    }
                }
            );
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section id="protocolo" ref={containerRef} className="py-32 px-6 md:px-16 bg-primary relative">
            <div className="max-w-6xl mx-auto">
                <ProtocolCard step="01" title="Envio Criptografado" desc="O texto da sua redação é convertido em vetores semânticos contra modelos de nota 1000 da TextoFort.">
                     <div className="w-full h-full relative group">
                        <div className="absolute inset-0 opacity-20 bg-[linear-gradient(transparent_50%,rgba(255,255,255,0.05)_50%)] bg-[length:100%_4px]" />
                        <div className="absolute w-[1px] h-full bg-accent left-1/4 group-hover:left-3/4 transition-all duration-[3s] ease-in-out shadow-[0_0_20px_theme('colors.accent')]" />
                        <div className="flex items-center justify-center h-full">
                            <FileText className="w-24 h-24 text-white/10 group-hover:text-accent/40 transition-colors duration-700" strokeWidth={1} />
                        </div>
                     </div>
                </ProtocolCard>
                <ProtocolCard step="02" title="Análise de Matriz" desc="As 5 competências do ENEM são avaliadas simultaneamente. Desvios gramaticais são isolados e repertórios classificados.">
                    <div className="w-full h-full relative flex items-center justify-center p-8">
                         <div className="w-full h-32 flex items-end gap-2 px-8">
                             {[40, 70, 45, 90, 60, 30, 80, 50, 65].map((h, i) => (
                                 <div key={i} className="flex-1 bg-cyan/20 rounded-t-sm" style={{ height: `${h}%` }}>
                                     <div className="w-full h-[2px] bg-cyan shadow-neon transition-all duration-300 hover:h-4 cursor-crosshair"></div>
                                 </div>
                             ))}
                         </div>
                    </div>
                </ProtocolCard>
                <ProtocolCard step="03" title="Diagnóstico Sintetizado" desc="Um painel completo com sua nota global, notas por competência e um guia passo a passo da TextoFort para reescrita.">
                     <div className="w-full h-full flex flex-col items-center justify-center gap-6">
                         <div className="relative">
                            <svg className="w-48 h-48 -rotate-90">
                                <circle cx="96" cy="96" r="80" fill="transparent" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
                                <circle cx="96" cy="96" r="80" fill="transparent" stroke="var(--accent)" strokeWidth="8" strokeDasharray="502" strokeDashoffset="502" className="progress-ring" strokeLinecap="round" />
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center flex-col">
                                <span className="text-4xl font-bold font-sora">840</span>
                                <span className="text-xs font-data text-accent">NÍVEL ALTO</span>
                            </div>
                         </div>
                     </div>
                </ProtocolCard>
            </div>
        </section>
    )
}

// --- Social Proof & CTA Final ---

const CTA = () => {
    const navigate = useNavigate();

    return (
        <section className="py-32 px-6 md:px-16 bg-background relative overflow-hidden">
             <div className="absolute inset-0 bg-accent-glow/5 mix-blend-screen" />
            <div className="max-w-4xl mx-auto flex flex-col items-center text-center relative z-10">
                <div className="flex items-center gap-4 mb-12 opacity-80">
                    <div className="flex -space-x-3">
                        {[1, 2, 3, 4].map(i => (
                             <img key={i} src={`https://i.pravatar.cc/100?img=${i+10}`} className="w-10 h-10 rounded-full border-2 border-background grayscale hover:grayscale-0 transition-all" />
                        ))}
                    </div>
                    <div className="text-sm font-data">
                        <span className="text-accent font-bold">+10.000</span> redações analisadas
                    </div>
                </div>

                <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 font-sora leading-tight">
                    Pronto para alcançar <br className="hidden md:block" /> a nota <span className="font-drama text-accent-glow italic">máxima</span>?
                </h2>
                
                <p className="text-lg text-foreground/60 mb-12 max-w-xl">
                    Junte-se a milhares de estudantes que pararam de adivinhar e começaram a evoluir com os dados do TextoFort.
                </p>

                <button onClick={() => navigate('/quiz')} className="group relative overflow-hidden bg-accent text-white px-10 py-5 rounded-full font-bold text-xl transition-all hover:scale-105 duration-300 shadow-neon-strong">
                    <span className="relative z-10 flex items-center justify-center gap-3">
                        Teste sua redação agora <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                    </span>
                    <div className="absolute inset-0 bg-accent-glow opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </button>
            </div>
        </section>
    )
}

const Footer = () => {
    return (
        <footer className="bg-[#050508] pt-24 pb-12 px-6 md:px-16 rounded-t-[4rem] border-t border-white/5 relative z-20">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
                    <div className="col-span-1 md:col-span-2">
                         <div className="font-bold text-2xl tracking-tighter flex items-center gap-2 mb-6">
                            <img src="/logo.png" alt="TextoFort" className="h-8" onError={(e) => { 
                                e.target.style.display='none'; 
                                e.target.nextSibling.style.display='flex'; 
                            }} />
                            <div className="hidden items-center gap-2">
                              <Sparkles className="w-6 h-6 text-accent" />
                              Texto<span className="text-accent">Fort</span>
                            </div>
                        </div>
                        <p className="text-foreground/50 max-w-sm">
                            Transforme qualquer redação em nota 900 usando inteligência artificial avançada.
                        </p>
                    </div>
                    
                    <div>
                        <h4 className="font-bold mb-6 font-data text-xs text-foreground/40">SISTEMA</h4>
                        <ul className="space-y-4 text-foreground/70">
                            <li><a href="#" className="hover:text-accent transition-colors">Algoritmo</a></li>
                            <li><a href="#" className="hover:text-accent transition-colors">Critérios ENEM</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-6 font-data text-xs text-foreground/40">LEGAL</h4>
                        <ul className="space-y-4 text-foreground/70">
                            <li><a href="#" className="hover:text-accent transition-colors">Termos</a></li>
                            <li><a href="#" className="hover:text-accent transition-colors">Privacidade</a></li>
                        </ul>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5">
                    <p className="text-foreground/40 text-sm mb-4 md:mb-0">
                        © 2024 TextoFort. Todos os direitos reservados.
                    </p>
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-white/[0.02] border border-white/5 text-xs font-data">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        SYSTEM OPERATIONAL
                    </div>
                </div>
            </div>
        </footer>
    )
}

// --- Componente da Landing Page Completa ---
const LandingPage = () => {
    return (
        <>
            <Navbar />
            <main>
                <Hero />
                <Features />
                <Philosophy />
                <Protocol />
                <CTA />
            </main>
            <Footer />
        </>
    )
}

// --- App Principal com Rotas ---

function App() {
  return (
    <BrowserRouter>
      <NoiseOverlay />
      <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/quiz" element={<Quiz />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
