import React, { useState } from 'react';
import { useAppContext } from '@/context/AppContext';
import { Users, Calendar, DollarSign, Settings, Activity, Trophy, Shield, Megaphone, Briefcase, ChevronRight, LogOut, User } from 'lucide-react';
import { RoleProfile } from './RoleProfile';
import { Avatar, Button } from '../ui/UI';
import { cn } from '@/lib/utils';

export const BusinessAdminPanel: React.FC = () => {
  const { currentUser, logout } = useAppContext();
  const [activeMenu, setActiveMenu] = useState('dashboard');

  const getMenusByRole = () => {
    const baseMenus = [
      { id: 'dashboard', label: 'Dashboard', icon: <Activity size={18} /> },
      { id: 'profile', label: 'Profile', icon: <User size={18} /> },
    ];
    switch (currentUser.appRole) {
      case 'ClubManager':
        return [
          ...baseMenus,
          { id: 'teams', label: 'Team Management', icon: <Users size={18} /> },
          { id: 'players', label: 'Player Management', icon: <Users size={18} /> },
          { id: 'training', label: 'Training Plans', icon: <Calendar size={18} /> },
          { id: 'matches', label: 'Matches', icon: <Trophy size={18} /> },
          { id: 'staff', label: 'Staff', icon: <Briefcase size={18} /> },
          { id: 'sponsors', label: 'Sponsors', icon: <DollarSign size={18} /> },
        ];
      case 'FacilityManager':
        return [
          ...baseMenus,
          { id: 'courts', label: 'Court Management', icon: <Settings size={18} /> },
          { id: 'calendar', label: 'Booking Calendar', icon: <Calendar size={18} /> },
          { id: 'pricing', label: 'Pricing', icon: <DollarSign size={18} /> },
          { id: 'availability', label: 'Availability', icon: <Calendar size={18} /> },
          { id: 'maintenance', label: 'Maintenance', icon: <Settings size={18} /> },
          { id: 'revenue', label: 'Revenue', icon: <DollarSign size={18} /> },
        ];
      case 'EventManager':
        return [
          ...baseMenus,
          { id: 'tournaments', label: 'Tournament Creation', icon: <Trophy size={18} /> },
          { id: 'fixtures', label: 'Fixtures', icon: <Calendar size={18} /> },
          { id: 'referees', label: 'Referee Assignment', icon: <Users size={18} /> },
          { id: 'livescore', label: 'Live Score', icon: <Activity size={18} /> },
          { id: 'leaderboard', label: 'Leaderboard', icon: <Trophy size={18} /> },
          { id: 'ticketing', label: 'Ticketing', icon: <DollarSign size={18} /> },
        ];
      case 'Sponsor':
        return [
          ...baseMenus,
          { id: 'campaigns', label: 'Campaigns', icon: <Megaphone size={18} /> },
          { id: 'analytics', label: 'Analytics', icon: <Activity size={18} /> },
          { id: 'roi', label: 'ROI Tracking', icon: <DollarSign size={18} /> },
          { id: 'teams', label: 'Sponsored Teams', icon: <Users size={18} /> },
        ];
      default:
        return [
          ...baseMenus,
          { id: 'settings', label: 'Settings', icon: <Settings size={18} /> },
        ];
    }
  };

  const menus = getMenusByRole();

  return (
    <div className="flex h-screen bg-bg-primary text-text-primary overflow-hidden">
      {/* Sidebar */}
      <div className="w-64 bg-text-primary/5 border-r border-text-primary/10 flex flex-col">
        <div className="p-6 border-b border-text-primary/10">
          <h1 className="text-xl font-display font-bold tracking-tight text-lime-primary">
            Business Panel
          </h1>
          <p className="text-xs text-text-primary/60 mt-1">{currentUser.appRole}</p>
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
                    ? "bg-lime-primary text-black shadow-lg" 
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
            <Button variant="ghost" size="icon" className="text-text-primary/60">
              <Settings size={20} />
            </Button>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-6xl mx-auto">
            {activeMenu === 'profile' ? (
              <RoleProfile />
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="bg-text-primary/5 border border-text-primary/10 rounded-2xl p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-bold text-text-primary/60">Metric {i}</h3>
                        <Activity size={16} className="text-lime-primary" />
                      </div>
                      <p className="text-3xl font-display font-black">1,234</p>
                      <p className="text-xs text-lime-primary mt-2">+12% from last month</p>
                    </div>
                  ))}
                </div>

                <div className="bg-text-primary/5 border border-text-primary/10 rounded-2xl p-8 min-h-[400px] flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="w-16 h-16 bg-lime-primary/10 rounded-full flex items-center justify-center mx-auto text-lime-primary">
                      {menus.find(m => m.id === activeMenu)?.icon}
                    </div>
                    <h3 className="text-xl font-bold">{menus.find(m => m.id === activeMenu)?.label} Content</h3>
                    <p className="text-text-primary/60 max-w-md mx-auto">
                      This is a placeholder for the {menus.find(m => m.id === activeMenu)?.label} module. 
                      In a real application, this area would contain data tables, forms, charts, and specific management tools for the {currentUser.appRole} role.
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
