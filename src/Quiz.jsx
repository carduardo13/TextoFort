import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, ArrowLeft, Brain, Target, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';

const questions = [
  {
    id: 1,
    title: "Contexto do usuário",
    question: "Você está se preparando para qual prova?",
    options: ["ENEM", "Vestibular", "Concurso público", "Apenas quero melhorar minha escrita"]
  },
  {
    id: 2,
    title: "Frequência de treino",
    question: "Com que frequência você pratica redação?",
    options: ["Nunca escrevi uma redação completa", "Escrevo raramente", "Escrevo às vezes", "Escrevo com frequência"]
  },
  {
    id: 3,
    title: "Dificuldade principal",
    question: "Qual é sua maior dificuldade ao escrever uma redação?",
    options: ["Começar o texto", "Organizar os argumentos", "Desenvolver bem os parágrafos", "Evitar erros de português", "Fazer uma boa conclusão"]
  },
  {
    id: 4,
    title: "Estrutura",
    question: "Você sabe estruturar uma redação dissertativa-argumentativa?",
    options: ["Não faço ideia", "Tenho dificuldade", "Sei mais ou menos", "Sim, domino bem"]
  },
  {
    id: 5,
    title: "Tese",
    question: "Você costuma definir uma tese clara na introdução?",
    options: ["Nunca", "Às vezes", "Na maioria das vezes", "Sempre"]
  },
  {
    id: 6,
    title: "Argumentação",
    question: "Você consegue desenvolver bem seus argumentos?",
    options: ["Não consigo", "Tenho muita dificuldade", "Consigo razoavelmente", "Consigo muito bem"]
  },
  {
    id: 7,
    title: "Gramática",
    question: "Com que frequência você comete erros de português?",
    options: ["Muitos erros", "Alguns erros", "Poucos erros", "Quase nenhum erro"]
  },
  {
    id: 8,
    title: "Repertório",
    question: "Você costuma usar repertório (exemplos, dados ou referências) na redação?",
    options: ["Nunca", "Raramente", "Às vezes", "Frequentemente"]
  },
  {
    id: 9,
    title: "Nota atual",
    question: "Se tivesse que estimar sua nota atual na redação, qual seria?",
    options: ["Abaixo de 500", "Entre 500 e 700", "Entre 700 e 850", "Acima de 850"]
  },
  {
    id: 10,
    title: "Interesse na solução",
    question: "Você gostaria de descobrir como aumentar sua nota para 900 usando IA?",
    options: ["Sim, com certeza", "Talvez", "Quero testar primeiro", "Não tenho certeza"]
  }
];

