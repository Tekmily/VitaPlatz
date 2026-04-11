import React, { useState } from 'react';
import { useAppContext } from '@/context/AppContext';
import { Camera, Video, FileText, Image as ImageIcon, Mic, Activity, Settings, LogOut, Upload } from 'lucide-react';
import { Avatar, Button } from '../ui/UI';
import { cn } from '@/lib/utils';

export const MediaPanel: React.FC = () => {
  const { currentUser, logout } = useAppContext();
  const [activeMenu, setActiveMenu] = useState('dashboard');

  const menus = [
    { id: 'dashboard', label: 'Dashboard', icon: <Activity size={18} /> },
    { id: 'articles', label: 'Articles & News', icon: <FileText size={18} /> },
    { id: 'photos', label: 'Photo Gallery', icon: <ImageIcon size={18} /> },
    { id: 'videos', label: 'Video Content', icon: <Video size={18} /> },
    { id: 'podcasts', label: 'Podcasts', icon: <Mic size={18} /> },
    { id: 'equipment', label: 'Equipment Booking', icon: <Camera size={18} /> },
    { id: 'settings', label: 'Settings', icon: <Settings size={18} /> },
  ];

  return (
    <div className="flex h-screen bg-bg-primary text-text-primary overflow-hidden">
      {/* Sidebar */}
      <div className="w-64 bg-text-primary/5 border-r border-text-primary/10 flex flex-col">
        <div className="p-6 border-b border-text-primary/10">
          <h1 className="text-xl font-display font-bold tracking-tight text-blue-500">
            Media Portal
          </h1>
          <p className="text-xs text-text-primary/60 mt-1">{currentUser.appRole || 'Journalist'}</p>
        </div>
        
        <div className="flex-1 overflow-y-auto py-4">
          <nav className="space-y-1 px-3">
            {menus.map(menu => (
              <button
                key={menu.id}
                onClick={() => setActiveMenu(menu.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all",
                  activeMenu === menu.id 
                    ? "bg-blue-500 text-white shadow-lg shadow-blue-500/20" 
                    : "text-text-primary/60 hover:bg-text-primary/10 hover:text-text-primary"
                )}
              >
                {menu.icon}
                {menu.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-4 border-t border-text-primary/10">
          <div className="flex items-center gap-3 mb-4">
            <Avatar src={currentUser.avatar} size="sm" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold truncate">{currentUser.name}</p>
              <p className="text-xs text-text-primary/40 truncate">@{currentUser.username}</p>
            </div>
          </div>
          <Button 
            variant="ghost" 
            className="w-full flex items-center justify-center gap-2 text-red-500 hover:bg-red-500/10"
            onClick={() => logout()}
          >
            <LogOut size={16} />
            Logout
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="h-16 bg-bg-primary/50 backdrop-blur-md border-b border-text-primary/10 flex items-center justify-between px-8">
          <h2 className="text-lg font-bold capitalize">
            {menus.find(m => m.id === activeMenu)?.label || 'Dashboard'}
          </h2>
          <div className="flex items-center gap-4">
            <Button variant="primary" className="bg-blue-500 text-white flex items-center gap-2">
              <Upload size={16} />
              Upload Content
            </Button>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-6xl mx-auto">
            {/* Placeholder Content based on active menu */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {[
                { label: 'Published Articles', value: '42' },
                { label: 'Total Views', value: '128K' },
                { label: 'Engagement Rate', value: '8.4%' },
              ].map((stat, i) => (
                <div key={i} className="bg-text-primary/5 border border-text-primary/10 rounded-2xl p-6">
                  <h3 className="text-sm font-bold text-text-primary/60 mb-2">{stat.label}</h3>
                  <p className="text-3xl font-display font-black text-blue-500">{stat.value}</p>
                </div>
              ))}
            </div>

            <div className="bg-text-primary/5 border border-text-primary/10 rounded-2xl p-8 min-h-[400px] flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto text-blue-500">
                  {menus.find(m => m.id === activeMenu)?.icon}
                </div>
                <h3 className="text-xl font-bold">{menus.find(m => m.id === activeMenu)?.label} Workspace</h3>
                <p className="text-text-primary/60 max-w-md mx-auto">
                  Media portal workspace for {menus.find(m => m.id === activeMenu)?.label}. 
                  Upload, edit, and manage your media content here.
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
