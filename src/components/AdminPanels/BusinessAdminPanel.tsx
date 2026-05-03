import React from 'react';
import { useAppContext } from '@/context/AppContext';
import { ClubManagerPanel } from './ClubManager/ClubManagerPanel';
import { FacilityManagerPanel } from './FacilityManager/FacilityManagerPanel';
import { EventManagerPanel } from './EventManager/EventManagerPanel';
import { SponsorPanel } from './Sponsor/SponsorPanel';

export const BusinessAdminPanel: React.FC = () => {
  const { currentUser } = useAppContext();

  switch (currentUser?.appRole) {
    case 'ClubManager':
      return <ClubManagerPanel />;
    case 'FacilityManager':
      return <FacilityManagerPanel />;
    case 'EventManager':
      return <EventManagerPanel />;
    case 'Sponsor':
      return <SponsorPanel />;
    default:
      return (
        <div className="flex items-center justify-center h-screen bg-bg-primary text-text-primary">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-2">Yetkisiz Erişim</h2>
            <p className="text-text-primary/60">Bu panel için uygun rolünüz bulunmamaktadır.</p>
          </div>
        </div>
      );
  }
};
