import React, { useState, useMemo, useEffect } from 'react';
import axios from 'axios';
import { motion, useReducedMotion } from 'motion/react';
import { Search, UserPlus, Users, MapPin, Handshake } from 'lucide-react';
import { useAuth, useData, useSettings, useSocial, useUI } from '@/context/AppContext';
import { Button, Avatar, Input } from '../ui/UI';
import { SPORTS_DATA } from '@/constants';
import { SPORT_ROLES } from '@/constants/roles';
import { cn } from '@/lib/utils';

const MOCK_TEAMMATES = [
  {
    id: 'mock1',
    name: 'Can Yılmaz',
    username: 'canyilmaz99',
    avatar: 'https://i.pravatar.cc/150?u=mock1',
    location: 'İstanbul, Kadıköy',
    branch: 'Football',
    level: 'İleri',
    lookingForMates: [{ branch: 'Football', isEnabled: true }]
  },
  {
    id: 'mock2',
    name: 'Ayşe Demir',
    username: 'aysedemir_sb',
    avatar: 'https://i.pravatar.cc/150?u=mock2',
    location: 'Ankara, Çankaya',
    branch: 'Basketball',
    level: 'Orta',
    lookingForMates: [{ branch: 'Basketball', isEnabled: true }]
  },
  {
    id: 'mock3',
    name: 'Mert Kaya',
    username: 'mkaya_tennis',
    avatar: 'https://i.pravatar.cc/150?u=mock3',
    location: 'İzmir, Karşıyaka',
    branch: 'Tennis',
    level: 'Profesyonel',
    brandRole: 'Antrenör',
    lookingForMates: [{ branch: 'Tennis', isEnabled: true }]
  },
  {
    id: 'mock4',
    name: 'Elif Şahin',
    username: 'elifsahin1',
    avatar: 'https://i.pravatar.cc/150?u=mock4',
    location: 'Antalya, Muratpaşa',
    branch: 'Volleyball',
    level: 'Başlangıç',
    lookingForMates: [{ branch: 'Volleyball', isEnabled: true }]
  }
];

