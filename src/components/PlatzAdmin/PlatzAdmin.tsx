/**
 * PURPOSE:
 * Saha sahipleri veya kulüp yöneticileri için yönetim paneli (Admin Dashboard) bileşeni.
 * 
 * WHY:
 * Yöneticilerin istatistikleri görmesi, iade taleplerini yönetmesi, banka transferleri yapması
 * ve reklam/kampanya gibi yönetimsel işlemleri gerçekleştirmesi için bir arayüz sağlar.
 * 
 * HOW:
 * - `type` prop'u ile kulüp ('team') veya saha ('court') paneli olduğunu belirler.
 * - `data` prop'u ile ilgili kurumun verilerini alır ve istatistikleri (`StatCard`) gösterir.
 * - Hızlı eylem butonları (`DashboardAction`) ile farklı yönetim ekranlarına (`setActiveOverlay`) yönlendirir.
 * 
 * CONTEXT:
 * Kullanıcı profilindeki "Yönetim" sekmesinden veya saha/kulüp detaylarındaki admin butonundan açılır.
 */
import React from 'react';
import { 
  Shield, Users, Trophy, DollarSign, Settings, Calendar, MapPin, 
  Clock, Star, Activity, CheckCircle2, AlertCircle, RefreshCcw, 
  ArrowRightLeft, CreditCard, Calculator, Megaphone, Smile 
} from 'lucide-react';
import { Button, Badge } from '../ui/UI';
import { useAppContext } from '@/context/AppContext';
import { SportBranch } from '@/types';
import { cn } from '@/lib/utils';

interface AdminPanelProps {
  type: 'team' | 'court';
  data: any;
}

/**
 * PURPOSE:
 * Yönetici paneli bileşeni.
 */
export const PlatzAdmin: React.FC<AdminPanelProps> = ({ type, data }) => {
  const { t, showToast, setActiveOverlay, accentColor } = useAppContext();
  const sport: SportBranch = data.sport || 'Football';

  return (
    <div className="p-6 space-y-6 pb-24">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ backgroundColor: `${accentColor}33`, color: accentColor }}>
            <Shield size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2 text-text-primary">
              {data.name}
            </h2>
            <p className="text-xs text-text-primary/40">Saha Sahibi Paneli</p>
          </div>
        </div>
        <Badge variant={type === 'team' ? 'primary' : 'secondary'}>
          {type === 'team' ? t('team') : t('court')}
        </Badge>
      </div>
      
      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard icon={<Users size={16} />} label={type === 'team' ? t('members') : t('occupancy')} value={type === 'team' ? data.members || 12 : `${data.occupancy || 85}%`} trend="+12%" color="lime" />
        <StatCard icon={<Star size={16} />} label={t('rating')} value={data.rating || 4.8} trend="Stable" color="yellow" />
        <StatCard icon={<Activity size={16} />} label="Aktiflik" value="92%" trend="+2.1%" color="purple" />
      </div>

      {/* Admin Quick Actions Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <DashboardAction 
          icon={<RefreshCcw size={20} />} 
          title="Para İade İnceleme" 
          desc="3 bekleyen talep var" 
          onClick={() => setActiveOverlay('admin-refunds')}
          badge="3"
        />
        <DashboardAction 
          icon={<ArrowRightLeft size={20} />} 
          title="Bankaya Transfer" 
          desc="Haftalık çekim talepleri" 
          onClick={() => setActiveOverlay('admin-transfer')}
        />
        <DashboardAction 
          icon={<Calculator size={20} />} 
          title="Gider Hesaplama" 
          desc="Maliyet ve fatura takibi" 
          onClick={() => setActiveOverlay('admin-expenses')}
        />
        <DashboardAction 
          icon={<Megaphone size={20} />} 
          title="Reklam & Tanıtım" 
          desc="Kampanya oluştur ve yönet" 
          onClick={() => setActiveOverlay('admin-ads')}
        />
        <DashboardAction 
          icon={<Smile size={20} />} 
          title="Memnuniyet Raporu" 
          desc="Kullanıcı geri bildirimleri" 
          onClick={() => setActiveOverlay('admin-reviews')}
        />
      </div>
    </div>
  );
};

const StatCard: React.FC<{ icon: React.ReactNode; label: string; value: any; unit?: string; trend: string; color: string }> = ({ icon, label, value, unit, trend, color }) => {
  const { accentColor } = useAppContext();
  return (
  <div className="central-card !p-4 bg-text-primary/5 border-text-primary/10 relative overflow-hidden group">
    <div className={cn("absolute -right-4 -top-4 w-24 h-24 rounded-full blur-2xl group-hover:opacity-40 transition-opacity opacity-20", 
      color === 'lime' ? '' : 
      color === 'cyan' ? 'bg-cyan-400' : 
      color === 'yellow' ? 'bg-yellow-400' : 'bg-purple-500'
    )} 
    style={color === 'lime' ? { backgroundColor: accentColor } : {}}
    />
    <div className="flex items-center gap-2 text-text-primary/40 mb-2">
      {icon}
      <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
    </div>
    <div className="text-2xl font-display text-text-primary">
      {value} {unit && <span className="text-sm ml-1">{unit}</span>}
    </div>
    <div className={cn("text-[10px] mt-1 font-bold", trend.startsWith('+') ? '' : 'text-text-primary/40')}
      style={trend.startsWith('+') ? { color: accentColor } : {}}
    >
      {trend}
    </div>
  </div>
);
};

const DashboardAction: React.FC<{ icon: React.ReactNode; title: string; desc: string; onClick: () => void; badge?: string }> = ({ icon, title, desc, onClick, badge }) => {
  const { accentColor } = useAppContext();
  return (
  <button 
    onClick={onClick}
    className="w-full p-4 bg-text-primary/5 hover:bg-text-primary/10 rounded-2xl border border-text-primary/5 transition-all text-left group flex items-center gap-4 relative"
  >
    <div className="w-12 h-12 rounded-xl bg-text-primary/5 flex items-center justify-center text-text-primary/40 transition-colors"
      style={{ color: 'inherit' }}
    >
      <div className="group-hover:scale-110 transition-transform" style={{ color: 'inherit' }}>
        {icon}
      </div>
    </div>
    <div className="flex-1">
      <div className="text-sm font-bold transition-colors text-text-primary group-hover:text-accent" style={{ '--accent-color': accentColor } as any}>{title}</div>
      <div className="text-[10px] text-text-primary/40">{desc}</div>
    </div>
    {badge && (
      <span className="absolute top-2 right-2 w-5 h-5 bg-red-500 rounded-full text-[10px] flex items-center justify-center text-text-primary font-bold border-2 border-bg-primary">
        {badge}
      </span>
    )}
  </button>
);
};

const AdminAction: React.FC<{ icon: React.ReactNode; title: string; desc: string }> = ({ icon, title, desc }) => {
  const { accentColor } = useAppContext();
  return (
  <button className="w-full p-4 bg-text-primary/5 hover:bg-text-primary/10 rounded-2xl border border-text-primary/5 transition-all text-left group flex items-center gap-4">
    <div className="w-10 h-10 rounded-xl bg-text-primary/5 flex items-center justify-center text-text-primary/40 transition-colors">
      {icon}
    </div>
    <div>
      <div className="text-sm font-bold transition-colors group-hover:text-accent" style={{ '--accent-color': accentColor } as any}>{title}</div>
      <div className="text-[10px] text-text-primary/40">{desc}</div>
    </div>
  </button>
);
};