export default function Quiz() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isFinishing, setIsFinishing] = useState(false);
  const [result, setResult] = useState(null);
  const navigate = useNavigate();

  const handleSelectOption = (optionIndex, optionText) => {
    setAnswers(prev => ({ ...prev, [currentStep]: optionText }));
    
    // Automatically proceed to next step after a short delay
    setTimeout(() => {
      if (currentStep < questions.length - 1) {
        setCurrentStep(prev => prev + 1);
      } else {
        calculateResult();
      }
    }, 400);
  };

  const calculateResult = () => {
    setIsFinishing(true);
    
    // Fake loading delay for "AI Analysis" effect
    setTimeout(() => {
      // Logic for determining level based on answers (specifically Q4, Q6, Q7, Q9)
      const isAdvanced = answers[3] === "Sim, domino bem" || answers[8] === "Acima de 850";
      const isBeginner = answers[3] === "Não faço ideia" || answers[8] === "Abaixo de 500";
      
      let level = "INTERMEDIÁRIO";
      let score = 640;
      
      if (isAdvanced) {
        level = "AVANÇADO";
        score = 820;
      } else if (isBeginner) {
        level = "INICIANTE";
        score = 420;
      }

      setResult({
        level,
        score,
        feedbacks: [
          "Estrutura argumentativa",
          "Uso de repertório sociocultural",
          "Clareza na conclusão e proposta de intervenção"
        ]
      });

      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#5B7CFF', '#8A2EFF', '#22D3EE']
      });

      setIsFinishing(false);
    }, 2000);
  };

  const goBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    } else {
      navigate('/');
    }
  };

  if (result) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(91,124,255,0.15)_0%,transparent_50%)]" />
        
        <div className="w-full max-w-2xl bg-primary border border-white/10 p-8 md:p-12 rounded-[2rem] shadow-2xl relative z-10 flex flex-col items-center text-center animate-in fade-in zoom-in duration-500">
          <ShieldCheck className="w-16 h-16 text-accent mb-6" />
          
          <h2 className="text-sm font-data text-accent tracking-widest mb-4">DIAGNÓSTICO CONCLUÍDO</h2>
          
          <div className="text-5xl font-bold mb-2">Seu nível: <span className="font-drama text-accent-glow italic">{result.level}</span></div>
          <p className="text-xl text-foreground/60 mb-10">Nota estimada baseada nas suas respostas: <strong className="text-cyan">{result.score}</strong></p>

          <div className="w-full bg-black/40 border border-white/5 rounded-2xl p-6 text-left mb-10">
            <h3 className="font-semibold text-lg mb-4 text-white/90">Você já tem uma base, mas a IA pode otimizar as seguintes áreas:</h3>
            <ul className="space-y-3">
              {result.feedbacks.map((fb, idx) => (
                <li key={idx} className="flex items-center gap-3 text-foreground/80">
                  <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center">
                    <CheckCircle2 className="w-3 h-3 text-accent" />
                  </div>
                  {fb}
                </li>
              ))}
            </ul>
          </div>

          <a href="#" className="w-full group relative overflow-hidden bg-accent text-white px-8 py-5 rounded-full font-bold text-lg transition-transform hover:scale-[1.02] duration-300 shadow-neon-strong">
             <span className="relative z-10 flex items-center justify-center gap-2">
                Analisar minha redação com IA <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
             </span>
             <div className="absolute inset-0 bg-accent-glow translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
          </a>
        </div>
      </div>
    );
  }

  if (isFinishing) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
        <Brain className="w-16 h-16 text-accent animate-pulse mb-6" />
        <h2 className="text-2xl font-bold mb-2">Processando Diagnóstico</h2>
        <p className="text-foreground/50 font-data text-sm tracking-widest">CRUZANDO RESPOSTAS COM A MATRIZ DO ENEM...</p>
      </div>
    );
  }

  const question = questions[currentStep];
  const progressPercent = Math.round(((currentStep + 1) / questions.length) * 100);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center pt-20 px-6">
      
      {/* Header / Nav */}
      <div className="w-full max-w-3xl flex items-center justify-between mb-12">
        <button onClick={goBack} className="p-3 bg-white/5 hover:bg-white/10 rounded-full transition-colors text-white/60 hover:text-white">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <img src="/logo.png" alt="TextoFort" className="h-6 opacity-80" onError={(e) => { e.target.style.display='none'; }}/>
        <div className="w-11" /> {/* Spacer */}
      </div>

      {/* Progress Bar */}
      <div className="w-full max-w-3xl mb-12">
        <div className="flex justify-between items-end mb-3">
          <div className="text-sm font-data text-foreground/50">PERGUNTA {currentStep + 1} DE {questions.length}</div>
          <div className="text-accent font-bold font-data">{progressPercent}%</div>
        </div>
        <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
          <div 
            className="h-full bg-accent shadow-neon transition-all duration-500 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="w-full max-w-3xl animate-in fade-in slide-in-from-bottom-4 duration-500" key={currentStep}>
        <h2 className="text-3xl md:text-5xl font-bold font-sora mb-12 leading-tight">
          {question.question}
        </h2>

        <div className="flex flex-col gap-4">
          {question.options.map((option, idx) => {
            const isSelected = answers[currentStep] === option;
            return (
              <button
                key={idx}
                onClick={() => handleSelectOption(idx, option)}
                className={`w-full text-left p-6 rounded-2xl border transition-all duration-300 flex items-center justify-between group ${
                  isSelected 
                    ? 'border-accent bg-accent/10 shadow-[0_0_20px_rgba(91,124,255,0.2)]' 
                    : 'border-white/10 bg-black/40 hover:border-white/30 hover:bg-white/5'
                }`}
              >
                <span className={`text-lg font-medium ${isSelected ? 'text-white' : 'text-foreground/80'}`}>
                  {option}
                </span>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                  isSelected ? 'border-accent bg-accent' : 'border-white/20 group-hover:border-white/40'
                }`}>
                  {isSelected && <CheckCircle2 className="w-4 h-4 text-white" />}
                </div>
              </button>
            )
          })}
        </div>
      </div>

    </div>
  );
}

// Needed to import icons later in App.jsx
function CheckCircle2(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}