export const TeammatesPage: React.FC = () => {
  const { currentUser } = useAuth();
  const { users } = useData();
  const { accentColor, t } = useSettings();
  const { showToast } = useSocial();
  const { setActiveProfileUserId } = useUI();
  
  const [selectedSport, setSelectedSport] = useState<string>('All');
  const [selectedRole, setSelectedRole] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');
  const [teammates, setTeammates] = useState<any[]>([]);
  const [useDistanceSort, setUseDistanceSort] = useState(false);

  useEffect(() => {
      const fetchTeammates = async () => {
          try {
             let url = `/api/v1/teammates?branch=${selectedSport}`;
             if (selectedRole) {
                 url += `&role=${selectedRole}`;
             }
             if (useDistanceSort && currentUser?.latitude && currentUser?.longitude) {
                 url += `&lat=${currentUser.latitude}&lon=${currentUser.longitude}`;
             }
             const response = await axios.get(url);
             setTeammates(response.data);
          } catch(e) {
             console.error(e);
          }
      };
      fetchTeammates();
  }, [selectedSport, selectedRole, useDistanceSort, currentUser]);

  const sendRequest = async (receiverId: string, type: 'INVITE' | 'GROUP_ADD') => {
      if(!currentUser) return;
      try {
          await axios.post(`/api/v1/teammates/${receiverId}/request?senderId=${currentUser.id}&type=${type}`);
          showToast(`${type === 'INVITE' ? 'Davet' : 'Gruba ekleme isteği'} gönderildi!`);
      } catch(e) {
          showToast('İstek gönderilirken hata oluştu.');
      }
  };

  const filteredTeammates = useMemo(() => {
    const listToFilter = teammates.length > 0 ? teammates : MOCK_TEAMMATES;
    return Array.isArray(listToFilter) ? listToFilter.filter(u => {
        // Filter by sport (branch or preferredSport)
        if (selectedSport !== 'All' && u.branch !== selectedSport && u.preferredSport !== selectedSport && !u.lookingForMates?.some((l: any) => l.branch === selectedSport)) return false;
        
        // Filter by role
        if (selectedRole && u.sportRole !== selectedRole) return false;

        if (searchQuery.trim() === '') return true;
        const q = searchQuery.toLowerCase();
        return u.name?.toLowerCase().includes(q) || u.username?.toLowerCase().includes(q);
    }) : [];
  }, [teammates, searchQuery, selectedSport, selectedRole]);

  return (
    <div className="w-full py-4 px-4 md:px-8 space-y-6 relative">
      <div className="flex items-center gap-4 mb-6">
        <div className="h-px bg-text-primary/10 flex-1" />
        <span className="text-xs font-bold text-text-primary/40 uppercase tracking-widest flex items-center gap-2">
          <Handshake size={16} />
          {t('find_teammate') || 'Takım Arkadaşı Bul'}
        </span>
        <div className="h-px bg-text-primary/10 flex-1" />
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
        <div className="w-full md:max-w-md flex gap-2">
           <div className="relative flex-1">
             <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-primary/40" />
             <Input 
               value={searchQuery}
               onChange={(e) => setSearchQuery(e.target.value)}
               placeholder="İsim veya kullanıcı adına göre ara..."
               className="w-full pl-10"
             />
           </div>
           <Button 
            variant={useDistanceSort ? 'primary' : 'secondary'}
            onClick={() => setUseDistanceSort(!useDistanceSort)}
            className="shrink-0"
           >
             <MapPin size={18} />
           </Button>
        </div>
        
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 w-full" data-swipe-ignore="true">
          <Button 
            variant={selectedSport === 'All' ? 'primary' : 'secondary'}
            size="xs"
            onClick={() => { setSelectedSport('All'); setSelectedRole(''); }}
            className="shrink-0 px-4"
          >
            Tümü
          </Button>
          {SPORTS_DATA.map(sport => (
            <Button 
              key={sport.id}
              variant={selectedSport === sport.id ? 'primary' : 'secondary'}
              size="xs"
              onClick={() => { setSelectedSport(sport.id); setSelectedRole(''); }}
              className="shrink-0 px-4"
            >
              {sport.name}
            </Button>
          ))}
        </div>

        {selectedSport !== 'All' && SPORT_ROLES[selectedSport as keyof typeof SPORT_ROLES] && (
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 w-full">
            <Button 
              variant={selectedRole === '' ? 'primary' : 'secondary'}
              size="xs"
              onClick={() => setSelectedRole('')}
              className="shrink-0 px-4 text-[10px]"
            >
              Tüm Roller
            </Button>
            {SPORT_ROLES[selectedSport as keyof typeof SPORT_ROLES].map(role => (
              <Button 
                key={role.name}
                variant={selectedRole === role.name ? 'primary' : 'secondary'}
                size="xs"
                onClick={() => setSelectedRole(role.name)}
                className="shrink-0 px-4 text-[10px]"
              >
                {role.emoji} {role.name}
              </Button>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredTeammates.map((user, index) => {
          const isActivelyLooking = user.lookingForMates?.some(lfm => lfm.isEnabled && (selectedSport === 'All' || lfm.branch === selectedSport));
          const currentSport = user.preferredSport || user.branch || selectedSport || 'Sporcu';
          const sportEmoji = SPORTS_DATA.find(s => s.id === (user.preferredSport || user.branch))?.emoji || '🏅';
          
          return (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setActiveProfileUserId(user.id)}
              className={cn(
                "central-card p-6 flex flex-col items-center text-center cursor-pointer group relative overflow-hidden",
                isActivelyLooking ? "border" : ""
              )}
              style={isActivelyLooking ? { borderColor: accentColor } : {}}
            >
              {isActivelyLooking && (
                <div 
                  className="absolute top-0 right-0 text-[10px] font-black uppercase tracking-widest px-3 py-1 cut-tr z-10 text-black shadow-lg"
                  style={{ backgroundColor: accentColor }}
                >
                  Aktif Arayışta
                </div>
              )}
              
              <div className="relative mb-4">
                <Avatar 
                  src={user.avatar} 
                  size="lg" 
                  className="transform group-hover:scale-105 transition-all duration-300 shadow-xl" 
                />
                {user.sportRole && (
                  <div 
                    className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-bg-sidebar border-2 flex items-center justify-center text-sm shadow-lg transform group-hover:rotate-12 transition-transform"
                    style={{ borderColor: accentColor }}
                    title={user.sportRole}
                  >
                    {SPORT_ROLES[user.branch as keyof typeof SPORT_ROLES]?.find(r => r.name === user.sportRole)?.emoji || '🏅'}
                  </div>
                )}
              </div>
              
              <h3 className="font-black text-lg tracking-tight uppercase italic">{user.name}</h3>
              <div className="text-[10px] font-black text-text-primary/40 mb-2 uppercase tracking-[0.2em]">@{user.username}</div>
              
              {user.location && (
                <div className="flex items-center gap-1 text-[9px] font-black text-text-primary/30 uppercase tracking-widest mb-3">
                  <MapPin size={10} style={{ color: accentColor }} /> {user.location}
                </div>
              )}
              
              <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
                <span 
                  className="text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded-lg border shadow-sm transition-colors"
                  style={{ backgroundColor: `${accentColor}11`, color: accentColor, borderColor: `${accentColor}33` }}
                >
                  {sportEmoji} {currentSport}
                </span>
                {user.sportRole && (
                  <span className="text-[9px] font-black uppercase tracking-widest bg-text-primary/5 text-text-primary/60 px-2 py-1 rounded-lg border border-text-primary/10">
                    {user.sportRole}
                  </span>
                )}
                <span className="text-[9px] font-black uppercase tracking-widest bg-text-primary/5 text-text-primary/40 px-2 py-1 rounded-lg">
                  {user.level || 'Orta'}
                </span>
              </div>
              
              <div className="flex w-full gap-2 mt-auto pt-4 border-t border-text-primary/10">
                <Button 
                  variant="primary" 
                  className="flex-1 gap-2 text-xs" 
                  onClick={(e) => { 
                    e.stopPropagation(); 
                    sendRequest(user.id, 'INVITE');
                  }}
                >
                  <UserPlus size={14} /> Davet Et
                </Button>
                <Button 
                  variant="secondary" 
                  className="flex-1 gap-2 text-xs" 
                  onClick={(e) => { 
                    e.stopPropagation(); 
                    sendRequest(user.id, 'GROUP_ADD');
                  }}
                >
                  <Users size={14} /> Gruba Ekle
                </Button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {filteredTeammates.length === 0 && (
        <div className="py-20 text-center flex flex-col items-center">
          <Handshake size={64} className="text-text-primary/20 mb-4" />
          <h3 className="text-xl font-black uppercase tracking-widest text-text-primary mb-2">Kullanıcı Bulunamadı</h3>
          <p className="text-text-primary/60 max-w-md mx-auto">
            Seçtiğiniz branşta veya arama kriterinde takım arkadaşı arayan kimse bulunamadı. Lütfen farklı bir filtre deneyin.
          </p>
        </div>
      )}
    </div>
  );
};
