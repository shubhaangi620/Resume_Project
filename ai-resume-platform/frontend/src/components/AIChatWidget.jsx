// ─── AI Chat Coach (Floating Widget) ─────────────────────────────────────────
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, Sparkles } from 'lucide-react';

const AI_RESPONSES = [
  "Based on your resume, I recommend quantifying your impact in the Work Experience section. For example, instead of 'Improved performance', try 'Improved application performance by 40%, reducing load time from 3s to 1.8s'.",
  "Your keyword match for Senior Product Designer roles is 78%. To reach 90%+, consider adding 'Design Tokens', 'Component Library', and 'Accessibility (WCAG)' to your skills section.",
  "Your resume is in the top 15% for Designer roles — great work! The ATS score of 84 means most automated systems will pass it through. To reach 95+, try updating your Professional Summary to mention the specific role title.",
  "I noticed you have strong UX skills but the resume doesn't mention 'Stakeholder Management' or 'Cross-functional Leadership' which are high-priority keywords for senior roles at Figma and Stripe.",
  "For your target role of Senior Product Designer, I suggest restructuring your experience bullets using the STAR method: Situation, Task, Action, Result. This resonates strongly with FAANG recruiters.",
  "Your education section is strong! I'd suggest adding relevant certifications like 'Google UX Design Certificate' or 'Interaction Design Foundation' to further differentiate yourself.",
  "The skills section could benefit from grouping: Tools (Figma, Sketch), Methods (User Research, A/B Testing), and Technical (React, Design Systems). This makes it easier for recruiters to scan.",
];

let responseIdx = 0;

export default function AIChatWidget({ context = 'general' }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, role: 'ai', text: "Hi! I've analyzed your resume. I can help you optimize it for your target roles, improve your ATS score, or answer any career questions. What would you like to work on?" },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => { if (isOpen) scrollToBottom(); }, [messages, isOpen]);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg = { id: Date.now(), role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response delay
    await new Promise(r => setTimeout(r, 600 + Math.random() * 800));
    const aiResponse = AI_RESPONSES[responseIdx % AI_RESPONSES.length];
    responseIdx++;
    setMessages(prev => [...prev, { id: Date.now(), role: 'ai', text: aiResponse }]);
    setIsTyping(false);
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        className="fixed bottom-6 right-6 w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg z-50 hover:bg-blue-700 transition-colors"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        style={{ boxShadow: '0 4px 20px rgba(59,130,246,0.5)' }}
      >
        {isOpen ? <X size={22} /> : <MessageCircle size={22} />}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
            <span className="text-xs"></span>
          </span>
        )}
      </motion.button>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 w-80 rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden"
            style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', height: '420px' }}
          >
            {/* Header */}
            <div className="flex items-center gap-3 p-4 border-b" style={{ borderColor: 'var(--border)', background: 'linear-gradient(135deg, #1d4ed8, #7c3aed)' }}>
              <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                <Sparkles size={16} className="text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Resume Coach</p>
                <p className="text-xs text-blue-200">AI ASSISTANT ONLINE</p>
              </div>
              <button onClick={() => setIsOpen(false)} className="ml-auto text-white/70 hover:text-white">
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map(msg => (
                <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.role === 'ai' && (
                    <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center mr-2 flex-shrink-0 mt-1">
                      <Bot size={14} className="text-white" />
                    </div>
                  )}
                  <div className={msg.role === 'user' ? 'chat-msg-user' : 'chat-msg-ai'}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                    <Bot size={14} className="text-white" />
                  </div>
                  <div className="chat-msg-ai">
                    <div className="flex gap-1">
                      {[0, 1, 2].map(i => (
                        <div key={i} className="w-2 h-2 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                      ))}
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-3 border-t" style={{ borderColor: 'var(--border)' }}>
              <div className="flex gap-2">
                <input
                  className="input text-sm flex-1"
                  style={{ height: '38px', background: 'var(--bg-secondary)' }}
                  placeholder="Ask your coach anything..."
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={handleKey}
                />
                <button
                  className="btn btn-primary"
                  style={{ padding: '0 12px', height: '38px' }}
                  onClick={sendMessage}
                  disabled={!input.trim()}
                >
                  <Send size={15} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
