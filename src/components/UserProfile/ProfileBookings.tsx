import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, MapPin, Copy, PauseCircle, Trash2 } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Button } from '../ui/UI';
import { cn } from '@/lib/utils';

interface ProfileBookingsProps {
  onDiscoverCourts: () => void;
}

export const ProfileBookings: React.FC<ProfileBookingsProps> = ({ onDiscoverCourts }) => {
  const { bookings, currentUser, accentColor, showToast, cancelBooking, courts } = useAppContext();
  const [cancellingBookingId, setCancellingBookingId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<'all' | 'confirmed' | 'cancelled' | 'pending' | 'suspended'>('all');

  const userBookings = bookings
    .filter(b => b.userId === currentUser.id && (statusFilter === 'all' || b.status === statusFilter))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <div className="space-y-4 pb-20">
      <h3 className="text-lg font-bold flex items-center gap-2">
        <Calendar size={20} style={{ color: accentColor }} />
        Rezervasyonlarım
      </h3>
      
      {/* Filter UI */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {(['all', 'confirmed', 'pending', 'cancelled'] as const).map(status => (
          <Button
            key={status}
            size="xs"
            className={cn(
              "capitalize font-black text-[10px]",
              statusFilter === status 
                ? "bg-accent-primary text-white" 
                : "bg-white/5 hover:bg-white/10 text-text-primary/60"
            )}
            onClick={() => setStatusFilter(status)}
          >
            {status === 'all' ? 'Tümü' : status === 'confirmed' ? 'Onaylı' : status === 'pending' ? 'Bekliyor' : 'İptal'}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {userBookings.map(booking => {
          const court = courts.find(c => c.id === booking.courtId);
          return (
            <div key={booking.id} className="logo-style-card space-y-4 relative overflow-hidden group">
              {booking.status === 'cancelled' && (
                <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] z-10 flex items-center justify-center">
                  <span className="text-red-500 font-black uppercase tracking-widest text-xl rotate-12 border-4 border-red-500 px-4 py-2 rounded-xl">İPTAL EDİLDİ</span>
                </div>
              )}
              <div className="flex justify-between items-start">
                <div className="flex gap-3">
                  <img 
                    src={court?.image} 
                    alt={court?.name} 
                    className="w-16 h-16 rounded-xl object-cover border border-white/10"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-bold text-base">{court?.name}</h4>
                    <div className="text-[10px] text-text-primary/40 uppercase font-black">{court?.sport}</div>
                    <div className="flex items-center gap-1 text-[10px] text-text-primary/60 mt-1">
                      <MapPin size={10} /> {court?.location}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-black" style={{ color: accentColor }}>{booking.price} VtC</div>
                  <div className="text-[10px] text-text-primary/40">{new Date(booking.createdAt).toLocaleDateString()}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="logo-style-item !p-2">
                  <div className="text-[8px] text-text-primary/40 uppercase font-black">Tarih & Saat</div>
                  <div className="text-xs font-bold">{booking.date} • {booking.time}</div>
                </div>
                <div className="logo-style-item !p-2">
                  <div className="text-[8px] text-text-primary/40 uppercase font-black">Pozisyon</div>
                  <div className="text-xs font-bold">{booking.position}</div>
                </div>
              </div>

              <div className="logo-style-item !p-3 flex items-center justify-between group/code">
                <div>
                  <div className="text-[8px] text-text-primary/40 uppercase font-black">Rezervasyon Kodu</div>
                  <div className="text-sm font-mono font-bold tracking-widest" style={{ color: accentColor }}>{booking.bookingCode}</div>
                </div>
                <button 
                  onClick={() => {
                    navigator.clipboard.writeText(booking.bookingCode);
                    showToast('Kod kopyalandı!');
                  }}
                  className="w-8 h-8 bg-white/5 hover:bg-white/10 rounded-lg flex items-center justify-center transition-all"
                >
                  <Copy size={14} />
                </button>
              </div>

              {/* Locker Room Shortcut */}
              {(() => {
                const courtPositions = Object.values(court?.positions || {}) as any[];
                const isCourtFull = courtPositions.length > 0 && courtPositions.every(p => !p.available);
                if (!isCourtFull || booking.status !== 'confirmed') return null;

                return (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2 text-blue-500">
                      <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center animate-pulse">
                        <PauseCircle size={16} className="rotate-90" />
                      </div>
                      <div>
                        <div className="text-[10px] font-black uppercase tracking-widest">Soyunma Odası Aktif</div>
                        <div className="text-[8px] font-bold opacity-70 italic">Taktikleri konuşmaya başla!</div>
                      </div>
                    </div>
                    <Button 
                      size="xs" 
                      className="bg-blue-500 hover:bg-blue-600 text-white border-none shadow-lg text-[9px] font-black uppercase px-2 h-7"
                      onClick={() => showToast('Soyunma Odası Sesli Bağlantısı Kuruluyor...')}
                    >
                      KATIL
                    </Button>
                  </motion.div>
                );
              })()}

              {booking.status === 'confirmed' && (
                <div className="flex gap-2 pt-2">
                  <Button 
                    variant="secondary" 
                    size="sm" 
                    className="flex-1 text-[10px] gap-1.5 h-10 border-none bg-white/5 hover:bg-white/10"
                    onClick={() => showToast('Rezervasyon askıya alındı. (Demo)')}
                  >
                    <PauseCircle size={14} /> ASKIYA AL
                  </Button>
                  <Button 
                    variant="secondary" 
                    size="sm" 
                    className="flex-1 text-[10px] gap-1.5 h-10 border-none bg-red-500/10 hover:bg-red-500/20 text-red-500"
                    onClick={() => setCancellingBookingId(booking.id)}
                  >
                    <Trash2 size={14} /> İPTAL ET
                  </Button>
                </div>
              )}
            </div>
          );
        })}
        {userBookings.length === 0 && (
          <div className="col-span-full text-center py-20 logo-style-card">
            <Calendar size={48} className="mx-auto text-text-primary/10 mb-4" />
            <p className="text-text-primary/40 italic font-medium">Henüz bir rezervasyonunuz bulunmuyor.</p>
            <Button 
              variant="outline" 
              className="mt-4"
              style={{ borderColor: `${accentColor}4d`, color: accentColor }}
              onClick={onDiscoverCourts}
            >
              SAHALARI KEŞFET
            </Button>
          </div>
        )}
      </div>

      {/* Cancel Booking Confirmation Modal */}
      <AnimatePresence>
        {cancellingBookingId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            onClick={() => setCancellingBookingId(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={e => e.stopPropagation()}
              className="w-full max-w-sm bg-bg-primary border border-text-primary/10 rounded-3xl shadow-2xl overflow-hidden p-6 text-center"
            >
              <div className="w-16 h-16 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trash2 size={32} />
              </div>
              <h3 className="text-xl font-black uppercase tracking-tight mb-2">Rezervasyonu İptal Et?</h3>
              <p className="text-sm text-text-primary/60 mb-6">
                Bu işlemi onayladığınızda rezervasyonunuz iptal edilecek ve VtCoin iadeniz hesabınıza tanımlanacaktır. Emin misiniz?
              </p>
              <div className="flex gap-3">
                <Button 
                  variant="secondary" 
                  className="flex-1"
                  onClick={() => setCancellingBookingId(null)}
                >
                  Vazgeç
                </Button>
                <Button 
                  variant="primary" 
                  className="flex-1 bg-red-500 hover:bg-red-600 text-white border-none"
                  onClick={() => {
                    cancelBooking(cancellingBookingId);
                    setCancellingBookingId(null);
                  }}
                >
                  Evet, İptal Et
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
