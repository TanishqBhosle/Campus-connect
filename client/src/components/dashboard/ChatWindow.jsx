import { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import { Send, User, X, Sparkles, ShieldCheck, Video } from 'lucide-react';
import api from '../../api/axios';
import { motion, AnimatePresence } from 'framer-motion';
import useAuthStore from '../../store/useAuthStore';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

const ChatWindow = ({ receiverId, receiverName, onClose }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [socket, setSocket] = useState(null);
  const user = useAuthStore(state => state.user);
  const scrollRef = useRef();

  useEffect(() => {
    // Fetch existing messages from DB first
    const loadMessages = async () => {
      try {
        const response = await api.get(`/messages/${receiverId}`);
        setMessages(response.data);
      } catch (err) {
        console.error('Failed to load chat history', err);
      }
    };
    
    loadMessages();

    const newSocket = io(SOCKET_URL);
    setSocket(newSocket);

    // Join personal room to receive messages
    newSocket.emit('join', user.id);

    newSocket.on('receive_message', (message) => {
      // Only add message if it belongs to this conversation
      if (message.senderId === receiverId || message.receiverId === receiverId) {
        setMessages((prev) => {
          if (prev.some(m => m.id === message.id)) return prev;
          return [...prev, message];
        });
      }
    });

    return () => newSocket.close();
  }, [receiverId, user.id]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    try {
      // 1. Save to Database via API
      const response = await api.post('/messages', {
        receiverId,
        content: input
      });
      
      const savedMessage = response.data;

      // 2. Emit to Socket for Real-Time delivery
      socket.emit('send_message', savedMessage);
      
      // 3. Update local UI
      setMessages((prev) => [...prev, savedMessage]);
      setInput('');
    } catch (err) {
      console.error('Failed to send message', err);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 100, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 100, scale: 0.9 }}
      className="flex flex-col h-[600px] bg-white rounded-[2.5rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] border border-slate-100 overflow-hidden w-[400px] fixed bottom-8 right-8 z-[100]"
    >
      {/* Premium Header */}
      <div className="p-6 bg-brand-green text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
           <Sparkles size={60} />
        </div>
        <div className="flex justify-between items-center relative z-10">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center font-display font-black text-xl border border-white/10">
                {receiverName.charAt(0)}
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-400 border-2 border-brand-green rounded-full shadow-sm" />
            </div>
            <div>
              <h3 className="font-display font-extrabold text-lg leading-tight flex items-center gap-1.5">
                {receiverName}
                <ShieldCheck size={14} className="text-white/70" />
              </h3>
              <span className="text-[10px] font-black uppercase tracking-widest text-white/70">Secure Session</span>
            </div>
          </div>
          <button onClick={onClose} className="p-3 hover:bg-white/10 rounded-2xl transition-all">
            <X size={20} />
          </button>
        </div>
      </div>
      
      {/* Message Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#fcfdfe]">
        <div className="text-center mb-8">
           <span className="px-4 py-1.5 bg-slate-100 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] rounded-full">Conversation Started</span>
        </div>
        
        <AnimatePresence initial={false}>
          {messages.map((msg, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className={`flex ${msg.senderId === user.id ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[85%] p-4 rounded-2xl text-sm font-medium shadow-sm transition-all ${
                msg.senderId === user.id 
                  ? 'bg-brand-green text-white rounded-tr-none shadow-brand-green/10' 
                  : 'bg-white border border-slate-100 text-slate-700 rounded-tl-none'
              }`}>
                {msg.content}
                <div className={`text-[9px] mt-1.5 opacity-60 font-bold uppercase tracking-wider ${
                  msg.senderId === user.id ? 'text-white' : 'text-slate-400'
                }`}>
                  {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        <div ref={scrollRef} />
      </div>
      
      {/* Input Form */}
      <form onSubmit={sendMessage} className="p-6 bg-white border-t border-slate-50 flex gap-3">
        <button 
          type="button"
          onClick={() => setInput('Here is the Google Meet link for our session: https://meet.google.com/')}
          className="p-4 bg-blue-50 text-blue-600 rounded-2xl hover:bg-blue-600 hover:text-white transition-all shadow-sm"
          title="Share Meet Link"
        >
           <Video size={20} />
        </button>
        <div className="flex-1 relative group">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none transition-all focus:ring-4 focus:ring-brand-green/10 focus:border-brand-green focus:bg-white text-sm font-medium"
          />
        </div>
        <button 
          type="submit" 
          disabled={!input.trim()}
          className="p-4 bg-slate-900 text-white rounded-2xl hover:bg-brand-green hover:shadow-xl hover:shadow-brand-green/20 transition-all active:scale-90 disabled:opacity-50"
        >
          <Send size={20} />
        </button>
      </form>
    </motion.div>
  );
};

export default ChatWindow;
