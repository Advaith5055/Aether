import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Brain, Loader2, Maximize2, Minimize2, Bot, User } from 'lucide-react';
import { generateAgentResponse } from '../services/aiAgentService';
import ReactMarkdown from 'react-markdown';

export default function AIAgentInterface({ contextType, contextData }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'model', content: `AETHER AI Core connected. Accessing **${contextType}** telemetry. How can I assist you?` }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async (e) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await generateAgentResponse(contextType, contextData, userMessage, messages);
      setMessages(prev => [...prev, { role: 'model', content: response }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', content: 'Connection to AETHER Core interrupted.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  // Agent color themes based on context
  const theme = {
    'command-hub': 'emerald',
    'logistics': 'cyan',
    'analytics': 'purple'
  }[contextType] || 'emerald';

  const themeConfig = {
    emerald: {
      gradient: 'from-emerald-500 to-teal-600',
      text: 'text-emerald-400',
      border: 'border-emerald-500/30',
      shadow: 'shadow-[0_0_15px_rgba(16,185,129,0.3)]',
      bgDot: 'bg-emerald-400',
      prose: 'prose-strong:text-emerald-400 prose-a:text-emerald-400',
      buttonHover: 'hover:bg-emerald-500/20 hover:text-emerald-300'
    },
    cyan: {
      gradient: 'from-cyan-500 to-blue-600',
      text: 'text-cyan-400',
      border: 'border-cyan-500/30',
      shadow: 'shadow-[0_0_15px_rgba(6,182,212,0.3)]',
      bgDot: 'bg-cyan-400',
      prose: 'prose-strong:text-cyan-400 prose-a:text-cyan-400',
      buttonHover: 'hover:bg-cyan-500/20 hover:text-cyan-300'
    },
    purple: {
      gradient: 'from-purple-500 to-fuchsia-600',
      text: 'text-fuchsia-400',
      border: 'border-purple-500/30',
      shadow: 'shadow-[0_0_15px_rgba(168,85,247,0.3)]',
      bgDot: 'bg-purple-400',
      prose: 'prose-strong:text-fuchsia-400 prose-a:text-fuchsia-400',
      buttonHover: 'hover:bg-purple-500/20 hover:text-purple-300'
    }
  }[theme];

  const agentName = {
    'command-hub': 'Tactical AI Co-Pilot',
    'logistics': 'Logistics Dispatch AI',
    'analytics': 'ESG Analytics AI'
  }[contextType] || 'AETHER AI';

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-8 right-8 z-[9999] w-16 h-16 rounded-full bg-[#0a0a0a] border border-white/[0.1] shadow-[0_10px_40px_rgba(0,0,0,0.8)] flex items-center justify-center group transition-all duration-500 hover:scale-110 hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]`}
      >
        <div className={`absolute inset-0 bg-gradient-to-br ${themeConfig.gradient} opacity-20 rounded-full group-hover:opacity-40 transition-opacity duration-500 blur-sm`} />
        <div className={`absolute inset-0 rounded-full border ${themeConfig.border} animate-spin-slow`} style={{ animationDuration: '4s' }} />
        <div className={`absolute inset-1 rounded-full border border-dashed ${themeConfig.border} animate-spin-slow`} style={{ animationDuration: '6s', animationDirection: 'reverse' }} />
        <Brain className={`w-7 h-7 ${themeConfig.text} relative z-10 drop-shadow-[0_0_10px_currentColor] group-hover:scale-110 transition-transform duration-500`} />
      </button>
    );
  }

  return (
    <div className={`fixed bottom-6 right-6 z-[9999] flex flex-col bg-[#050505]/95 backdrop-blur-3xl border border-white/[0.1] shadow-[0_30px_80px_rgba(0,0,0,0.9)] rounded-3xl overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${isExpanded ? 'w-[700px] h-[85vh] bottom-8 right-8' : 'w-[400px] h-[600px]'}`}>
      
      {/* Decorative Top Glow */}
      <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${themeConfig.gradient} opacity-80`} />
      <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-24 bg-gradient-to-b ${themeConfig.gradient} opacity-10 blur-3xl pointer-events-none`} />

      {/* Header */}
      <div className="flex items-center justify-between p-5 border-b border-white/[0.08] bg-white/[0.02] relative z-10">
        <div className="flex items-center gap-4">
          <div className={`relative w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br ${themeConfig.gradient} ${themeConfig.shadow} overflow-hidden group`}>
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
            <Bot className="w-5 h-5 text-white drop-shadow-md relative z-10" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white tracking-widest">{agentName}</h3>
            <div className="flex items-center gap-2 mt-1">
              <span className={`w-2 h-2 rounded-full ${themeConfig.bgDot} animate-pulse shadow-[0_0_8px_currentColor]`} />
              <span className={`text-xs font-mono tracking-widest uppercase ${themeConfig.text}`}>System Online</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <button onClick={() => setIsExpanded(!isExpanded)} className="p-2 rounded-xl text-gray-500 hover:text-white hover:bg-white/[0.08] transition-all duration-300">
            {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
          <button onClick={() => setIsOpen(false)} className="p-2 rounded-xl text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-all duration-300">
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6 custom-scrollbar relative bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDE1Ii8+Cjwvc3ZnPg==')]">
        {messages.map((msg, i) => (
          <div key={i} className={`flex w-full ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              
              {/* Avatar */}
              <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center mt-auto mb-1 ${
                msg.role === 'user' 
                  ? 'bg-gray-800 border border-gray-700' 
                  : `bg-gradient-to-br ${themeConfig.gradient} ${themeConfig.shadow}`
              }`}>
                {msg.role === 'user' ? <User className="w-4 h-4 text-gray-400" /> : <Bot className="w-4 h-4 text-white" />}
              </div>

              {/* Bubble */}
              <div className={`relative px-5 py-3.5 rounded-2xl text-sm leading-relaxed shadow-lg ${
                msg.role === 'user' 
                  ? 'bg-[#1a1a1a] text-gray-200 border border-white/[0.08] rounded-br-sm' 
                  : `bg-black/60 backdrop-blur-md border border-white/[0.05] text-gray-300 rounded-bl-sm shadow-[inset_1px_1px_1px_rgba(255,255,255,0.05)]`
              }`}>
                {msg.role === 'model' ? (
                  <div className={`prose prose-invert prose-sm max-w-none 
                    prose-p:leading-relaxed prose-p:mb-3 last:prose-p:mb-0
                    prose-headings:text-white prose-headings:font-bold prose-headings:tracking-wide
                    prose-li:my-0.5 prose-ul:my-2 prose-ol:my-2
                    ${themeConfig.prose}
                  `}>
                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                  </div>
                ) : (
                  <p>{msg.content}</p>
                )}
              </div>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start w-full">
            <div className="flex gap-3 max-w-[85%]">
              <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center mt-auto mb-1 bg-gradient-to-br ${themeConfig.gradient} ${themeConfig.shadow}`}>
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="bg-black/60 backdrop-blur-md border border-white/[0.05] rounded-2xl rounded-bl-sm px-5 py-4 flex items-center gap-3">
                <div className="flex gap-1.5">
                  <div className={`w-1.5 h-1.5 rounded-full ${themeConfig.bgDot} animate-bounce`} style={{ animationDelay: '0ms' }} />
                  <div className={`w-1.5 h-1.5 rounded-full ${themeConfig.bgDot} animate-bounce`} style={{ animationDelay: '150ms' }} />
                  <div className={`w-1.5 h-1.5 rounded-full ${themeConfig.bgDot} animate-bounce`} style={{ animationDelay: '300ms' }} />
                </div>
                <span className={`text-xs font-mono uppercase tracking-widest ${themeConfig.text}`}>Analyzing...</span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} className="h-2" />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-[#0a0a0a] border-t border-white/[0.08] relative z-10">
        <form onSubmit={handleSend} className="relative flex items-center group/form">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Initialize query sequence..."
            className="w-full h-14 bg-black/50 border border-white/[0.1] rounded-2xl pl-5 pr-14 text-sm font-medium text-white placeholder-gray-600 focus:outline-none focus:border-white/[0.2] focus:bg-black transition-all shadow-[inset_0_2px_10px_rgba(0,0,0,0.5)]"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className={`absolute right-2 p-2.5 rounded-xl transition-all duration-300 ${
              input.trim() && !isLoading 
                ? `${themeConfig.text} ${themeConfig.buttonHover} scale-100 opacity-100` 
                : 'text-gray-600 scale-90 opacity-50 cursor-not-allowed'
            }`}
          >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5 -ml-0.5" />}
          </button>
        </form>
      </div>
    </div>
  );
}
