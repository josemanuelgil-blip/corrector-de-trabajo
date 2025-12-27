
import React, { useState } from 'react';
import { FileData, AppState, EvaluationStatus } from './types';
import { evaluateAssignment } from './services/geminiService';
import FileUploadZone from './components/FileUploadZone';
import { 
  Music, 
  Library, 
  Mic2, 
  CheckCircle2, 
  AlertCircle, 
  RotateCcw,
  Sparkles,
  ClipboardList,
  User,
  Star,
  Quote,
  Scroll,
  History,
  Languages,
  BookMarked
} from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    rubrica: null,
    apuntes: null,
    trabajo: null,
    status: EvaluationStatus.IDLE,
    result: null,
    error: null
  });

  const handleEvaluate = async () => {
    if (!state.rubrica || !state.apuntes || !state.trabajo) return;
    setState(prev => ({ ...prev, status: EvaluationStatus.LOADING, error: null }));
    try {
      const result = await evaluateAssignment(state.rubrica, state.apuntes, state.trabajo);
      setState(prev => ({ ...prev, status: EvaluationStatus.SUCCESS, result }));
    } catch (err: any) {
      setState(prev => ({ ...prev, status: EvaluationStatus.ERROR, error: err.message }));
    }
  };

  const reset = () => {
    setState({
      rubrica: null,
      apuntes: null,
      trabajo: null,
      status: EvaluationStatus.IDLE,
      result: null,
      error: null
    });
  };

  const canEvaluate = state.rubrica && state.apuntes && state.trabajo;

  return (
    <div className="min-h-screen pb-20 selection:bg-orange-200">
      {/* Decorative floating icons - More historical */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-[0.05] z-0">
        <Scroll className="absolute top-20 left-[5%] w-40 h-40 -rotate-12" />
        <History className="absolute bottom-40 right-[8%] w-56 h-56 rotate-12" />
        <Languages className="absolute top-[50%] right-[15%] w-24 h-24 -rotate-45" />
        <BookMarked className="absolute bottom-[20%] left-[10%] w-32 h-32 rotate-6" />
      </div>

      {/* Navbar */}
      <nav className="bg-white/60 backdrop-blur-md border-b sticky top-0 z-50 px-6 py-4 border-orange-200/50">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-gradient-to-br from-[#8b4513] to-[#d4a373] p-2.5 rounded-xl shadow-lg shadow-orange-900/10">
              <Scroll className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-[#5c3d2e] leading-none tracking-tight accent-font">SEDA Musical</h1>
              <span className="text-[10px] font-bold text-[#a67c52] uppercase tracking-[0.25em]">Historia, Armonía & Canto</span>
            </div>
          </div>
          {state.result && (
            <button 
              onClick={reset}
              className="flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-bold text-[#5c3d2e] hover:text-orange-700 hover:bg-orange-100/50 transition-all border border-orange-200/30"
            >
              <RotateCcw className="w-4 h-4" />
              Nueva Partitura
            </button>
          )}
        </div>
      </nav>

      <main className="relative z-10 max-w-6xl mx-auto px-6 mt-16">
        {state.status === EvaluationStatus.IDLE || state.status === EvaluationStatus.LOADING || state.status === EvaluationStatus.ERROR ? (
          <div className="space-y-16 animate-in fade-in slide-in-from-bottom-6 duration-1000">
            {/* Header section */}
            <div className="text-center max-w-3xl mx-auto space-y-6">
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#faedcd] text-[#bc6c25] text-[10px] font-black uppercase tracking-[0.2em] border border-[#d4a373]/30">
                <History className="w-3.5 h-3.5" />
                Legado de la Historia Musical
              </div>
              <h2 className="text-5xl md:text-6xl font-black text-[#2d241e] tracking-tight leading-[1.1] accent-font">
                Evaluación Docente con <span className="italic text-[#bc6c25]">Alma de Maestro</span>
              </h2>
              <p className="text-xl text-[#5c3d2e]/70 font-medium max-w-2xl mx-auto leading-relaxed">
                Desde el Canto Gregoriano hasta la armonía moderna, analiza cada trabajo con precisión histórica y rigor pedagógico.
              </p>
            </div>

            {/* Config & Upload Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              <FileUploadZone 
                label="Rúbrica de la Cátedra"
                description="Criterios históricos y técnicos"
                icon={<ClipboardList className="w-9 h-9" />}
                currentFile={state.rubrica}
                onFileSelect={(f) => setState(s => ({...s, rubrica: f}))}
              />
              <FileUploadZone 
                label="Base de Verdad (Apuntes)"
                description="Material oficial de referencia"
                icon={<Library className="w-9 h-9" />}
                currentFile={state.apuntes}
                onFileSelect={(f) => setState(s => ({...s, apuntes: f}))}
              />
              <FileUploadZone 
                label="Entrega Estudiantil"
                description="Análisis o transcripción del alumno"
                icon={<Mic2 className="w-9 h-9" />}
                currentFile={state.trabajo}
                onFileSelect={(f) => setState(s => ({...s, trabajo: f}))}
              />
            </div>

            {/* Error Message */}
            {state.error && (
              <div className="bg-rose-100/50 backdrop-blur-sm border border-rose-200 text-rose-800 px-8 py-5 rounded-3xl flex items-center gap-5 animate-in shake duration-500 shadow-lg shadow-rose-900/5">
                <AlertCircle className="w-7 h-7 flex-shrink-0" />
                <p className="font-bold text-lg">{state.error}</p>
              </div>
            )}

            {/* Action Button */}
            <div className="flex flex-col items-center gap-6 pt-10">
              <button
                disabled={!canEvaluate || state.status === EvaluationStatus.LOADING}
                onClick={handleEvaluate}
                className={`
                  group relative flex items-center gap-4 px-14 py-6 rounded-[2.5rem] font-black text-2xl shadow-2xl transition-all duration-500
                  ${canEvaluate && state.status !== EvaluationStatus.LOADING
                    ? 'bg-[#5c3d2e] text-[#fefae0] hover:bg-[#bc6c25] hover:-translate-y-2 hover:shadow-[#bc6c25]/30 active:scale-95' 
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'}
                `}
              >
                {state.status === EvaluationStatus.LOADING ? (
                  <>
                    <div className="w-7 h-7 border-4 border-white/30 border-t-[#fefae0] rounded-full animate-spin" />
                    <span className="accent-font italic">Codificando...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-7 h-7 group-hover:scale-125 transition-transform" />
                    <span className="accent-font">Generar Evaluación</span>
                  </>
                )}
              </button>
              <div className="flex items-center gap-2 text-sm text-[#a67c52] font-bold tracking-tight">
                <Star className="w-4 h-4 fill-current opacity-50" />
                <span>Análisis basado en Rúbrica y Originalidad</span>
                <Star className="w-4 h-4 fill-current opacity-50" />
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto animate-in zoom-in-95 duration-700">
            {/* Results UI with cozy music history theme */}
            <div className="bg-white/90 backdrop-blur-xl rounded-[3rem] shadow-2xl shadow-orange-900/10 overflow-hidden border border-[#d4a373]/20">
              {/* Header section with score */}
              <div className="bg-gradient-to-br from-[#2d241e] via-[#5c3d2e] to-[#46322a] p-12 text-white relative">
                <div className="absolute inset-0 opacity-5 pointer-events-none mix-blend-overlay">
                   <div className="gregorian-pattern opacity-100 scale-150 origin-top-left"></div>
                </div>
                
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-10 relative z-10">
                  <div className="space-y-5">
                    <div className="flex items-center gap-2 text-[#d4a373] font-black uppercase tracking-[0.3em] text-[10px]">
                      <Scroll className="w-3.5 h-3.5" />
                      Audición y Registro Concluido
                    </div>
                    <h2 className="text-6xl font-black tracking-tight accent-font">{state.result?.alumno}</h2>
                    <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-2xl bg-white/5 text-[#fefae0]/80 text-xs font-black backdrop-blur-md border border-white/10 uppercase tracking-widest">
                      <User className="w-4 h-4 text-[#bc6c25]" />
                      Identidad Validada
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-center md:items-end">
                    <span className="text-[#a67c52] text-xs font-black uppercase tracking-[0.3em] mb-3">Grado de Logro</span>
                    <div className="relative group">
                      <div className="absolute -inset-6 bg-[#bc6c25]/30 blur-2xl rounded-full group-hover:bg-[#bc6c25]/40 transition-colors"></div>
                      <div className="relative bg-gradient-to-b from-[#bc6c25] to-[#8b4513] px-10 py-6 rounded-[2rem] text-7xl font-black text-[#fefae0] shadow-2xl shadow-orange-950/20 flex flex-col items-center border border-white/10">
                        <span className="accent-font">{state.result?.calificacion}</span>
                        <span className="text-base font-bold opacity-50 mt-1 uppercase tracking-widest">Puntos / 10</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Body Content */}
              <div className="p-12 space-y-12">
                {/* Originality Banner */}
                <div className={`
                  flex items-center gap-6 p-8 rounded-[2rem] border-2 transition-all
                  ${state.result?.originalidad === 'Original' 
                    ? 'bg-[#f0f9f1] border-emerald-100 text-emerald-900 shadow-lg shadow-emerald-900/5' 
                    : 'bg-[#fffbeb] border-amber-100 text-amber-900 shadow-lg shadow-amber-900/5'}
                `}>
                  <div className={`p-4 rounded-2xl shadow-inner ${state.result?.originalidad === 'Original' ? 'bg-emerald-500' : 'bg-amber-500'}`}>
                    {state.result?.originalidad === 'Original' ? (
                      <CheckCircle2 className="w-8 h-8 text-white" />
                    ) : (
                      <AlertCircle className="w-8 h-8 text-white" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-black text-2xl accent-font">Autenticidad: {state.result?.originalidad}</h4>
                    <p className="text-base font-medium opacity-80 leading-relaxed mt-1">
                      {state.result?.originalidad === 'Original' 
                        ? 'El discurso académico es único y demuestra una asimilación profunda de las fuentes históricas.' 
                        : 'Se han identificado fragmentos idénticos a los textos base. Se recomienda integrar las ideas con voz propia.'}
                    </p>
                  </div>
                </div>

                {/* Content Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="space-y-5">
                    <div className="flex items-center gap-3 font-black text-[#5c3d2e] uppercase tracking-[0.2em] text-xs">
                      <div className="w-8 h-[1px] bg-[#bc6c25]"></div>
                      Análisis Teórico-Musical
                    </div>
                    <div className="bg-[#fefae0]/40 p-10 rounded-[2.5rem] border border-[#d4a373]/20 leading-[1.8] text-[#5c3d2e] font-medium whitespace-pre-line shadow-inner text-lg accent-font">
                      {state.result?.justificacion}
                    </div>
                  </div>

                  <div className="space-y-5">
                    <div className="flex items-center gap-3 font-black text-[#5c3d2e] uppercase tracking-[0.2em] text-xs">
                      <div className="w-8 h-[1px] bg-[#bc6c25]"></div>
                      Mensaje de la Cátedra
                    </div>
                    <div className="bg-gradient-to-br from-[#bc6c25] via-[#a67c52] to-[#8b4513] p-10 rounded-[2.5rem] text-[#fefae0] shadow-2xl shadow-[#bc6c25]/20 relative overflow-hidden group border border-white/10">
                      <Scroll className="absolute -right-8 -top-8 w-40 h-40 text-white/5 group-hover:rotate-12 transition-transform duration-1000" />
                      <div className="relative z-10 leading-relaxed text-xl font-bold italic accent-font tracking-wide">
                        "{state.result?.mensajePersonalizado}"
                      </div>
                    </div>
                  </div>
                </div>

                {/* System Report */}
                <div className="pt-12 border-t border-[#d4a373]/20">
                  <div className="flex items-center justify-between mb-6">
                    <div className="text-[10px] font-black text-[#a67c52] uppercase tracking-[0.4em]">Acta Digital de Evaluación</div>
                    <div className="h-[1px] flex-1 mx-4 bg-[#d4a373]/10"></div>
                  </div>
                  <pre className="bg-[#2d241e] text-[#fefae0]/60 p-10 rounded-[2rem] text-xs font-mono whitespace-pre-wrap leading-[1.8] border border-white/5 shadow-2xl">
                    {state.result?.formatoSalidaObligatorio}
                  </pre>
                </div>
              </div>
            </div>

            <div className="mt-16 flex justify-center pb-20">
              <button 
                onClick={reset}
                className="group flex items-center gap-3 px-10 py-5 bg-white/60 hover:bg-white text-[#5c3d2e] rounded-3xl font-black shadow-xl hover:shadow-2xl transition-all border border-[#d4a373]/20 backdrop-blur-md"
              >
                <RotateCcw className="w-6 h-6 group-hover:rotate-180 transition-transform duration-700" />
                <span className="accent-font text-lg">Evaluar Nueva Obra</span>
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-20 py-20 px-6 text-center border-t border-[#d4a373]/20 bg-white/20 backdrop-blur-sm relative overflow-hidden">
         <div className="max-w-4xl mx-auto space-y-8 relative z-10">
            <div className="flex items-center justify-center gap-4 opacity-50">
               <div className="w-12 h-[1px] bg-[#2d241e]"></div>
               <Scroll className="w-8 h-8 text-[#2d241e]" />
               <span className="text-2xl font-black tracking-tighter text-[#2d241e] accent-font">SEDA MUSICAL</span>
               <div className="w-12 h-[1px] bg-[#2d241e]"></div>
            </div>
            <p className="text-[#5c3d2e]/60 text-base font-medium max-w-lg mx-auto leading-relaxed italic accent-font">
              "Donde la tecnología se encuentra con el legado del canto y la armonía eterna de los maestros."
            </p>
            <div className="pt-6 flex justify-center gap-8 text-[10px] font-black text-[#a67c52] uppercase tracking-[0.4em]">
              <span>Tradición</span>
              <span>•</span>
              <span>Integridad</span>
              <span>•</span>
              <span>Futuro</span>
            </div>
         </div>
         {/* Decorative subtle texture on footer */}
         <div className="gregorian-pattern opacity-[0.03] scale-50"></div>
      </footer>
    </div>
  );
};

export default App;
