import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bike, 
  Cpu, 
  Weight, 
  Zap, 
  MessageSquare, 
  ChevronRight, 
  Send, 
  Box, 
  CheckCircle2, 
  AlertCircle,
  TrendingDown,
  Layers
} from 'lucide-react';
import { inventory } from './inventory';
import { Product, ChatMessage } from './types';
import { chatWithDrFontaine } from './services/geminiService';

export default function App() {
  const [activeTab, setActiveTab] = useState<'inventory' | 'chat'>('inventory');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', content: 'Bienvenido a Dr Fontaine. Soy su Consultor Técnico Senior. ¿En qué optimización de rendimiento estamos trabajando hoy? Podemos hablar de W/kg, eficiencia mecánica o compatibilidad de transmisiones.' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;
    
    const userMsg: ChatMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const response = await chatWithDrFontaine([...messages, userMsg]);
      setMessages(prev => [...prev, { role: 'model', content: response }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', content: 'Error técnico en la comunicación. Por favor, verifique su conexión o intente nuevamente.' }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col technical-grid">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-accent rounded-sm flex items-center justify-center rotate-45">
              <Bike className="text-white -rotate-45" size={20} />
            </div>
            <div>
              <h1 className="font-bold text-xl tracking-tighter uppercase italic">Dr Fontaine</h1>
              <p className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase">Performance Engine v1.0</p>
            </div>
          </div>
          
          <nav className="flex gap-1 p-1 bg-zinc-900 rounded-lg">
            <button 
              onClick={() => setActiveTab('inventory')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all flex items-center gap-2 ${activeTab === 'inventory' ? 'bg-zinc-800 text-white shadow-lg' : 'text-zinc-400 hover:text-zinc-200'}`}
            >
              <Box size={16} /> Inventario
            </button>
            <button 
              onClick={() => setActiveTab('chat')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all flex items-center gap-2 ${activeTab === 'chat' ? 'bg-zinc-800 text-white shadow-lg' : 'text-zinc-400 hover:text-zinc-200'}`}
            >
              <MessageSquare size={16} /> Consultor AI
            </button>
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-6 overflow-hidden flex flex-col">
        <AnimatePresence mode="wait">
          {activeTab === 'inventory' ? (
            <motion.div 
              key="inventory"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {inventory.map((product) => (
                <ProductCard key={product.id} product={product} onInquiry={() => { setActiveTab('chat'); }} />
              ))}
            </motion.div>
          ) : (
            <motion.div 
              key="chat"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="flex-1 flex flex-col bg-zinc-900/50 border border-zinc-800 rounded-xl overflow-hidden backdrop-blur-sm"
            >
              {/* Chat Header */}
              <div className="p-4 border-b border-zinc-800 bg-zinc-900/80 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center border border-zinc-700">
                      <Cpu className="text-brand-accent" size={20} />
                    </div>
                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-zinc-900 shadow-sm animate-pulse"></div>
                  </div>
                  <div>
                    <h2 className="font-bold text-sm">Consultor Dr Fontaine</h2>
                    <p className="text-[10px] text-zinc-500 font-mono">EN LÍNEA / ANÁLISIS TÉCNICO ACTIVO</p>
                  </div>
                </div>
              </div>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
                {messages.map((msg, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[85%] md:max-w-[70%] p-4 rounded-2xl text-sm leading-relaxed ${
                      msg.role === 'user' 
                        ? 'bg-brand-accent text-white rounded-tr-none' 
                        : 'bg-zinc-800/80 text-zinc-200 border border-zinc-700 rounded-tl-none font-sans'
                    }`}>
                      {msg.content.split('\n').map((line, index) => (
                        <p key={index} className={line.trim() === '' ? 'h-2' : 'mb-1'}>
                          {line}
                        </p>
                      ))}
                    </div>
                  </motion.div>
                ))}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-zinc-800/80 p-3 rounded-2xl rounded-tl-none border border-zinc-700">
                      <div className="flex gap-1">
                        <div className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce"></div>
                        <div className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                        <div className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              {/* Input Area */}
              <div className="p-4 bg-zinc-900/80 border-t border-zinc-800">
                <div className="relative group">
                  <input 
                    type="text" 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Pregunte por compatibilidad, peso o vatios..."
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-4 pl-5 pr-14 text-sm focus:outline-none focus:border-brand-accent transition-all placeholder:text-zinc-600 font-sans"
                  />
                  <button 
                    onClick={handleSend}
                    disabled={isTyping}
                    className="absolute right-2 top-2 bottom-2 px-4 bg-zinc-800 hover:bg-brand-accent text-white rounded-lg transition-all flex items-center justify-center disabled:opacity-50"
                  >
                    <Send size={18} />
                  </button>
                </div>
                <div className="mt-3 flex justify-center gap-6">
                  <span className="text-[10px] text-zinc-600 flex items-center gap-1 uppercase font-mono tracking-wider">
                    <CheckCircle2 size={10} /> Datos Verificados
                  </span>
                  <span className="text-[10px] text-zinc-600 flex items-center gap-1 uppercase font-mono tracking-wider">
                    <AlertCircle size={10} /> Stock en Tiempo Real
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer Info */}
      <footer className="border-t border-zinc-900 bg-zinc-950 p-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] text-zinc-500 font-mono text-center md:text-left">
            ESTA INTERFAZ ESTÁ OPTIMIZADA PARA PROFESIONALES. EL RENDIMIENTO DEPENDE DE LA INSTALACIÓN TÉCNICA CORRECTA.
          </p>
          <div className="flex gap-4">
             <div className="px-2 py-1 bg-zinc-900 rounded border border-zinc-800 text-[10px] text-zinc-400 font-mono">
               SYS_STATUS: NOMINAL
             </div>
             <div className="px-2 py-1 bg-zinc-900 rounded border border-zinc-800 text-[10px] text-zinc-400 font-mono">
               LATENCY: 42ms
             </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ProductCard({ product, onInquiry }: { product: Product, onInquiry: () => void, key?: string }) {
  return (
    <div className="bg-zinc-900/40 border border-zinc-800 rounded-xl overflow-hidden hover:border-zinc-700 transition-all group flex flex-col">
      <div className="p-5 flex-1">
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className="text-[10px] font-mono text-brand-accent tracking-widest uppercase mb-1 block">{product.brand}</span>
            <h3 className="font-bold text-lg leading-tight uppercase italic">{product.name}</h3>
          </div>
          <div className="bg-zinc-800 px-2 py-1 rounded text-xs font-mono text-zinc-400">
             #{product.id.split('-').pop()?.toUpperCase()}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-zinc-800/50 flex items-center justify-center border border-zinc-700/50">
              <Weight size={14} className="text-zinc-400" />
            </div>
            <div>
              <p className="text-[10px] text-zinc-500 uppercase font-mono">Peso</p>
              <p className="text-sm font-bold">{product.weight}g</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-zinc-800/50 flex items-center justify-center border border-zinc-700/50">
              <Layers size={14} className="text-zinc-400" />
            </div>
            <div>
              <p className="text-[10px] text-zinc-500 uppercase font-mono">Material</p>
              <p className="text-sm font-bold truncate max-w-[80px]">{product.material.split(',')[0]}</p>
            </div>
          </div>
        </div>

        <div className="space-y-3 mb-6">
          <div className="flex items-start gap-2">
            <Zap size={14} className="text-brand-accent mt-0.5" />
            <p className="text-xs text-zinc-300 italic">{product.performanceBenefit}</p>
          </div>
          <div className="flex flex-wrap gap-1">
            {product.technologies.slice(0, 3).map(tech => (
              <span key={tech} className="text-[9px] bg-zinc-800/80 px-1.5 py-0.5 rounded text-zinc-400 font-mono uppercase">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="p-4 bg-zinc-950/50 border-t border-zinc-800 flex items-center justify-between">
        <div>
          <p className="text-[10px] text-zinc-500 uppercase font-mono">Inversión</p>
          <p className="text-lg font-bold text-white">${product.price}</p>
        </div>
        <button 
          onClick={onInquiry}
          className="bg-brand-accent/10 hover:bg-brand-accent text-brand-accent hover:text-white px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 uppercase tracking-tighter"
        >
          Análisis AI <ChevronRight size={14} />
        </button>
      </div>
      
      {/* Stock indicator overlay */}
      <div className="absolute top-2 right-2 flex items-center gap-1.5 bg-zinc-950/80 backdrop-blur-sm px-2 py-0.5 rounded-full border border-zinc-800">
        <div className={`w-1.5 h-1.5 rounded-full ${product.stock > 0 ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]' : 'bg-red-500'}`}></div>
        <span className="text-[9px] font-mono text-zinc-400 uppercase">{product.stock > 0 ? `Stock: ${product.stock}` : 'Agotado'}</span>
      </div>
    </div>
  );
}
