import React from 'react';
import { useAppContext } from '@/context/AppContext';
import { Button } from '../ui/UI';
import { formatNumber } from '@/lib/utils';

interface ProfileMatesProps {
  user: any;
}

export const ProfileMates: React.FC<ProfileMatesProps> = ({ user }) => {
  const { createMateGroup } = useAppContext();

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold">Gruplarım</h3>
        <Button variant="primary" size="sm" onClick={() => {
          const name = prompt('Grup Adı:');
          if (name) createMateGroup(name, 'Football');
        }}>Grup Oluştur</Button>
      </div>
      <div className="grid grid-cols-1 gap-4">
        {user.mateGroups?.map((group: any) => (
          <div key={group.id} className="p-4 bg-text-primary/5 rounded-xl">
            <div className="font-bold">{group.name}</div>
            <div className="text-xs text-text-primary/60">{group.branch}</div>
            <div className="text-xs mt-2">{formatNumber(group.userIds.length)} arkadaş</div>
          </div>
        ))}
        {(!user.mateGroups || user.mateGroups.length === 0) && (
          <div className="text-center py-12 text-text-primary/20 italic">Henüz bir grubunuz bulunmuyor.</div>
        )}
      </div>
    </div>
  );
};
