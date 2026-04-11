import React, { useState } from 'react';
import { useAppContext } from '@/context/AppContext';
import { Avatar, Button, Input, Textarea } from '../ui/UI';
import { Camera, Save } from 'lucide-react';

export const RoleProfile: React.FC = () => {
  const { currentUser, updateCurrentUser, showToast, t } = useAppContext();
  const [editData, setEditData] = useState({
    name: currentUser.name,
    username: currentUser.username,
    bio: currentUser.bio || '',
    avatar: currentUser.avatar,
    cover: currentUser.cover || 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80',
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'avatar' | 'cover') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setEditData(prev => ({ ...prev, [type]: result }));
        showToast(`${type === 'avatar' ? 'Profil' : 'Kapak'} fotoğrafı güncellendi!`);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    updateCurrentUser(editData);
    showToast('Profil güncellendi!');
  };

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-8 space-y-6">
      <div className="relative h-48 rounded-xl overflow-hidden mb-20">
        <img src={editData.cover} className="w-full h-full object-cover" alt="cover" />
        <label className="absolute bottom-4 right-4 bg-black/50 p-2 rounded-full cursor-pointer hover:bg-black/70">
          <Camera size={20} className="text-white" />
          <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileChange(e, 'cover')} />
        </label>
        <div className="absolute -bottom-16 left-8">
          <div className="relative">
            <Avatar src={editData.avatar} size="xl" className="border-4 border-[#0a0a0a]" />
            <label className="absolute bottom-0 right-0 bg-lime-primary p-2 rounded-full cursor-pointer hover:bg-lime-dark">
              <Camera size={16} className="text-black" />
              <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileChange(e, 'avatar')} />
            </label>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="text-[10px] font-black text-text-primary/40 uppercase tracking-widest mb-1.5 block">İsim</label>
          <Input value={editData.name} onChange={(e) => setEditData({...editData, name: e.target.value})} />
        </div>
        <div>
          <label className="text-[10px] font-black text-text-primary/40 uppercase tracking-widest mb-1.5 block">Kullanıcı Adı</label>
          <Input value={editData.username} onChange={(e) => setEditData({...editData, username: e.target.value})} />
        </div>
        <div className="md:col-span-2">
          <label className="text-[10px] font-black text-text-primary/40 uppercase tracking-widest mb-1.5 block">Biyografi</label>
          <Textarea value={editData.bio} onChange={(e) => setEditData({...editData, bio: e.target.value})} />
        </div>
      </div>

      <Button onClick={handleSave} className="flex items-center gap-2">
        <Save size={16} /> Kaydet
      </Button>
    </div>
  );
};
