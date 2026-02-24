/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { jsPDF } from "jspdf";
import { PROMPTS_CONTENT } from './constants';
import { 
  ChevronDown, 
  ChevronRight, 
  ChevronLeft, 
  Wand2, 
  Send, 
  Lightbulb, 
  QrCode,
  Sparkles,
  BrainCircuit,
  Clock,
  UserCheck,
  Target,
  Layers,
  Settings,
  Zap,
  Users,
  FileText,
  MessageSquare,
  Bot,
  CheckCircle,
  AlertTriangle,
  BookOpen,
  GraduationCap,
  Mic,
  Layout,
  WifiOff,
  Download,
  ShieldCheck,
  Monitor
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import Markdown from 'react-markdown';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';
import { cn } from './lib/utils';

// --- Types ---
interface ChatMessage {
  role: 'user' | 'ai';
  content: string;
}

// --- Components ---

const ExpandableCard = ({ title, children, icon: Icon }: { title: string, children: React.ReactNode, icon: any }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div 
      className={cn(
        "bg-slate-800/40 border border-slate-700 rounded-2xl p-5 cursor-pointer transition-all duration-300 mb-4 hover:border-neon-green group",
        isOpen && "border-neon-green bg-slate-800/60"
      )}
      onClick={() => setIsOpen(!isOpen)}
    >
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="text-neon-green">
            <Icon size={24} />
          </div>
          <h3 className="text-xl font-bold text-white group-hover:text-neon-green transition-colors">{title}</h3>
        </div>
        <ChevronDown 
          className={cn("text-neon-green transition-transform duration-300", isOpen && "rotate-180")} 
          size={20} 
        />
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="pt-4 text-slate-400 text-base leading-relaxed">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ToolCarousel = () => {
  const [index, setIndex] = useState(0);
  const [promptIndex, setPromptIndex] = useState(0);

  const tools = [
    {
      name: "Gemini",
      icon: Sparkles,
      color: "text-blue-400",
      bg: "bg-blue-500/20",
      border: "hover:border-blue-500",
      description: "Asistente multimodal de Google integrado en Workspace.",
      benefits: [
        "Genera materiales y actividades desde cero.",
        "Multimodal: Texto, imagen, audio.",
        "Integración con Google Workspace."
      ],
      prompts: [
        "Actúa como un experto en currículum argentino. Diseña una planificación anual para [Materia] de [Año] grado, siguiendo los NAP y enfocándote en [Eje Temático].",
        "Crea una secuencia de 4 clases sobre [Tema]. Incluye inicio motivador, desarrollo con actividad grupal y cierre evaluativo."
      ],
      price: "Gratis / Premium"
    },
    {
      name: "NotebookLM",
      icon: BookOpen,
      color: "text-green-400",
      bg: "bg-green-500/20",
      border: "hover:border-green-500",
      description: "Herramienta de investigación y análisis documental.",
      benefits: [
        "Analiza tus propios documentos (PDF, Drive).",
        "Crea resúmenes y cuestionarios.",
        "Genera podcasts de audio (Audio Overview)."
      ],
      prompts: [
        "Tengo un alumno con [Discapacidad/Dificultad]. Adapta esta actividad de [Tema] siguiendo los principios del Diseño Universal para el Aprendizaje.",
        "Redacta 5 objetivos de aprendizaje claros y medibles para una unidad de [Tema] en nivel [Primario/Secundario]."
      ],
      price: "100% Gratuita"
    },
    {
      name: "Copilot",
      icon: Bot,
      color: "text-purple-400",
      bg: "bg-purple-500/20",
      border: "hover:border-purple-500",
      description: "Asistente de Microsoft integrado en Office 365.",
      benefits: [
        "Integración nativa con Office 365.",
        "Crea PPTs y Docs automáticamente.",
        "Gestión de aula con Teams."
      ],
      prompts: [
        "Genera una rúbrica en formato tabla para evaluar un proyecto de [Tema], con criterios de: Contenido, Creatividad, Expresión y Trabajo en Equipo."
      ],
      price: "Pago (M365)"
    }
  ];

  const nextTool = () => {
    setIndex((prev) => (prev + 1) % tools.length);
    setPromptIndex(0);
  };
  const prevTool = () => {
    setIndex((prev) => (prev - 1 + tools.length) % tools.length);
    setPromptIndex(0);
  };

  const nextPrompt = () => {
    setPromptIndex((prev) => (prev + 1) % tools[index].prompts.length);
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <button onClick={prevTool} className="absolute left-0 z-10 p-3 bg-slate-800 rounded-full hover:bg-slate-700 transition-colors border border-slate-600">
        <ChevronLeft size={24} />
      </button>
      
      <div className="w-full max-w-3xl overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className={cn(
              "bg-slate-800/40 border border-slate-700 rounded-3xl p-8 flex flex-col h-full transition-all",
              tools[index].border
            )}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className={cn("p-4 rounded-2xl", tools[index].bg, tools[index].color)}>
                {React.createElement(tools[index].icon, { size: 32 })}
              </div>
              <div>
                <h3 className="text-3xl font-bold text-white">{tools[index].name}</h3>
                <p className="text-slate-400">{tools[index].description}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div>
                <h4 className="font-bold text-white mb-4 flex items-center gap-2">
                  <CheckCircle size={18} className="text-green-500" /> Beneficios Clave
                </h4>
                <ul className="space-y-3 text-slate-300">
                  {tools[index].benefits.map((b, i) => (
                    <li key={i} className="flex gap-2 items-start">
                      <span className="w-1.5 h-1.5 bg-slate-500 rounded-full mt-2 shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="bg-slate-900/50 p-5 rounded-2xl border border-slate-700 flex flex-col relative group/prompt">
                <h4 className="font-bold text-white mb-3 flex items-center gap-2">
                  <Zap size={18} className="text-yellow-500" /> Prompt Ejemplo
                </h4>
                <div className="flex-grow flex flex-col">
                  <AnimatePresence mode="wait">
                    <motion.p 
                      key={promptIndex}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="font-mono text-sm text-green-400 italic mb-4"
                    >
                      "{tools[index].prompts[promptIndex]}"
                    </motion.p>
                  </AnimatePresence>
                  {tools[index].prompts.length > 1 && (
                    <button 
                      onClick={nextPrompt}
                      className="mt-auto text-xs text-slate-500 hover:text-neon-green flex items-center gap-1 transition-colors"
                    >
                      Ver otro ejemplo <ChevronRight size={12} />
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-auto pt-6 border-t border-slate-700 flex justify-between items-center">
              <span className={cn("text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-slate-700 text-white")}>
                {tools[index].price}
              </span>
              <div className="flex gap-2">
                {tools.map((_, i) => (
                  <div 
                    key={i} 
                    className={cn(
                      "w-2 h-2 rounded-full transition-all",
                      i === index ? "bg-neon-green w-6" : "bg-slate-600"
                    )} 
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <button onClick={nextTool} className="absolute right-0 z-10 p-3 bg-slate-800 rounded-full hover:bg-slate-700 transition-colors border border-slate-600">
        <ChevronRight size={24} />
      </button>
    </div>
  );
};

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(1);
  const totalSlides = 10;
  
  // Gemini State
  const [lessonPlan, setLessonPlan] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [subject, setSubject] = useState('');
  const [topic, setTopic] = useState('');
  const [context, setContext] = useState('');
  const [formErrors, setFormErrors] = useState<{ subject?: string; topic?: string }>({});

  // Chat State
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    { role: 'ai', content: '¡Hola! Soy tu asistente pedagógico. ¿En qué desafío de tu planificación te puedo ayudar hoy?' }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isChatting, setIsChatting] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory]);

  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

  const generateLessonPlan = async () => {
    const errors: { subject?: string; topic?: string } = {};
    if (!subject.trim()) errors.subject = 'La materia y nivel son obligatorios';
    if (!topic.trim()) errors.topic = 'El tema a planificar es obligatorio';
    
    setFormErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setIsGenerating(true);
    setLessonPlan('Generando planificación estratégica...');

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Crea una planificación para la materia ${subject} sobre el tema ${topic}. Contexto: ${context}. 
        
        Es OBLIGATORIO que incluyas una sección específica titulada "Vinculación con los NAP" donde menciones explícitamente los Núcleos de Aprendizaje Prioritarios correspondientes.
        
        Estructura la respuesta con:
        1. Vinculación con los NAP (Argentina)
        2. Inicio (Motivación)
        3. Desarrollo (Actividades)
        4. Cierre (Integración)
        5. Rúbrica de evaluación
        
        Usa el método ROCP.`,
        config: {
          systemInstruction: "Eres un experto en didáctica educativa en Argentina. Tu tarea es crear una secuencia didáctica estructurada usando el método ROCP (Rol, Objetivo, Contexto, Parámetros). El tono debe ser profesional y alentador. Debes identificar y mencionar explícitamente los NAP (Núcleos de Aprendizaje Prioritarios) vigentes en Argentina para el tema solicitado.",
        }
      });
      setLessonPlan(response.text || "No se pudo generar la respuesta.");
    } catch (error) {
      console.error(error);
      setLessonPlan("Error al conectar con Gemini. Por favor intenta de nuevo.");
    } finally {
      setIsGenerating(false);
    }
  };

  const sendChatMessage = async () => {
    if (!chatInput.trim() || isChatting) return;
    
    const userMsg = chatInput;
    setChatInput('');
    setChatHistory(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsChatting(true);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: userMsg,
        config: {
          systemInstruction: "Eres un Consultor Pedagógico experto en innovación educativa y diseño curricular para docentes argentinos. Tu objetivo es proporcionar ideas creativas, estrategias de enseñanza modernas (como ABP, Flipped Classroom, Gamificación) y consejos prácticos para la planificación escolar. Responde de manera empática, profesional y estructurada. Usa ejemplos locales cuando sea posible.",
        }
      });
      setChatHistory(prev => [...prev, { role: 'ai', content: response.text || "Lo siento, no pude procesar eso." }]);
    } catch (error) {
      console.error(error);
      setChatHistory(prev => [...prev, { role: 'ai', content: "Hubo un error al procesar tu consulta." }]);
    } finally {
      setIsChatting(false);
    }
  };

  const timeData = [
    { name: 'Planificación', Tradicional: 7, Gemini: 0.5 },
    { name: 'Corrección', Tradicional: 10, Gemini: 3 },
    { name: 'Adaptación DUA', Tradicional: 5, Gemini: 0.5 },
    { name: 'Investigación', Tradicional: 4, Gemini: 0.2 },
  ];

  const nextSlide = () => setCurrentSlide(prev => Math.min(prev + 1, totalSlides));
  const prevSlide = () => setCurrentSlide(prev => Math.max(prev - 1, 1));

  const downloadPDF = () => {
    const doc = new jsPDF();
    const splitText = doc.splitTextToSize(PROMPTS_CONTENT, 180);
    let y = 10;
    const pageHeight = doc.internal.pageSize.height;
    
    doc.setFontSize(16);
    doc.text("Kit de 50 Prompts Maestros", 10, y);
    y += 10;
    doc.setFontSize(10);
    
    splitText.forEach((line: string) => {
      if (y > pageHeight - 10) {
        doc.addPage();
        y = 10;
      }
      doc.text(line, 10, y);
      y += 5;
    });
    
    doc.save("Kit_Prompts_Maestros_Argentina.pdf");
  };

  return (
    <div className="min-h-screen bg-deep-dark text-slate-50 selection:bg-neon-green selection:text-black">
      {/* Background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-neon-green/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full" />
      </div>

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-12 min-h-[90vh] flex flex-col">
        <AnimatePresence mode="wait">
          {currentSlide === 1 && (
            <motion.div 
              key="slide1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex-grow flex flex-col justify-center items-center text-center"
            >
              <h1 className="text-5xl md:text-8xl font-display font-bold mb-6 tracking-tighter">
                IA para Planificación <span className="text-neon-green">Docente</span>
              </h1>
              <p className="text-2xl md:text-3xl text-slate-400 font-light italic mb-12 max-w-3xl">
                "Herramientas Modernas para Educadores del Siglo XXI: Gemini, NotebookLM y Copilot"
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
                <div className="p-6 bg-slate-900/50 rounded-2xl border border-slate-800 backdrop-blur-sm hover:border-neon-green transition-colors">
                  <Bot className="w-10 h-10 text-neon-green mb-4 mx-auto" />
                  <h3 className="font-bold text-white mb-2">Asistente Inteligente</h3>
                  <p className="text-sm text-slate-400">No sustituye, potencia tu creatividad.</p>
                </div>
                <div className="p-6 bg-slate-900/50 rounded-2xl border border-slate-800 backdrop-blur-sm hover:border-blue-500 transition-colors">
                  <Clock className="w-10 h-10 text-blue-500 mb-4 mx-auto" />
                  <h3 className="font-bold text-white mb-2">Ahorro de Tiempo</h3>
                  <p className="text-sm text-slate-400">Automatiza tareas repetitivas.</p>
                </div>
                <div className="p-6 bg-slate-900/50 rounded-2xl border border-slate-800 backdrop-blur-sm hover:border-purple-500 transition-colors">
                  <Users className="w-10 h-10 text-purple-500 mb-4 mx-auto" />
                  <h3 className="font-bold text-white mb-2">Personalización</h3>
                  <p className="text-sm text-slate-400">Adapta contenidos a cada alumno.</p>
                </div>
              </div>
            </motion.div>
          )}

          {currentSlide === 2 && (
            <motion.div 
              key="slide2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-grow"
            >
              <h2 className="text-4xl md:text-6xl font-display font-bold text-neon-green mb-12">¿Por qué usar IA en el aula?</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-slate-800/40 border border-slate-700 p-6 rounded-2xl hover:bg-slate-800/60 transition-all group">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Clock className="text-blue-400" size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">Ahorro de tiempo</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Generación automática de planificaciones, rúbricas y actividades en minutos. Automatización de tareas administrativas.
                  </p>
                </div>

                <div className="bg-slate-800/40 border border-slate-700 p-6 rounded-2xl hover:bg-slate-800/60 transition-all group">
                  <div className="w-12 h-12 bg-neon-green/20 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Target className="text-neon-green" size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">Personalización</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Rutas de aprendizaje adaptativas según el progreso. Materiales diferenciados por nivel de dificultad.
                  </p>
                </div>

                <div className="bg-slate-800/40 border border-slate-700 p-6 rounded-2xl hover:bg-slate-800/60 transition-all group">
                  <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <CheckCircle className="text-purple-400" size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">Evaluación</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Retroalimentación más rápida y coherente. Creación de rúbricas detalladas con criterios claros.
                  </p>
                </div>

                <div className="bg-slate-800/40 border border-slate-700 p-6 rounded-2xl hover:bg-slate-800/60 transition-all group">
                  <div className="w-12 h-12 bg-orange-500/20 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Layers className="text-orange-400" size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">Recursos</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Acceso a templates, bancos de preguntas y actividades multimedia listos para usar en el aula.
                  </p>
                </div>
              </div>
              <div className="mt-8 p-6 bg-blue-900/20 border border-blue-800 rounded-2xl flex items-start gap-4">
                <AlertTriangle className="text-blue-400 shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-blue-200 mb-1">Clave Fundamental</h4>
                  <p className="text-blue-100/80 text-sm">
                    La IA no sustituye al docente, sino que actúa como un <strong>asistente inteligente</strong> que potencia la creatividad y eficiencia pedagógica.
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {currentSlide === 3 && (
            <motion.div 
              key="slide3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-grow"
            >
              <h2 className="text-4xl md:text-6xl font-display font-bold text-neon-green mb-12">El Corazón del Prompt: R.O.C.P.</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="space-y-2">
                  <p className="text-xl text-slate-400 mb-8 font-semibold">Toca para profundizar en cada elemento:</p>
                  
                  <ExpandableCard title="R - Rol (¿Quién es la IA?)" icon={UserCheck}>
                    <p className="mb-4">El Rol define la identidad y el tono de la respuesta. Sin un rol, la IA responde como un buscador generalista.</p>
                    <div className="p-4 bg-neon-green/10 border border-neon-green/20 rounded-xl">
                      <p className="text-neon-green"><strong>Ejemplo:</strong> "Actúa como un psicopedagogo experto en inclusión escolar en el contexto de la Provincia de Buenos Aires".</p>
                    </div>
                  </ExpandableCard>

                  <ExpandableCard title="O - Objetivo (¿Qué quieres?)" icon={Target}>
                    <p className="mb-4">Define el producto final que necesitas. Mientras más específico sea el formato, mejor será el resultado.</p>
                    <div className="p-4 bg-neon-green/10 border border-neon-green/20 rounded-xl">
                      <p className="text-neon-green"><strong>Ejemplo:</strong> "Crea una rúbrica de evaluación con 5 niveles de desempeño para un proyecto de Ciencias Naturales".</p>
                    </div>
                  </ExpandableCard>

                  <ExpandableCard title="C - Contexto (¿Para quién?)" icon={Layers}>
                    <p className="mb-4">Aquí es donde la IA entiende tu aula. Debes mencionar el nivel, la zona geográfica y los recursos disponibles.</p>
                    <div className="p-4 bg-neon-green/10 border border-neon-green/20 rounded-xl">
                      <p className="text-neon-green"><strong>Ejemplo:</strong> "Escuela secundaria pública en Córdoba capital, curso de 30 alumnos de 4to año, con acceso parcial a internet".</p>
                    </div>
                  </ExpandableCard>

                  <ExpandableCard title="P - Parámetros (Reglas)" icon={Settings}>
                    <p className="mb-4">Son las restricciones o estilos finales. Formatos de tabla, longitud, menciones obligatorias, etc.</p>
                    <div className="p-4 bg-neon-green/10 border border-neon-green/20 rounded-xl">
                      <p className="text-neon-green"><strong>Ejemplo:</strong> "Usa lenguaje inclusivo, entrega el resultado en formato de tabla y menciona al menos un ejemplo de la vida cotidiana en Argentina".</p>
                    </div>
                  </ExpandableCard>
                </div>
                <div className="hidden lg:flex items-center justify-center">
                  <div className="relative w-full aspect-square max-w-md">
                    <div className="absolute inset-0 bg-neon-green/10 rounded-full animate-pulse" />
                    <div className="absolute inset-12 bg-neon-green/20 rounded-full animate-pulse delay-75" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <BrainCircuit size={160} className="text-neon-green" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {currentSlide === 4 && (
            <motion.div 
              key="slide4"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="flex-grow flex flex-col items-center"
            >
              <h2 className="text-4xl md:text-6xl font-display font-bold text-neon-green mb-8">Panorama de Herramientas</h2>
              
              <div className="w-full max-w-5xl h-[500px] relative">
                <ToolCarousel />
              </div>
            </motion.div>
          )}

          {currentSlide === 5 && (
            <motion.div 
              key="slide5"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-grow"
            >
              <h2 className="text-4xl md:text-6xl font-display font-bold text-neon-green mb-8">Casos de Uso Prácticos</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
                <div className="space-y-6">
                  <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
                    <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                      <Sparkles className="text-blue-400" /> Gemini: Creación desde Cero
                    </h3>
                    <div className="bg-black/30 p-4 rounded-xl font-mono text-sm text-green-400 mb-3">
                      "Crea una planificación semanal para ciencias naturales sobre el ciclo del agua para 5° grado."
                    </div>
                    <p className="text-slate-400 text-sm">Ideal para: Planificaciones, rúbricas, ideas creativas, adaptación de textos.</p>
                  </div>

                  <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
                    <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                      <BookOpen className="text-green-400" /> NotebookLM: Análisis Documental
                    </h3>
                    <div className="bg-black/30 p-4 rounded-xl font-mono text-sm text-green-400 mb-3">
                      "Sube el PDF del diseño curricular y pide: Resume los objetivos de aprendizaje para matemáticas de 3er año."
                    </div>
                    <p className="text-slate-400 text-sm">Ideal para: Estudiar normativas, crear guías de estudio, analizar textos largos.</p>
                  </div>
                </div>

                <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 flex flex-col justify-center items-center text-center">
                  <div className="mb-6 p-4 bg-neon-green/10 rounded-full">
                    <Zap size={48} className="text-neon-green" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">Consejo de Oro</h3>
                  <p className="text-xl text-slate-300 italic mb-6">
                    "Cuanto más detallado sea tu prompt (instrucción), mejor será el resultado. Incluye siempre: Rol, Objetivo, Contexto y Parámetros."
                  </p>
                  <div className="flex gap-2">
                    <span className="px-3 py-1 bg-slate-800 rounded-full text-xs text-slate-400">#ROCP</span>
                    <span className="px-3 py-1 bg-slate-800 rounded-full text-xs text-slate-400">#PromptEngineering</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {currentSlide === 6 && (
            <motion.div 
              key="slide6"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="flex-grow"
            >
              <h2 className="text-4xl md:text-6xl font-display font-bold text-neon-green mb-12">NAP: El Marco de Calidad</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="rounded-3xl bg-slate-800/50 overflow-hidden border border-slate-700 h-[400px] flex items-center justify-center p-12">
                   <div className="text-center">
                      <div className="text-8xl mb-6">📚</div>
                      <h3 className="text-3xl font-bold mb-2">Núcleos de Aprendizaje Prioritarios</h3>
                      <p className="text-slate-400">El estándar nacional argentino</p>
                   </div>
                </div>
                <div className="space-y-8">
                  <div className="bg-slate-800/40 border border-slate-700 rounded-3xl p-8">
                    <h3 className="text-2xl font-bold text-white mb-4">¿Qué son los NAP?</h3>
                    <p className="text-slate-400 leading-relaxed mb-6">
                      Los <strong>Núcleos de Aprendizaje Prioritarios</strong> son el conjunto de saberes que se consideran indispensables para que todos los estudiantes del país alcancen una base común de formación.
                    </p>
                    <div className="p-6 bg-blue-900/20 border border-blue-800 rounded-2xl">
                      <h4 className="font-bold text-blue-200 mb-2 flex items-center gap-2">
                        <Sparkles size={18} /> La IA como Auditora:
                      </h4>
                      <p className="text-blue-100/80 italic">
                        "Verifica si esta secuencia didáctica para 2do grado cumple con el NAP de Lengua referido a la comprensión de textos instructivos".
                      </p>
                    </div>
                  </div>
                  <div className="p-6 bg-neon-green/10 border border-neon-green/20 rounded-2xl flex gap-4 items-start">
                    <Lightbulb className="text-neon-green shrink-0 mt-1" size={24} />
                    <p className="text-lg text-slate-300">
                      <strong>Poder Oculto:</strong> Sube el PDF oficial de los NAP de tu jurisdicción y pide que todas las planificaciones se basen exclusivamente en ese documento.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {currentSlide === 7 && (
            <motion.div 
              key="slide7"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex-grow flex flex-col"
            >
              <h2 className="text-4xl md:text-6xl font-display font-bold text-neon-green mb-4">Laboratorio: Generador Maestro ✨</h2>
              <p className="text-slate-400 mb-12 text-xl">Demostración en vivo: Aplicando ROCP con la potencia de Gemini.</p>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 flex-grow">
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="block text-sm font-bold text-slate-400 uppercase tracking-wider">Materia y Nivel</label>
                    <input 
                      value={subject}
                      onChange={(e) => {
                        setSubject(e.target.value);
                        if (formErrors.subject) setFormErrors(prev => ({ ...prev, subject: undefined }));
                      }}
                      type="text" 
                      placeholder="Ej: Historia, 2do Año Secundaria" 
                      className={cn(
                        "w-full bg-slate-800/50 border rounded-xl p-4 text-white focus:outline-none focus:ring-2 transition-all",
                        formErrors.subject ? "border-red-500 focus:ring-red-500/50" : "border-slate-700 focus:ring-neon-green/50 focus:border-neon-green"
                      )}
                    />
                    {formErrors.subject && <p className="text-red-500 text-xs mt-1">{formErrors.subject}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-bold text-slate-400 uppercase tracking-wider">Tema a Planificar</label>
                    <input 
                      value={topic}
                      onChange={(e) => {
                        setTopic(e.target.value);
                        if (formErrors.topic) setFormErrors(prev => ({ ...prev, topic: undefined }));
                      }}
                      type="text" 
                      placeholder="Ej: Revolución de Mayo" 
                      className={cn(
                        "w-full bg-slate-800/50 border rounded-xl p-4 text-white focus:outline-none focus:ring-2 transition-all",
                        formErrors.topic ? "border-red-500 focus:ring-red-500/50" : "border-slate-700 focus:ring-neon-green/50 focus:border-neon-green"
                      )}
                    />
                    {formErrors.topic && <p className="text-red-500 text-xs mt-1">{formErrors.topic}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-bold text-slate-400 uppercase tracking-wider">Contexto Argentino</label>
                    <textarea 
                      value={context}
                      onChange={(e) => setContext(e.target.value)}
                      placeholder="Ej: Escuela en Salta, pocos recursos, alumnos interesados en música." 
                      className="w-full bg-slate-800/50 border border-slate-700 rounded-xl p-4 text-white focus:outline-none focus:ring-2 focus:ring-neon-green/50 focus:border-neon-green transition-all h-32 resize-none"
                    />
                  </div>
                  <button 
                    onClick={generateLessonPlan}
                    disabled={isGenerating}
                    className="w-full bg-neon-green text-black font-bold py-5 rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:hover:scale-100 shadow-lg shadow-neon-green/20"
                  >
                    {isGenerating ? (
                      <div className="w-6 h-6 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                    ) : (
                      <Sparkles size={20} />
                    )}
                    GENERAR SECUENCIA DIDÁCTICA ✨
                  </button>
                </div>
                
                <div className="flex flex-col h-full">
                  <label className="block text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">Resultado de la IA:</label>
                  <div className="flex-grow bg-slate-900 border border-slate-800 rounded-2xl p-6 font-mono text-sm text-slate-300 overflow-y-auto custom-scroll max-h-[500px] backdrop-blur-sm">
                    {lessonPlan ? (
                      <div className="prose prose-invert prose-neon max-w-none">
                        <Markdown>{lessonPlan}</Markdown>
                      </div>
                    ) : (
                      <div className="h-full flex items-center justify-center text-slate-600 italic text-center px-12">
                        Aquí aparecerá tu planificación generada en tiempo real usando el método ROCP...
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {currentSlide === 8 && (
            <motion.div 
              key="slide8"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="flex-grow flex flex-col"
            >
              <h2 className="text-4xl md:text-6xl font-display font-bold text-neon-green mb-12">Consultor Pedagógico ✨</h2>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 flex-grow">
                <div className="lg:col-span-1 space-y-6">
                  <div className="p-8 bg-slate-800/40 border border-slate-700 rounded-3xl backdrop-blur-sm">
                    <h3 className="font-bold text-2xl mb-6 text-white">¿Qué preguntar?</h3>
                    <ul className="space-y-4">
                      {[
                        "Dime 3 icebreakers para 5to año",
                        "¿Cómo explico la fotosíntesis con arte?",
                        "Dame una idea de ABP para geografía",
                        "¿Cómo uso IA si no tengo internet?",
                        "Estrategias para alumnos desmotivados",
                        "Ideas para un proyecto interdisciplinario"
                      ].map((q, i) => (
                        <li key={i} className="flex items-start gap-3 text-slate-400 group cursor-pointer hover:text-neon-green transition-colors" onClick={() => setChatInput(q)}>
                          <ChevronRight size={18} className="text-neon-green mt-1 shrink-0" />
                          <span>{q}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-3xl bg-slate-800/50 overflow-hidden border border-slate-700 h-64 flex items-center justify-center">
                    <BrainCircuit size={80} className="text-slate-700" />
                  </div>
                </div>
                
                <div className="lg:col-span-2 flex flex-col bg-slate-900/80 border border-slate-800 rounded-3xl p-6 backdrop-blur-md shadow-2xl">
                  <div className="flex-grow overflow-y-auto mb-6 p-4 space-y-6 custom-scroll" style={{ maxHeight: '450px' }}>
                    {chatHistory.map((msg, i) => (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        key={i} 
                        className={cn(
                          "max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed",
                          msg.role === 'user' 
                            ? "bg-neon-green text-black ml-auto font-medium rounded-tr-none shadow-lg shadow-neon-green/10" 
                            : "bg-slate-800 text-slate-200 rounded-tl-none border border-slate-700"
                        )}
                      >
                        <Markdown>{msg.content}</Markdown>
                      </motion.div>
                    ))}
                    {isChatting && (
                      <div className="bg-slate-800 p-4 rounded-2xl rounded-tl-none text-slate-400 text-sm animate-pulse border border-slate-700 w-fit">
                        Pensando una estrategia pedagógica...
                      </div>
                    )}
                    <div ref={chatEndRef} />
                  </div>
                  <div className="flex gap-3">
                    <input 
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && sendChatMessage()}
                      type="text" 
                      placeholder="Escribe tu consulta pedagógica..." 
                      className="flex-grow bg-slate-800 border border-slate-700 rounded-xl p-5 text-white focus:outline-none focus:ring-2 focus:ring-neon-green/50 focus:border-neon-green transition-all"
                    />
                    <button 
                      onClick={sendChatMessage}
                      disabled={isChatting || !chatInput.trim()}
                      className="bg-neon-green text-black p-5 rounded-xl font-bold hover:scale-105 active:scale-95 transition-all disabled:opacity-50 shadow-lg shadow-neon-green/20"
                    >
                      <Send size={24} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {currentSlide === 9 && (
            <motion.div 
              key="slide9"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-grow flex flex-col"
            >
              <h2 className="text-4xl md:text-6xl font-display font-bold text-neon-green mb-8">¿Sin Internet? La Solución Offline ✨</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 flex-grow">
                <div className="space-y-8">
                  <div className="bg-slate-800/40 border border-slate-700 rounded-3xl p-8">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="p-4 bg-orange-500/20 rounded-2xl text-orange-400">
                        <WifiOff size={32} />
                      </div>
                      <h3 className="text-3xl font-bold text-white">GPT4All</h3>
                    </div>
                    <p className="text-slate-400 text-lg leading-relaxed mb-6">
                      Es un ecosistema de código abierto que te permite ejecutar modelos de lenguaje potentes <strong>directamente en tu propia computadora</strong>, sin necesidad de conexión a internet y con total privacidad.
                    </p>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <ShieldCheck className="text-neon-green shrink-0 mt-1" size={20} />
                        <p className="text-slate-300"><strong>Privacidad Total:</strong> Tus datos nunca salen de tu máquina.</p>
                      </div>
                      <div className="flex items-start gap-3">
                        <Monitor className="text-neon-green shrink-0 mt-1" size={20} />
                        <p className="text-slate-300"><strong>Sin Costo:</strong> No requiere suscripciones ni pagos por uso.</p>
                      </div>
                      <div className="flex items-start gap-3">
                        <Zap className="text-neon-green shrink-0 mt-1" size={20} />
                        <p className="text-slate-300"><strong>Eficiente:</strong> Funciona en la mayoría de las laptops modernas.</p>
                      </div>
                    </div>
                  </div>

                  <a 
                    href="https://www.nomic.ai/gpt4all" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="group bg-neon-green text-black font-bold py-6 px-8 rounded-2xl flex items-center justify-center gap-4 hover:scale-[1.02] transition-all shadow-lg shadow-neon-green/20"
                  >
                    <Download size={24} />
                    <div className="text-left">
                      <div className="text-xl">Descargar GPT4All</div>
                      <div className="text-sm opacity-70 font-normal">Disponible para Windows, macOS y Linux</div>
                    </div>
                    <ChevronRight className="ml-auto group-hover:translate-x-2 transition-transform" />
                  </a>
                </div>

                <div className="space-y-6">
                  <h4 className="text-xl font-bold text-white mb-4 uppercase tracking-widest text-slate-500">Funcionalidades Clave Offline para Docentes</h4>
                  <div className="grid grid-cols-1 gap-4">
                    <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl">
                      <h5 className="font-bold text-neon-green mb-2 flex items-center gap-2"><FileText size={16} /> Planificación Basada en NAP</h5>
                      <p className="text-slate-400 text-sm">Genera secuencias didácticas y actividades alineadas a los Núcleos de Aprendizaje Prioritarios, incluso en escuelas rurales sin conectividad.</p>
                    </div>
                    <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl">
                      <h5 className="font-bold text-neon-green mb-2 flex items-center gap-2"><BookOpen size={16} /> Análisis de Documentos Locales</h5>
                      <p className="text-slate-400 text-sm">Chatea con tus propios PDFs (diseños curriculares, textos literarios) y archivos de texto sin necesidad de subirlos a la nube.</p>
                    </div>
                    <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl">
                      <h5 className="font-bold text-neon-green mb-2 flex items-center gap-2"><MessageSquare size={16} /> Asistente de Escritura y Corrección</h5>
                      <p className="text-slate-400 text-sm">Redacta informes de progreso, comunicados a familias, y corrige textos de alumnos en cualquier lugar y momento.</p>
                    </div>
                    <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl">
                      <h5 className="font-bold text-neon-green mb-2 flex items-center gap-2"><Users size={16} /> Adaptación DUA Local</h5>
                      <p className="text-slate-400 text-sm">Adapta materiales y actividades para estudiantes con necesidades específicas de forma privada y segura en tu equipo.</p>
                    </div>
                  </div>
                  <div className="p-6 bg-blue-900/20 border border-blue-800 rounded-2xl italic text-blue-200 text-sm">
                    "Ideal para docentes rurales o escuelas con señal inestable. Solo descargas el modelo una vez y lo usas para siempre."
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {currentSlide === 10 && (
            <motion.div 
              key="slide10"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="flex-grow flex flex-col justify-center items-center"
            >
              <h2 className="text-4xl md:text-7xl font-display font-bold text-neon-green mb-8 text-center">Recursos y Siguientes Pasos</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-5xl mb-12">
                <div className="bg-slate-800/50 p-8 rounded-3xl border border-slate-700 flex flex-col items-center text-center">
                  <div className="bg-white p-4 rounded-2xl mb-6">
                    <QrCode size={150} className="text-black" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Kit de Prompts Maestros</h3>
                  <p className="text-slate-400 mb-6">Descarga los 50 prompts esenciales para docentes argentinos.</p>
                  <button 
                    onClick={downloadPDF}
                    className="bg-neon-green text-black font-bold py-3 px-6 rounded-xl hover:scale-105 transition-transform w-full flex items-center justify-center gap-2"
                  >
                    <FileText size={20} /> Descargar PDF
                  </button>
                </div>

                <div className="flex flex-col justify-center space-y-6">
                  <a 
                    href="https://support.google.com/a/answer/16350447" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700 hover:border-blue-500 transition-colors cursor-pointer group block"
                  >
                    <div className="flex items-center gap-4 mb-2">
                      <div className="p-3 bg-blue-500/20 rounded-full text-blue-400 group-hover:scale-110 transition-transform"><GraduationCap /></div>
                      <h4 className="font-bold text-white text-lg">Guía de Inicio Rápido</h4>
                    </div>
                    <p className="text-slate-400 text-sm pl-16">Tutorial paso a paso para configurar tu cuenta educativa.</p>
                  </a>

                  <a 
                    href="https://blog.google/technology/ai/notebooklm-google-ai/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700 hover:border-green-500 transition-colors cursor-pointer group block"
                  >
                    <div className="flex items-center gap-4 mb-2">
                      <div className="p-3 bg-green-500/20 rounded-full text-green-400 group-hover:scale-110 transition-transform"><BookOpen /></div>
                      <h4 className="font-bold text-white text-lg">Manual NotebookLM</h4>
                    </div>
                    <p className="text-slate-400 text-sm pl-16">Guía oficial: Cómo usar NotebookLM para potenciar tus clases.</p>
                  </a>

                  <a 
                    href="https://tactiq.io/es/aprende/gemini-vs-copilot" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700 hover:border-purple-500 transition-colors cursor-pointer group block"
                  >
                    <div className="flex items-center gap-4 mb-2">
                      <div className="p-3 bg-purple-500/20 rounded-full text-purple-400 group-hover:scale-110 transition-transform"><Layout /></div>
                      <h4 className="font-bold text-white text-lg">Comparativa Gemini vs Copilot</h4>
                    </div>
                    <p className="text-slate-400 text-sm pl-16">Análisis detallado para elegir tu mejor aliado.</p>
                  </a>
                </div>
              </div>

              <button 
                onClick={() => setCurrentSlide(1)} 
                className="text-slate-500 hover:text-white transition-colors uppercase text-sm tracking-[0.2em] font-bold border-b border-transparent hover:border-white pb-1"
              >
                Volver al inicio
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Navigation Controls */}
      <div className="fixed bottom-10 right-10 flex gap-4 z-50">
        <button 
          onClick={prevSlide}
          disabled={currentSlide === 1}
          className="bg-slate-800/80 backdrop-blur-md text-white p-4 rounded-2xl hover:bg-slate-700 transition-all disabled:opacity-30 disabled:cursor-not-allowed border border-slate-700"
        >
          <ChevronLeft size={28} />
        </button>
        <div className="bg-slate-800/80 backdrop-blur-md text-white px-6 py-4 rounded-2xl flex items-center font-bold border border-slate-700">
          {currentSlide} / {totalSlides}
        </div>
        <button 
          onClick={nextSlide}
          disabled={currentSlide === totalSlides}
          className="bg-neon-green text-black p-4 rounded-2xl hover:scale-110 active:scale-95 transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-lg shadow-neon-green/20"
        >
          <ChevronRight size={28} />
        </button>
      </div>

      {/* Progress Bar */}
      <div className="fixed bottom-0 left-0 h-1 bg-neon-green transition-all duration-500 z-50" style={{ width: `${(currentSlide / totalSlides) * 100}%` }} />
    </div>
  );
}
