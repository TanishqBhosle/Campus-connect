import { useState, useEffect, useRef } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import api from '../../../api/axios';
import { Send, User, Loader2, MessageSquare, Search, Sparkles, ShieldCheck, MoreVertical, Phone, Video } from 'lucide-react';
import useAuthStore from '../../../store/useAuthStore';
import { io } from 'socket.io-client';
import { motion, AnimatePresence } from 'framer-motion';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

const Chat = () => {
  const { user } = useAuthStore();
  const queryClient = useQueryClient();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [activeChat, setActiveChat] = useState(null);
  const [socket, setSocket] = useState(null);
  const scrollRef = useRef();

  // Fetch conversations (unique partners)
  const { data: conversations, isLoading } = useQuery({
    queryKey: ['conversations'],
    queryFn: async () => {
      const response = await api.get('/messages/conversations');
      return response.data;
    }
  });

  useEffect(() => {
    const newSocket = io(SOCKET_URL);
    setSocket(newSocket);
    
    if (user) {
      newSocket.emit('join', user.id);
    }

    newSocket.on('receive_message', (message) => {
      // 1. If message is from/to active contact, update chat history
      if (activeChat && (message.senderId === activeChat.id || message.receiverId === activeChat.id)) {
        setMessages(prev => {
          if (prev.some(m => m.id === message.id)) return prev;
          return [...prev, message];
        });
      }
      
      // 2. Invalidate conversations list to update sidebar (last message/timestamp)
      queryClient.invalidateQueries(['conversations']);
    });

    return () => newSocket.close();
  }, [user, activeChat, queryClient]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const fetchMessages = async (contactId) => {
    try {
      const response = await api.get(`/messages/${contactId}`);
      setMessages(response.data);
    } catch (err) {
      console.error('Failed to fetch messages', err);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !activeChat) return;

    try {
      const response = await api.post('/messages', {
        receiverId: activeChat.id,
        content: newMessage
      });

      const msg = response.data;
      setMessages(prev => [...prev, msg]);
      socket.emit('send_message', msg);
      setNewMessage('');
      
      // Update sidebar immediately
      queryClient.invalidateQueries(['conversations']);
    } catch (err) {
      console.error('Failed to send message', err);
    }
  };

  if (isLoading) return (
    <div className="flex-1 flex flex-col items-center justify-center bg-slate-50">
      <Loader2 className="w-12 h-12 text-brand-green animate-spin mb-4" />
      <p className="text-slate-400 font-bold animate-pulse">Syncing your conversations...</p>
    </div>
  );

  return (
    <div className="flex-1 flex bg-white overflow-hidden">
      {/* Sidebar - Contacts */}
      <div className="w-[400px] border-r border-slate-100 flex flex-col bg-white">
        <div className="p-8 pb-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-display font-extrabold text-slate-900 tracking-tight">Messages</h2>
            <button className="p-2.5 bg-slate-50 text-slate-400 rounded-xl hover:text-brand-green transition-all">
              <Sparkles size={20} />
            </button>
          </div>
          <div className="relative group mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-green transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search conversations..."
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-transparent rounded-2xl outline-none focus:bg-white focus:border-brand-green/20 transition-all text-sm font-medium"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-4 space-y-2 pb-8">
          {conversations?.map((conv) => (
            <motion.button
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              key={conv.id}
              onClick={() => {
                setActiveChat(conv.partner);
                fetchMessages(conv.id);
              }}
              className={`w-full p-4 flex items-center gap-4 rounded-3xl transition-all relative group ${
                activeChat?.id === conv.id 
                  ? 'bg-brand-green text-white shadow-xl shadow-brand-green/20' 
                  : 'hover:bg-slate-50 text-slate-600'
              }`}
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-display font-black text-xl border ${
                activeChat?.id === conv.id ? 'bg-white/20 border-white/10' : 'bg-slate-100 border-transparent'
              }`}>
                {conv.partner.name.charAt(0)}
              </div>
              <div className="flex-1 text-left overflow-hidden">
                <div className="flex justify-between items-baseline mb-1">
                  <div className="flex items-center gap-2">
                    <p className={`font-extrabold truncate ${activeChat?.id === conv.id ? 'text-white' : 'text-slate-900'}`}>
                      {conv.partner.name}
                    </p>
                    {conv.isNew && (
                      <span className="px-1.5 py-0.5 bg-blue-500 text-white text-[8px] font-black rounded-md animate-pulse">NEW</span>
                    )}
                  </div>
                  <span className={`text-[10px] font-bold uppercase tracking-wider ${activeChat?.id === conv.id ? 'text-white/70' : 'text-slate-400'}`}>
                    {new Date(conv.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <p className={`text-xs truncate font-medium ${activeChat?.id === conv.id ? 'text-white/80' : 'text-slate-500'}`}>
                  {conv.lastMessage}
                </p>
              </div>
              {activeChat?.id === conv.id && (
                 <motion.div layoutId="active-indicator" className="absolute left-1 w-1 h-8 bg-white rounded-full" />
              )}
            </motion.button>
          ))}
          {conversations?.length === 0 && (
            <div className="py-20 text-center">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <MessageSquare size={32} className="text-slate-200" />
              </div>
              <p className="text-slate-400 font-bold">No active chats</p>
              <p className="text-slate-300 text-xs mt-1 font-medium">Book a session to start chatting!</p>
            </div>
          )}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-[#fcfdfe]">
        {activeChat ? (
          <>
            {/* Premium Header */}
            <header className="p-6 bg-white border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-12 h-12 rounded-2xl bg-brand-green/10 flex items-center justify-center font-display font-black text-brand-green text-lg border border-brand-green/5">
                    {activeChat.name.charAt(0)}
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-400 border-4 border-white rounded-full" />
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-slate-900 flex items-center gap-2">
                    {activeChat.name}
                    <ShieldCheck size={16} className="text-blue-500" />
                  </h3>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                    <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Active Now</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                 <button className="p-3 text-slate-400 hover:bg-slate-50 hover:text-slate-900 rounded-2xl transition-all"><Phone size={20} /></button>
                 <button 
                  onClick={() => setNewMessage('Here is the Google Meet link for our session: https://meet.google.com/')}
                  className="p-3 text-blue-500 hover:bg-blue-50 rounded-2xl transition-all"
                  title="Share Meet Link"
                 >
                    <Video size={20} />
                 </button>
                 <div className="w-px h-8 bg-slate-100 mx-2" />
                 <button className="p-3 text-slate-400 hover:bg-slate-50 hover:text-slate-900 rounded-2xl transition-all"><MoreVertical size={20} /></button>
              </div>
            </header>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-10 space-y-8 bg-dot-pattern">
              <AnimatePresence initial={false}>
                {messages.map((msg, i) => {
                  const isMine = msg.senderId === user.id;
                  return (
                    <motion.div 
                      key={i} 
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`max-w-[65%] group`}>
                        <div className={`p-5 rounded-[2rem] text-sm font-medium shadow-sm transition-all ${
                          isMine 
                            ? 'bg-brand-green text-white rounded-tr-none shadow-brand-green/10' 
                            : 'bg-white border border-slate-100 text-slate-700 rounded-tl-none'
                        }`}>
                          {msg.content}
                        </div>
                        <p className={`text-[9px] mt-2 font-black uppercase tracking-widest opacity-0 group-hover:opacity-40 transition-opacity ${isMine ? 'text-right' : 'text-left'}`}>
                          {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
              <div ref={scrollRef} />
            </div>

            {/* Premium Input */}
            <footer className="p-8 bg-white border-t border-slate-100">
              <form onSubmit={handleSendMessage} className="flex gap-4 max-w-5xl mx-auto">
                <div className="flex-1 relative">
                  <input 
                    type="text" 
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type your message here..."
                    className="w-full pl-8 pr-4 py-5 bg-slate-50 border border-transparent rounded-[2rem] outline-none focus:bg-white focus:border-brand-green focus:ring-4 focus:ring-brand-green/5 transition-all text-sm font-medium shadow-inner"
                  />
                </div>
                <button 
                  type="submit" 
                  disabled={!newMessage.trim()}
                  className="px-8 bg-slate-900 text-white rounded-[2rem] font-bold hover:bg-brand-green hover:shadow-2xl hover:shadow-brand-green/20 transition-all flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50"
                >
                  Send <Send size={18} />
                </button>
              </form>
            </footer>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-20 text-center">
            <div className="w-32 h-32 bg-slate-50 rounded-[3rem] flex items-center justify-center mb-10 relative">
               <div className="absolute inset-0 bg-brand-green/10 rounded-[3rem] animate-ping opacity-20" />
               <MessageSquare size={64} className="text-slate-200 relative z-10" />
            </div>
            <h3 className="text-3xl font-display font-extrabold text-slate-900 mb-4 tracking-tight">Ready to <span className="gradient-text">Collaborate?</span></h3>
            <p className="text-slate-500 text-lg max-w-md font-medium leading-relaxed">
              Select a conversation from the sidebar to start sharing insights and coordinating your academic journey.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Chat;
