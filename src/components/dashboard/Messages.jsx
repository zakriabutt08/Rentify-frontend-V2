import { useState } from 'react';
import { Search, Send, File, Image, MoreVertical, Phone, Video, MessageSquare } from 'lucide-react';
import DashboardCard from '../ui/DashboardCard';

export default function Messages({ role }) {
  const [activeChat, setActiveChat] = useState(1);
  const [message, setMessage] = useState('');

  const conversations = [
    { id: 1, name: 'Support Team', role: 'System Admin', avatar: 'https://ui-avatars.com/api/?name=Support&background=0D8ABC&color=fff', lastMessage: 'Your issue has been resolved.', time: '10:42 AM', unread: 0 },
    { id: 2, name: 'Alice Smith', role: role === 'admin' ? 'User' : 'Property Agent', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', lastMessage: 'When can I view the property?', time: 'Yesterday', unread: 2 },
    { id: 3, name: 'Robert Johnson', role: role === 'admin' ? 'User' : 'Admin', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop', lastMessage: 'I have attached the signed agreement.', time: 'Monday', unread: 0 },
  ];

  const chatMessages = [
    { id: 1, text: 'Hi, I am interested in the Downtown Apartment.', sender: 'them', time: '10:30 AM' },
    { id: 2, text: 'Hello! Thanks for your interest. Are you available for a viewing tomorrow?', sender: 'me', time: '10:35 AM' },
    { id: 3, text: 'Yes, around 2 PM would be great.', sender: 'them', time: '10:40 AM' },
    { id: 4, text: 'Perfect. I will send you the calendar invite shortly.', sender: 'me', time: '10:42 AM' },
  ];

  const activeUser = conversations.find(c => c.id === activeChat);

  const handleSend = (e) => {
    e.preventDefault();
    if (message.trim()) {
      console.log('Sending:', message);
      setMessage('');
    }
  };

  return (
    <div className="h-[calc(100vh-120px)] flex flex-col md:flex-row gap-6">
      
      {/* Sidebar - Conversations */}
      <DashboardCard className="w-full md:w-80 lg:w-96 flex flex-col !p-0 shadow-sm flex-shrink-0">
        <div className="p-4 border-b border-slate-100 bg-slate-50/50">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Messages</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search conversations..."
              className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {conversations.map(conv => (
            <button
              key={conv.id}
              onClick={() => setActiveChat(conv.id)}
              className={`w-full flex items-start gap-3 p-4 border-b border-slate-50 transition-colors ${
                activeChat === conv.id ? 'bg-primary-50/50 relative' : 'hover:bg-slate-50'
              }`}
            >
              {activeChat === conv.id && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary-600"></div>
              )}
              
              <div className="relative">
                <img src={conv.avatar} alt={conv.name} className="w-12 h-12 rounded-full object-cover" />
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></div>
              </div>
              
              <div className="flex-1 min-w-0 text-left">
                <div className="flex justify-between items-baseline mb-1">
                  <h4 className="font-bold text-slate-900 text-sm truncate">{conv.name}</h4>
                  <span className="text-xs text-slate-500 flex-shrink-0">{conv.time}</span>
                </div>
                <div className="flex justify-between items-center">
                  <p className={`text-sm truncate pr-2 ${conv.unread > 0 ? 'font-semibold text-slate-800' : 'text-slate-500'}`}>
                    {conv.lastMessage}
                  </p>
                  {conv.unread > 0 && (
                    <span className="w-5 h-5 bg-primary-600 text-white text-xs font-bold rounded-full flex items-center justify-center flex-shrink-0">
                      {conv.unread}
                    </span>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      </DashboardCard>

      {/* Main Chat Area */}
      <DashboardCard className="flex-1 flex flex-col !p-0 shadow-sm relative">
        {activeChat ? (
          <>
            {/* Chat Header */}
            <div className="h-16 border-b border-slate-100 flex items-center justify-between px-6 bg-slate-50/50">
              <div className="flex items-center gap-3">
                <img src={activeUser?.avatar} alt={activeUser?.name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">{activeUser?.name}</h3>
                  <p className="text-xs text-slate-500 font-medium">{activeUser?.role}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors hidden sm:block">
                  <Phone className="w-5 h-5" />
                </button>
                <button className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors hidden sm:block">
                  <Video className="w-5 h-5" />
                </button>
                <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg transition-colors">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/30">
              <div className="text-center text-xs font-semibold text-slate-400 my-4 uppercase tracking-wider">
                Today
              </div>
              
              {chatMessages.map(msg => (
                <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[75%] sm:max-w-[60%] flex flex-col ${msg.sender === 'me' ? 'items-end' : 'items-start'}`}>
                    <div className={`px-4 py-2.5 rounded-2xl ${
                      msg.sender === 'me' 
                        ? 'bg-primary-600 text-white rounded-tr-sm' 
                        : 'bg-white border border-slate-200 text-slate-800 rounded-tl-sm shadow-sm'
                    }`}>
                      <p className="text-sm">{msg.text}</p>
                    </div>
                    <span className="text-xs text-slate-400 mt-1.5 font-medium px-1 flex items-center gap-1">
                      {msg.time}
                      {msg.sender === 'me' && <span className="text-primary-500">✓✓</span>}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Chat Input */}
            <div className="p-4 border-t border-slate-100 bg-white">
              <form onSubmit={handleSend} className="flex items-center gap-2">
                <button type="button" className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors flex-shrink-0">
                  <File className="w-5 h-5" />
                </button>
                <button type="button" className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors flex-shrink-0">
                  <Image className="w-5 h-5" />
                </button>
                
                <input
                  type="text"
                  placeholder="Type a message..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all"
                />
                
                <button 
                  type="submit"
                  disabled={!message.trim()}
                  className="p-2.5 bg-primary-600 text-white rounded-xl shadow-sm hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
                >
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-400">
            <MessageSquare className="w-12 h-12 mb-4 opacity-30" />
            <p className="text-lg font-medium text-slate-500">Select a conversation</p>
          </div>
        )}
      </DashboardCard>

    </div>
  );
}
