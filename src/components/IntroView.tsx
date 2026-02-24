import React from 'react';
import { motion } from 'motion/react';
import { 
  Clock, 
  Users, 
  Target, 
  BarChart, 
  Check, 
  X, 
  Bot, 
  FileText, 
  Sparkles, 
  ArrowRight,
  BrainCircuit,
  Lightbulb,
  Zap,
  Layout
} from 'lucide-react';
import { cn } from '../lib/utils';

interface IntroViewProps {
  onStart: () => void;
}

const Section = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <motion.section 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6 }}
    className={cn("py-20 px-6 max-w-7xl mx-auto", className)}
  >
    {children}
  </motion.section>
);

const Card = ({ title, children, icon: Icon, className }: { title: string; children: React.ReactNode; icon?: any; className?: string }) => (
  <div className={cn("bg-slate-800/40 border border-slate-700 p-8 rounded-3xl backdrop-blur-sm hover:border-neon-green/50 transition-colors", className)}>
    {Icon && <Icon className="text-neon-green mb-6" size={32} />}
    <h3 className="text-2xl font-display font-bold text-white mb-4">{title}</h3>
    <div className="text-slate-400 leading-relaxed">
      {children}
    </div>
  </div>
);

export default function IntroView({ onStart }: IntroViewProps) {
  return (
    <div className="min-h-screen bg-deep-dark text-slate-50 selection:bg-neon-green selection:text-black overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col justify-center items-center text-center px-6 pt-20">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-neon-green/10 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-500/10 blur-[120px] rounded-full" />
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-5xl mx-auto"
        >
          <div className="inline-block px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700 text-neon-green font-mono text-sm mb-8">
            Fundamentos de IA para el Aula
          </div>
          <h1 className="text-6xl md:text-8xl font-display font-bold mb-8 tracking-tight leading-tight">
            Planificación Docente con <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-green to-blue-400">
              Inteligencia Artificial
            </span>
          </h1>
          <p className="text-2xl text-slate-400 max-w-3xl mx-auto mb-12 font-light">
            Gemini · NotebookLM · Copilot
          </p>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-16">
            Descubre las herramientas clave para transformar tu gestión en el aula antes de pasar a la práctica.
          </p>
          
          <button 
            onClick={onStart}
            className="group bg-white text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-neon-green transition-all flex items-center gap-3 mx-auto"
          >
            Saltar Introducción e Ir al Taller
            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-600 animate-bounce"
        >
          <p className="text-sm uppercase tracking-widest mb-2">Desliza para aprender</p>
          <div className="w-px h-12 bg-slate-700 mx-auto" />
        </motion.div>
      </section>

      {/* Why AI? */}
      <Section>
        <h2 className="text-4xl md:text-5xl font-display font-bold text-center mb-16">
          ¿Por qué usar IA en la planificación?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card title="Ahorro de tiempo" icon={Clock}>
            Automatización de tareas repetitivas y administrativas para que te enfoques en lo importante.
          </Card>
          <Card title="Personalización" icon={Target}>
            Creación de materiales y actividades adaptados específicamente a los intereses de cada grupo.
          </Card>
          <Card title="Adaptación" icon={Users}>
            Respuesta ágil a diferentes niveles, ritmos y necesidades educativas (DUA).
          </Card>
          <Card title="Gestión" icon={BarChart}>
            Seguimiento y evaluación más eficiente del proceso de aprendizaje.
          </Card>
        </div>
      </Section>

      {/* Tools Comparison */}
      <Section className="bg-slate-900/30 rounded-[3rem] my-20 border border-slate-800/50">
        <h2 className="text-4xl md:text-5xl font-display font-bold text-center mb-16">
          Herramientas Clave
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Gemini */}
          <div className="bg-slate-800/60 p-8 rounded-3xl border border-blue-500/30 hover:border-blue-500 transition-colors">
            <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center mb-6 text-blue-400">
              <Sparkles size={32} />
            </div>
            <h3 className="text-3xl font-bold mb-2">Gemini</h3>
            <p className="text-blue-400 font-mono text-sm mb-6">Google</p>
            <ul className="space-y-4 text-slate-300">
              <li className="flex gap-3"><Check className="text-neon-green shrink-0" /> Gratuita (con versión premium)</li>
              <li className="flex gap-3"><Check className="text-neon-green shrink-0" /> Genera materiales y actividades</li>
              <li className="flex gap-3"><Check className="text-neon-green shrink-0" /> Adapta textos y presentaciones</li>
              <li className="flex gap-3"><Check className="text-neon-green shrink-0" /> Integración con Google Workspace</li>
            </ul>
          </div>

          {/* NotebookLM */}
          <div className="bg-slate-800/60 p-8 rounded-3xl border border-green-500/30 hover:border-green-500 transition-colors">
            <div className="w-16 h-16 bg-green-500/20 rounded-2xl flex items-center justify-center mb-6 text-green-400">
              <FileText size={32} />
            </div>
            <h3 className="text-3xl font-bold mb-2">NotebookLM</h3>
            <p className="text-green-400 font-mono text-sm mb-6">Google</p>
            <ul className="space-y-4 text-slate-300">
              <li className="flex gap-3"><Check className="text-neon-green shrink-0" /> 100% Gratuita</li>
              <li className="flex gap-3"><Check className="text-neon-green shrink-0" /> Analiza tus propios materiales</li>
              <li className="flex gap-3"><Check className="text-neon-green shrink-0" /> Genera resúmenes y cuestionarios</li>
              <li className="flex gap-3"><Check className="text-neon-green shrink-0" /> Crea mapas conceptuales</li>
            </ul>
          </div>

          {/* Copilot */}
          <div className="bg-slate-800/60 p-8 rounded-3xl border border-purple-500/30 hover:border-purple-500 transition-colors">
            <div className="w-16 h-16 bg-purple-500/20 rounded-2xl flex items-center justify-center mb-6 text-purple-400">
              <Bot size={32} />
            </div>
            <h3 className="text-3xl font-bold mb-2">Copilot</h3>
            <p className="text-purple-400 font-mono text-sm mb-6">Microsoft</p>
            <ul className="space-y-4 text-slate-300">
              <li className="flex gap-3"><Check className="text-neon-green shrink-0" /> De pago (Microsoft 365)</li>
              <li className="flex gap-3"><Check className="text-neon-green shrink-0" /> Planificaciones completas</li>
              <li className="flex gap-3"><Check className="text-neon-green shrink-0" /> Rúbricas y materiales visuales</li>
              <li className="flex gap-3"><Check className="text-neon-green shrink-0" /> Integración con Word, PPT, Excel</li>
            </ul>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="mt-16 overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-700 text-slate-400 font-mono text-sm uppercase">
                <th className="p-4">Herramienta</th>
                <th className="p-4">Gratuita</th>
                <th className="p-4">Pago</th>
                <th className="p-4">Mejor uso</th>
              </tr>
            </thead>
            <tbody className="text-slate-300">
              <tr className="border-b border-slate-800">
                <td className="p-4 font-bold text-white">Gemini</td>
                <td className="p-4"><Check className="text-neon-green inline mr-2" /> Sí</td>
                <td className="p-4"><Check className="text-neon-green inline mr-2" /> Premium</td>
                <td className="p-4">Generar materiales, actividades y adaptar textos</td>
              </tr>
              <tr className="border-b border-slate-800">
                <td className="p-4 font-bold text-white">NotebookLM</td>
                <td className="p-4"><Check className="text-neon-green inline mr-2" /> Sí</td>
                <td className="p-4"><X className="text-red-500 inline mr-2" /> No</td>
                <td className="p-4">Adaptar materiales propios, guías y cuestionarios</td>
              </tr>
              <tr>
                <td className="p-4 font-bold text-white">Copilot</td>
                <td className="p-4"><X className="text-red-500 inline mr-2" /> No</td>
                <td className="p-4"><Check className="text-neon-green inline mr-2" /> Sí (M365)</td>
                <td className="p-4">Planificaciones completas, rúbricas y gestión</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>

      {/* Integration Examples */}
      <Section>
        <h2 className="text-4xl md:text-5xl font-display font-bold text-center mb-16">
          ¿Cómo integrarlas en el aula?
        </h2>
        <div className="space-y-8">
          <div className="group bg-slate-800/40 border border-slate-700 p-8 rounded-3xl hover:border-blue-500/50 transition-all">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="md:w-1/3">
                <h3 className="text-2xl font-bold text-blue-400 mb-2">Gemini</h3>
                <p className="text-slate-400">Genera objetivos, actividades y materiales desde cero.</p>
              </div>
              <div className="md:w-2/3 bg-slate-900/80 p-6 rounded-2xl border border-slate-700 font-mono text-sm text-slate-300 w-full">
                <p className="text-blue-400 mb-2 font-bold">Prompt:</p>
                "Crea una planificación semanal para ciencias naturales sobre el ciclo del agua para 5° grado."
              </div>
            </div>
          </div>

          <div className="group bg-slate-800/40 border border-slate-700 p-8 rounded-3xl hover:border-green-500/50 transition-all">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="md:w-1/3">
                <h3 className="text-2xl font-bold text-green-400 mb-2">NotebookLM</h3>
                <p className="text-slate-400">Sube tus materiales y pide resúmenes o cuestionarios.</p>
              </div>
              <div className="md:w-2/3 bg-slate-900/80 p-6 rounded-2xl border border-slate-700 font-mono text-sm text-slate-300 w-full">
                <p className="text-green-400 mb-2 font-bold">Prompt:</p>
                "Resume este documento en una guía de estudio para estudiantes con dislexia."
              </div>
            </div>
          </div>

          <div className="group bg-slate-800/40 border border-slate-700 p-8 rounded-3xl hover:border-purple-500/50 transition-all">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="md:w-1/3">
                <h3 className="text-2xl font-bold text-purple-400 mb-2">Copilot</h3>
                <p className="text-slate-400">Crea planificaciones completas, rúbricas y materiales visuales.</p>
              </div>
              <div className="md:w-2/3 bg-slate-900/80 p-6 rounded-2xl border border-slate-700 font-mono text-sm text-slate-300 w-full">
                <p className="text-purple-400 mb-2 font-bold">Prompt:</p>
                "Genera una planificación mensual de matemáticas para 3° grado con actividades diferenciadas y rúbrica."
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Planning Template */}
      <Section className="bg-gradient-to-b from-slate-900/0 to-slate-900/50">
        <h2 className="text-4xl md:text-5xl font-display font-bold text-center mb-16">
          Plantilla de Planificación con IA
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { step: "1. Datos generales", tool: null },
            { step: "2. Objetivos de aprendizaje", tool: "Gemini" },
            { step: "3. Contenidos y recursos", tool: "NotebookLM" },
            { step: "4. Actividades de enseñanza", tool: "Gemini / Copilot / NotebookLM" },
            { step: "5. Evaluación", tool: "Copilot" },
            { step: "6. Adaptaciones y diversidad", tool: "Gemini / NotebookLM" },
            { step: "7. Gestión y seguimiento", tool: "Copilot" },
          ].map((item, i) => (
            <div key={i} className="bg-slate-800 p-6 rounded-2xl border-l-4 border-neon-green flex justify-between items-center">
              <span className="font-bold text-lg">{item.step}</span>
              {item.tool && (
                <span className="text-xs font-mono bg-slate-900 px-3 py-1 rounded-full text-neon-green border border-neon-green/20">
                  {item.tool}
                </span>
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* Tips */}
      <Section>
        <h2 className="text-4xl md:text-5xl font-display font-bold text-center mb-16">
          Consejos para el mejor uso
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card title="01. Prompts claros" icon={Zap}>
            Cuanto más detallado sea tu prompt, mejor será el resultado. Incluye nivel, asignatura y objetivo.
          </Card>
          <Card title="02. Revisa y adapta" icon={Layout}>
            El contenido generado por IA es un punto de partida. Siempre revísalo y personalízalo.
          </Card>
          <Card title="03. Personaliza" icon={Users}>
            Ajusta los materiales según las necesidades reales de tus estudiantes.
          </Card>
          <Card title="04. Aprovecha lo visual" icon={Sparkles}>
            Usa IA para generar recursos visuales e interactivos que aumenten el engagement.
          </Card>
        </div>
      </Section>

      {/* Footer CTA */}
      <section className="py-32 px-6 text-center bg-gradient-to-t from-neon-green/10 to-transparent">
        <h2 className="text-5xl md:text-7xl font-display font-bold mb-8">
          ¿Listo para practicar?
        </h2>
        <p className="text-2xl text-slate-400 mb-12 max-w-2xl mx-auto">
          Ahora que conoces los fundamentos, pasemos al taller interactivo para crear tus propias planificaciones.
        </p>
        <button 
          onClick={onStart}
          className="bg-neon-green text-black px-12 py-6 rounded-full font-bold text-xl hover:scale-105 transition-transform shadow-[0_0_40px_rgba(163,230,53,0.3)] flex items-center gap-4 mx-auto"
        >
          <BrainCircuit size={28} />
          Iniciar Planificación 3.0
        </button>
      </section>
    </div>
  );
}
