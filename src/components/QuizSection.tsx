import { useState } from 'react';
import { QUIZ_QUESTIONS } from '../data';
import { Award, CheckCircle, XCircle, ChevronRight, RotateCcw, ShieldCheck, Printer, Calendar } from 'lucide-react';

export default function QuizSection() {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [agentName, setAgentName] = useState<string>('');
  const [showCertificate, setShowCertificate] = useState<boolean>(false);

  const totalQuestions = QUIZ_QUESTIONS.length;
  const isQuestionAnswered = answers[currentStep] !== undefined;

  const handleSelectOption = (optionIndex: number) => {
    if (isQuestionAnswered) return; // Prevent changing after choosing
    setAnswers({ ...answers, [currentStep]: optionIndex });
  };

  const handleNext = () => {
    if (currentStep < totalQuestions - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setSubmitted(true);
    }
  };

  const getScore = () => {
    let score = 0;
    QUIZ_QUESTIONS.forEach((q, idx) => {
      if (answers[idx] === q.correctAnswer) {
        score += 1;
      }
    });
    return score;
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setAnswers({});
    setSubmitted(false);
    setShowCertificate(false);
  };

  const handlePrintCertificate = () => {
    window.print();
  };

  const score = getScore();
  const passingScore = 4; // 80% passes
  const passed = score >= passingScore;

  if (showCertificate && passed) {
    return (
      <div className="w-full max-w-3xl mx-auto p-4 md:p-6" id="certificate-page-container">
        {/* Certificate Display Card */}
        <div className="bg-white text-gray-900 rounded-3xl p-6 md:p-10 shadow-2xl relative border-8 border-yellow-500 overflow-hidden print-page" id="digital-certificate-card">
          {/* Subtle elegant pattern background overlay */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-repeat" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22%3E%3Cpath d=%22M9 15h11V4H9v11zm1 1v10h9V16h-9z%22 fill=%22%239C92AC%22 fill-opacity=%220.4%22/%3E%3C/svg%3E')" }} />

          {/* Certificate Inner Frame Border */}
          <div className="border-2 border-dashed border-yellow-600/50 p-6 md:p-8 rounded-xl flex flex-col items-center text-center relative z-10 h-full">
            {/* Header Logos & Signage */}
            <div className="flex flex-col items-center mb-4">
              <span className="text-yellow-600 tracking-[0.25em] font-display font-black text-xs md:text-sm uppercase mb-1">CERTIFICACIÓN PROFESIONAL</span>
              <div className="h-[1px] w-48 bg-yellow-400 mb-2" id="cert-line-divider" />
              <h2 className="text-2xl md:text-3xl font-display font-black text-gray-800 tracking-tight">GRUPO SUMMA</h2>
              <span className="text-[10px] text-gray-500 font-sans tracking-widest uppercase">VENTAS TURÍSTICAS CORPORATIVAS</span>
            </div>

            {/* Sub-award badge visual */}
            <div className="my-3 text-yellow-500 animate-bounce duration-1000" id="cert-badge-visual">
              <Award className="w-14 h-14" />
            </div>

            <p className="text-gray-500 font-serif italic text-xs md:text-sm mb-2" id="cert-conferred-heading">
              Por cuanto ha demostrado el nivel académico y comercial requerido, se otorga a:
            </p>

            <h1 className="text-3xl md:text-4xl font-display font-extrabold text-blue-900 tracking-tight my-2 border-b-2 border-gray-100 pb-2 max-w-md w-full capitalize">
              {agentName || 'Asesor de Ventas Summa'}
            </h1>

            <p className="text-gray-500 font-serif italic text-xs md:text-sm mb-4" id="cert-completion-heading">
              el título honorífico de excelencia comercial y operativa:
            </p>

            <h3 className="text-lg md:text-xl font-display font-bold text-gray-800 tracking-wide uppercase bg-yellow-50 px-4 py-2 rounded-lg border border-yellow-100 mb-6 max-w-lg">
              Asesor de Excursiones Especializado en Bariloche
            </h3>

            <p className="text-[11px] md:text-xs text-gray-500 max-w-md leading-relaxed mb-6">
              Habiendo aprobado con éxito la evaluación curricular correspondiente a la temporada 
              <strong className="text-gray-700"> Invierno 2026</strong> en San Carlos de Bariloche, con máxima competencia en logística, distancias hoteleras, atractivos invernales y experiencias premium.
            </p>

            {/* Footer containing sign-offs and stamps */}
            <div className="w-full grid grid-cols-2 md:grid-cols-3 gap-6 items-end pt-4 border-t border-gray-100 mt-auto" id="cert-footer-locks">
              <div className="flex flex-col items-center">
                <span className="font-serif italic text-gray-700 text-xs md:text-sm border-b border-gray-300 px-4 pb-1">Guillermo Mendoza</span>
                <span className="text-[9px] text-gray-400 uppercase mt-1">Director Educativo - Grupo Summa</span>
              </div>
              
              <div className="hidden md:flex flex-col items-center justify-center">
                <div className="w-12 h-12 rounded-full border-4 border-double border-yellow-500 flex items-center justify-center bg-yellow-50 text-yellow-600 font-mono text-[9px] font-bold" id="cert-stamping">
                  SUMMA
                </div>
                <span className="text-[9px] text-gray-400 uppercase mt-1">Sello Oficial Validador</span>
              </div>

              <div className="flex flex-col items-center">
                <span className="font-serif italic text-gray-700 text-xs md:text-sm border-b border-gray-300 px-4 pb-1">Verificado Online</span>
                <span className="text-[9px] text-gray-400 uppercase mt-1">ID: SUMMA-BARI-2026-94</span>
              </div>
            </div>
          </div>
        </div>

        {/* Printable page trigger actions */}
        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center no-print" id="cert-action-bar">
          <button
            onClick={resetQuiz}
            className="px-5 py-2.5 bg-bg-card rounded-xl border border-brand-ice/20 text-brand-ice hover:bg-bg-deep transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-wider font-display font-medium"
          >
            <RotateCcw className="w-4 h-4" /> Volver a Intentar
          </button>
          <button
            onClick={handlePrintCertificate}
            className="px-5 py-2.5 bg-brand-ice hover:bg-brand-ice/80 text-bg-deep rounded-xl transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-wider font-display font-bold shadow-lg"
          >
            <Printer className="w-4 h-4" /> Imprimir / Exportar PDF A4
          </button>
        </div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="w-full max-w-xl mx-auto p-4 md:p-6 text-center text-text-main" id="quiz-completed-panel">
        <div className="glass p-6 md:p-10 rounded-3xl border border-brand-ice/20 flex flex-col items-center shadow-2xl">
          {passed ? (
            <>
              <div className="p-3 bg-green-500/10 rounded-full text-green-400 border border-green-500/30 mb-4 animate-bounce">
                <ShieldCheck className="w-12 h-12" />
              </div>
              <h2 className="text-2xl md:text-3xl font-display font-bold text-text-main mb-1 tracking-tight">¡Felicitaciones, Aprobaste!</h2>
              <span className="text-brand-ice font-display font-semibold text-xs tracking-widest uppercase mb-4 block">EXCELENCIA COMERCIAL GRUPO SUMMA</span>
              <p className="text-xs text-text-muted max-w-sm leading-relaxed mb-6">
                Contestaste correctamente <strong className="text-text-main">{score} de {totalQuestions}</strong> preguntas. Has demostrado los conocimientos de Bariloche necesarios para orientar a clientes premium.
              </p>

              {/* Certificate unlocked card name form */}
              <div className="w-full bg-bg-deep/50 p-5 rounded-2xl border border-brand-ice/15 mb-6 text-left">
                <label className="text-[10px] text-brand-ice font-display font-bold uppercase block mb-1">Nombre Completo de Agente para Credencial:</label>
                <input
                  type="text"
                  value={agentName}
                  onChange={(e) => setAgentName(e.target.value)}
                  placeholder="Por ejemplo: Florencia Rodríguez"
                  className="w-full bg-bg-card border border-brand-ice/30 focus:border-brand-fuchsia text-text-main text-xs px-4 py-2.5 rounded-xl outline-none transition-all placeholder:text-text-muted/40 font-sans"
                />
                <p className="text-[9px] text-text-muted mt-1.5">Este nombre aparecerá impreso en la certificación oficial.</p>
              </div>

              <div className="flex gap-3 w-full justify-center">
                <button
                  onClick={resetQuiz}
                  className="px-4 py-2.5 bg-bg-card hover:bg-bg-card/80 border border-brand-ice/10 text-text-muted rounded-xl text-xs font-display font-semibold tracking-wider uppercase transition-all"
                >
                  Reiniciar
                </button>
                <button
                  disabled={!agentName.trim()}
                  onClick={() => setShowCertificate(true)}
                  className={`px-5 py-2.5 rounded-xl text-xs font-display font-black tracking-wider uppercase transition-all flex items-center gap-1.5 shadow-lg ${
                    agentName.trim()
                      ? 'bg-brand-fuchsia text-white hover:bg-brand-fuchsia/80 cursor-pointer border-glow-fuchsia'
                      : 'bg-bg-deep text-text-muted/40 border border-brand-ice/10 cursor-not-allowed'
                  }`}
                >
                  Generar Certificado <Award className="w-4 h-4" />
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="p-3 bg-red-500/10 rounded-full text-red-400 border border-red-500/30 mb-4">
                <XCircle className="w-12 h-12" id="quiz-failed-icon" />
              </div>
              <h2 className="text-xl md:text-2xl font-display font-bold text-text-main mb-1">No lograste el puntaje mínimo</h2>
              <span className="text-brand-fuchsia font-display font-semibold text-xs tracking-widest uppercase mb-4 block">PUNTAJE OBTENIDO: {score} / {totalQuestions}</span>
              <p className="text-xs text-text-muted max-w-sm leading-relaxed mb-6">
                Para desbloquear la Certificación Digital de Agente de Viajes Summa, necesitás responder correctamente al menos <strong className="text-text-main">4 de las 5</strong> preguntas. ¡Repasá las diapositivas de excursiones y volvé a intentarlo!
              </p>

              <button
                onClick={resetQuiz}
                className="px-5 py-2.5 bg-brand-ice hover:bg-brand-ice/85 text-bg-deep font-display font-bold rounded-xl text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-1.5"
                id="retry-quiz-action"
              >
                <RotateCcw className="w-4 h-4" /> Volver a Intentar Evaluación
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  const q = QUIZ_QUESTIONS[currentStep];
  const selectedAnswer = answers[currentStep];
  const hasAnswered = selectedAnswer !== undefined;

  return (
    <div className="w-full max-w-2xl mx-auto p-4 md:p-6 text-text-main" id="quiz-question-container">
      {/* Quiz Progress header bar */}
      <div className="flex items-center justify-between mb-4 px-1" id="quiz-custom-header">
        <div className="flex flex-col">
          <span className="text-brand-ice font-display font-bold text-[9px] tracking-widest uppercase">EVALUACIÓN AGENTES DE VENTA</span>
          <h3 className="text-xs text-text-muted">Aprobá con 4/5 para descargar tu título</h3>
        </div>
        <span className="font-mono text-xs text-brand-ice bg-brand-ice/10 px-3 py-1 rounded-full border border-brand-ice/20">
          Pregunta {currentStep + 1} de {totalQuestions}
        </span>
      </div>

      <div className="glass p-5 md:p-8 rounded-3xl border border-brand-ice/15 shadow-xl flex flex-col gap-6" id="quiz-interactive-card">
        {/* Progress Line bar */}
        <div className="w-full h-1 bg-bg-deep rounded-full overflow-hidden" id="quiz-progression-bar">
          <div
            className="h-full bg-gradient-to-r from-brand-ice to-brand-fuchsia transition-all duration-300"
            style={{ width: `${((currentStep + 1) / totalQuestions) * 100}%` }}
          />
        </div>

        {/* Question text title */}
        <h2 className="text-sm md:text-base font-display font-semibold text-text-main leading-relaxed" id="question-text">
          {q.question}
        </h2>

        {/* Options grid */}
        <div className="flex flex-col gap-3" id="options-stack-holder">
          {q.options.map((option, idx) => {
            let optionStyles = 'bg-bg-deep/40 hover:bg-bg-deep/75 border-brand-ice/10 text-text-muted';
            let iconElement = null;

            if (hasAnswered) {
              if (idx === q.correctAnswer) {
                // Correct option (highlighted in Green)
                optionStyles = 'bg-green-500/10 border-green-500/50 text-green-300';
                iconElement = <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />;
              } else if (idx === selectedAnswer) {
                // Chosen option is incorrect (highlighted in Red)
                optionStyles = 'bg-red-500/10 border-red-500/50 text-red-300';
                iconElement = <XCircle className="w-4 h-4 text-red-400 flex-shrink-0" />;
              } else {
                optionStyles = 'bg-bg-deep/10 border-brand-ice/5 text-text-muted/40';
              }
            }

            return (
              <button
                key={idx}
                id={`option-${currentStep}-${idx}`}
                disabled={hasAnswered}
                onClick={() => handleSelectOption(idx)}
                className={`w-full p-3.5 rounded-xl border text-left text-xs font-sans font-medium transition-all flex items-center justify-between leading-relaxed ${
                  !hasAnswered ? 'cursor-pointer' : 'cursor-default'
                } ${optionStyles}`}
              >
                <span>{option}</span>
                {iconElement}
              </button>
            );
          })}
        </div>

        {/* Answer justification / feedback block */}
        {hasAnswered && (
          <div className="bg-bg-deep/60 border-l-4 border-brand-ice p-4 rounded-r-xl text-[11px] md:text-xs text-text-muted leading-relaxed select-none animate-fade-in" id="explanation-box">
            <strong className="text-brand-ice block font-display font-bold uppercase mb-1">Retroalimentación Comercial:</strong>
            {q.explanation}
          </div>
        )}

        {/* Actions row */}
        {hasAnswered && (
          <button
            onClick={handleNext}
            className="w-full md:w-auto ml-auto px-5 py-2.5 bg-brand-ice hover:bg-brand-ice/85 text-bg-deep font-display font-black rounded-lg text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-1.5"
            id="quiz-next-action-btn"
          >
            {currentStep < totalQuestions - 1 ? 'Siguiente Pregunta' : 'Finalizar Evaluación'}
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
