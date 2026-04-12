import React, { useState } from 'react';
import { useAppContext } from '@/context/AppContext';
import { Users, Shield, Activity, Settings, Database, Server, Globe, LogOut, User } from 'lucide-react';
import { RoleProfile } from '../RoleProfile';
import { Avatar, Button } from '../../ui/UI';
import { cn } from '@/lib/utils';

export const SuperAdminPanel: React.FC = () => {
  const { currentUser, logout } = useAppContext();
  const [activeMenu, setActiveMenu] = useState('dashboard');

  const menus = [
    { id: 'dashboard', label: 'System Overview', icon: <Activity size={18} /> },
    { id: 'profile', label: 'Profile', icon: <User size={18} /> },
    { id: 'users', label: 'Global Users', icon: <Users size={18} /> },
    { id: 'roles', label: 'Role Management', icon: <Shield size={18} /> },
    { id: 'businesses', label: 'Business Accounts', icon: <Globe size={18} /> },
    { id: 'infrastructure', label: 'Infrastructure', icon: <Server size={18} /> },
    { id: 'database', label: 'Database', icon: <Database size={18} /> },
    { id: 'settings', label: 'System Settings', icon: <Settings size={18} /> },
  ];

  return (
    <div className="flex h-screen bg-bg-primary text-text-primary overflow-hidden">
      {/* Sidebar */}
      <div className="w-64 bg-black border-r border-white/10 flex flex-col">
        <div className="p-6 border-b border-white/10">
          <h1 className="text-xl font-display font-bold tracking-tight text-red-500">
            Super Admin
          </h1>
          <p className="text-xs text-white/60 mt-1">System Control</p>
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
                    ? "bg-red-500 text-white shadow-lg shadow-red-500/20" 
                    : "text-white/60 hover:bg-white/10 hover:text-white"
                )}
              >
                {menu.icon}
                {menu.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 mb-4">
            <Avatar src={currentUser.avatar} size="sm" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-white truncate">{currentUser.name}</p>
              <p className="text-xs text-white/40 truncate">@{currentUser.username}</p>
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
      <div className="flex-1 flex flex-col overflow-hidden bg-[#0a0a0a]">
        {/* Topbar */}
        <header className="h-16 bg-black/50 backdrop-blur-md border-b border-white/10 flex items-center justify-between px-8">
          <h2 className="text-lg font-bold text-white capitalize">
            {menus.find(m => m.id === activeMenu)?.label || 'Dashboard'}
          </h2>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 text-green-500 rounded-full text-xs font-bold">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              System Online
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-6xl mx-auto">
            {activeMenu === 'profile' ? (
              <RoleProfile />
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                  {[
                    { label: 'Total Users', value: '1.2M', color: 'text-blue-500' },
                    { label: 'Active Businesses', value: '4,521', color: 'text-purple-500' },
                    { label: 'System Load', value: '24%', color: 'text-green-500' },
                    { label: 'Revenue (MRR)', value: '$2.4M', color: 'text-lime-primary' },
                  ].map((stat, i) => (
                    <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-6">
                      <h3 className="text-sm font-bold text-white/60 mb-2">{stat.label}</h3>
                      <p className={cn("text-3xl font-display font-black", stat.color)}>{stat.value}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-8 min-h-[400px] flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto text-red-500">
                      {menus.find(m => m.id === activeMenu)?.icon}
                    </div>
                    <h3 className="text-xl font-bold text-white">{menus.find(m => m.id === activeMenu)?.label} Control</h3>
                    <p className="text-white/40 max-w-md mx-auto">
                      Super Admin module for {menus.find(m => m.id === activeMenu)?.label}. 
                      This area provides full system access and configuration capabilities.
                    </p>
                  </div>
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};
