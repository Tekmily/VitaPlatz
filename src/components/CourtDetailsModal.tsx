import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, Calendar, Clock, MapPin, CreditCard, CheckCircle2, User, Star } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Court } from '@/types';
import { cn } from '@/lib/utils';
import { Button } from './ui/UI';

interface CourtDetailsModalProps {
  court: Court;
  onClose: () => void;
  initialMode?: 'details' | 'booking';
}

const PositionButton: React.FC<{ pos: string; data: any; selected: boolean; onSelect: (pos: string) => void }> = ({ pos, data, selected, onSelect }) => {
  const isAvailable = data ? data.available : true;
  return (
    <button
      disabled={!isAvailable}
      onClick={() => onSelect(pos)}
      className={cn(
        "w-12 h-12 rounded-full flex items-center justify-center text-[10px] font-bold transition-all border-2 shadow-lg",
        !isAvailable ? "bg-red-500/20 border-red-500/50 text-red-500 cursor-not-allowed" :
        selected ? "bg-lime-primary border-white text-black scale-110 z-10" : "bg-text-primary/10 border-text-primary/20 text-text-primary hover:bg-text-primary/20"
      )}
      title={pos}
    >
      {pos}
    </button>
  );
};

export const CourtDetailsModal: React.FC<CourtDetailsModalProps> = ({ court, onClose, initialMode = 'details' }) => {
  const { bookCourt, currentUser, t } = useAppContext();
  const [mode, setMode] = useState<'details' | 'booking'>(initialMode);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [selectedPosition, setSelectedPosition] = useState<string | null>(null);

  const dates = ['Today', 'Tomorrow', 'Wed, 12', 'Thu, 13', 'Fri, 14'];
  const times = ['18:00', '19:00', '20:00', '21:00', '22:00', '23:00'];

  const handleConfirm = () => {
    if (!selectedDate || !selectedTime || (court.positions && !selectedPosition)) return;
    
    bookCourt({
      id: Math.random().toString(36).substr(2, 9),
      courtId: court.id,
      userId: currentUser.id,
      date: selectedDate,
      time: selectedTime,
      position: selectedPosition || 'General',
      status: 'confirmed',
      price: court.price
    });
    setStep(3);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="modal-overlay"
    >
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="modal-content max-w-lg"
      >
        <div className="p-5 sm:p-6 border-b border-white/5 flex items-center justify-between">
          <h2 className="text-base font-black tracking-tight uppercase italic">
            {mode === 'details' ? 'SAHA DETAYLARI' : 'KİRALAMA İŞLEMİ'}
          </h2>
          <button 
            onClick={onClose}
            className="w-8 h-8 bg-white/5 hover:bg-white/10 rounded-lg flex items-center justify-center transition-all"
          >
            <X size={16} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto no-scrollbar">
          {/* Court Header */}
          <div className="flex gap-4 mb-6">
            <img src={court.image} alt={court.name} className="w-24 h-24 rounded-xl object-cover border border-white/10" />
            <div>
              <h3 className="font-bold text-xl">{court.name}</h3>
              <div className="flex items-center gap-1 text-text-primary/60 text-sm mb-2">
                <MapPin size={14} /> {court.location}
              </div>
              <div className="flex items-center gap-2">
                <div className="bg-lime-primary text-black px-2 py-0.5 rounded text-[10px] font-black">
                  {court.sport.toUpperCase()}
                </div>
                <div className="flex items-center gap-1 text-yellow-400 text-xs font-bold">
                  <Star size={12} className="fill-yellow-400" /> {court.rating}
                </div>
              </div>
            </div>
          </div>

          {mode === 'details' ? (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <div className="space-y-2">
                <h4 className="text-xs font-black text-text-primary/40 uppercase tracking-widest">Açıklama</h4>
                <p className="text-sm text-text-primary/80 leading-relaxed">
                  {court.description || "Bu saha için henüz bir açıklama girilmemiş."}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                  <div className="text-[10px] text-text-primary/40 uppercase font-black mb-1">Kapasite</div>
                  <div className="text-lg font-bold">{court.maxPlayers} Kişi</div>
                </div>
                <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                  <div className="text-[10px] text-text-primary/40 uppercase font-black mb-1">Doluluk</div>
                  <div className="text-lg font-bold text-lime-primary">%{court.occupancy}</div>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-black text-text-primary/40 uppercase tracking-widest">Özellikler</h4>
                <div className="flex flex-wrap gap-2">
                  {['Aydınlatma', 'Otopark', 'Kafeterya', 'Soyunma Odası', 'Duş', 'Wi-Fi'].map(feature => (
                    <div key={feature} className="px-3 py-1.5 bg-white/5 rounded-lg border border-white/5 text-xs font-medium">
                      {feature}
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-text-primary/40 uppercase font-black">Saatlik Ücret</div>
                  <div className="text-2xl font-display text-lime-primary">{court.price} {court.currency}</div>
                </div>
                <Button className="px-8 py-4" onClick={() => setMode('booking')}>
                  HEMEN KİRALA
                </Button>
              </div>
            </motion.div>
          ) : (
            <div className="space-y-6">
              {/* Steps */}
              {step === 1 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                  <div>
                    <h4 className="font-bold mb-3 flex items-center gap-2"><Calendar size={16} /> {t('select_date')}</h4>
                    <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
                      {dates.map(d => (
                        <button
                          key={d}
                          onClick={() => setSelectedDate(d)}
                          className={cn(
                            "px-4 py-2 rounded-xl whitespace-nowrap transition-colors border",
                            selectedDate === d ? "bg-lime-primary/20 border-lime-primary text-lime-primary" : "bg-text-primary/5 border-text-primary/10 text-text-primary/80 hover:bg-text-primary/10"
                          )}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-bold mb-3 flex items-center gap-2"><Clock size={16} /> {t('select_time')}</h4>
                    <div className="grid grid-cols-3 gap-2">
                      {times.map(t => (
                        <button
                          key={t}
                          onClick={() => setSelectedTime(t)}
                          className={cn(
                            "py-2 rounded-xl text-center transition-colors border",
                            selectedTime === t ? "bg-lime-primary/20 border-lime-primary text-lime-primary" : "bg-text-primary/5 border-text-primary/10 text-text-primary/80 hover:bg-text-primary/10"
                          )}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  {court.positions && (
                    <div className="space-y-4">
                      <h4 className="font-bold mb-3 flex items-center gap-2"><User size={16} /> {t('select_position')} ({court.sport})</h4>
                      
                      {court.sport === 'Football' ? (
                        <div className="relative aspect-[2/3] bg-emerald-800 rounded-2xl border-4 border-text-primary/20 overflow-hidden p-4">
                          {/* Football Pitch Lines */}
                          <div className="absolute inset-x-0 top-0 h-px bg-text-primary/20" />
                          <div className="absolute inset-x-0 bottom-0 h-px bg-text-primary/20" />
                          <div className="absolute inset-y-0 left-0 w-px bg-text-primary/20" />
                          <div className="absolute inset-y-0 right-0 w-px bg-text-primary/20" />
                          <div className="absolute inset-x-0 top-1/2 h-px bg-text-primary/20" />
                          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 border border-text-primary/20 rounded-full" />
                          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-16 border-b border-x border-text-primary/20" />
                          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-16 border-t border-x border-text-primary/20" />

                          {/* Positions */}
                          <div className="relative h-full flex flex-col justify-between py-4">
                            {/* Team A */}
                            <div className="flex flex-col gap-4">
                              <div className="flex justify-center">
                                <PositionButton pos="ST-A" data={court.positions['ST-A']} selected={selectedPosition === 'ST-A'} onSelect={setSelectedPosition} />
                              </div>
                              <div className="flex justify-around">
                                <PositionButton pos="LW-A" data={court.positions['LW-A']} selected={selectedPosition === 'LW-A'} onSelect={setSelectedPosition} />
                                <PositionButton pos="CM-A" data={court.positions['CM-A']} selected={selectedPosition === 'CM-A'} onSelect={setSelectedPosition} />
                              </div>
                              <div className="flex justify-around">
                                <PositionButton pos="LB-A" data={court.positions['LB-A']} selected={selectedPosition === 'LB-A'} onSelect={setSelectedPosition} />
                                <PositionButton pos="CB-A" data={court.positions['CB-A']} selected={selectedPosition === 'CB-A'} onSelect={setSelectedPosition} />
                                <PositionButton pos="RB-A" data={court.positions['RB-A']} selected={selectedPosition === 'RB-A'} onSelect={setSelectedPosition} />
                              </div>
                              <div className="flex justify-center">
                                <PositionButton pos="GK-A" data={court.positions['GK-A']} selected={selectedPosition === 'GK-A'} onSelect={setSelectedPosition} />
                              </div>
                            </div>

                            {/* Center Line Divider */}
                            <div className="h-px bg-text-primary/10 w-full" />

                            {/* Team B */}
                            <div className="flex flex-col gap-4">
                              <div className="flex justify-center">
                                <PositionButton pos="GK-B" data={court.positions['GK-B']} selected={selectedPosition === 'GK-B'} onSelect={setSelectedPosition} />
                              </div>
                              <div className="flex justify-around">
                                <PositionButton pos="LB-B" data={court.positions['LB-B']} selected={selectedPosition === 'LB-B'} onSelect={setSelectedPosition} />
                                <PositionButton pos="CB-B" data={court.positions['CB-B']} selected={selectedPosition === 'CB-B'} onSelect={setSelectedPosition} />
                                <PositionButton pos="RB-B" data={court.positions['RB-B']} selected={selectedPosition === 'RB-B'} onSelect={setSelectedPosition} />
                              </div>
                              <div className="flex justify-around">
                                <PositionButton pos="CM-B" data={court.positions['CM-B']} selected={selectedPosition === 'CM-B'} onSelect={setSelectedPosition} />
                                <PositionButton pos="RW-B" data={court.positions['RW-B']} selected={selectedPosition === 'RW-B'} onSelect={setSelectedPosition} />
                              </div>
                              <div className="flex justify-center">
                                <PositionButton pos="ST-B" data={court.positions['ST-B']} selected={selectedPosition === 'ST-B'} onSelect={setSelectedPosition} />
                              </div>
                            </div>
                          </div>
                        </div>
                      ) : court.sport === 'Tennis' ? (
                        <div className="relative aspect-[3/2] bg-blue-700 rounded-2xl border-4 border-text-primary/20 overflow-hidden p-4">
                          {/* Tennis Court Lines */}
                          <div className="absolute inset-4 border border-text-primary/40" />
                          <div className="absolute inset-y-4 left-1/2 w-px bg-text-primary/40" />
                          <div className="absolute inset-x-4 top-1/2 h-px bg-text-primary/40" />
                          <div className="absolute inset-y-4 left-[20%] w-px bg-text-primary/20" />
                          <div className="absolute inset-y-4 right-[20%] w-px bg-text-primary/20" />

                          {/* Positions */}
                          <div className="relative h-full grid grid-cols-2 gap-4">
                            <div className="flex flex-col justify-around items-center">
                              <PositionButton pos="Player 1 - Team A" data={court.positions['Player 1 - Team A']} selected={selectedPosition === 'Player 1 - Team A'} onSelect={setSelectedPosition} />
                              <PositionButton pos="Player 2 - Team A" data={court.positions['Player 2 - Team A']} selected={selectedPosition === 'Player 2 - Team A'} onSelect={setSelectedPosition} />
                            </div>
                            <div className="flex flex-col justify-around items-center">
                              <PositionButton pos="Player 1 - Team B" data={court.positions['Player 1 - Team B']} selected={selectedPosition === 'Player 1 - Team B'} onSelect={setSelectedPosition} />
                              <PositionButton pos="Player 2 - Team B" data={court.positions['Player 2 - Team B']} selected={selectedPosition === 'Player 2 - Team B'} onSelect={setSelectedPosition} />
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="grid grid-cols-2 gap-2">
                          {Object.entries(court.positions).map(([pos, data]: [string, any]) => {
                            const isAvailable = data ? data.available : true;
                            return (
                            <button
                              key={pos}
                              disabled={!isAvailable}
                              onClick={() => setSelectedPosition(pos)}
                              className={cn(
                                "py-2 rounded-xl text-center transition-colors border",
                                !isAvailable ? "opacity-50 cursor-not-allowed bg-text-primary/5 border-text-primary/5" :
                                selectedPosition === pos ? "bg-lime-primary/20 border-lime-primary text-lime-primary" : "bg-text-primary/5 border-text-primary/10 text-text-primary/80 hover:bg-text-primary/10"
                              )}
                            >
                              {pos} {!isAvailable && `(${t('full')})`}
                            </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}

                  <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-3 flex gap-3 items-start">
                    <div className="w-5 h-5 rounded-full bg-red-500 flex items-center justify-center text-[10px] font-bold shrink-0">!</div>
                    <p className="text-[10px] text-red-500 leading-tight">
                      <strong>İptal Politikası:</strong> Rezervasyon saatine 3 saatten az süre kala yapılan iptallerde para iadesi yapılmamaktadır.
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <Button variant="outline" className="w-1/3 py-4" onClick={() => setMode('details')}>{t('back')}</Button>
                    <Button 
                      className="w-2/3 py-4" 
                      disabled={!selectedDate || !selectedTime || (court.positions && !selectedPosition)}
                      onClick={() => setStep(2)}
                    >
                      {t('proceed_to_payment')}
                    </Button>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                  <div className="bg-text-primary/5 rounded-2xl p-4 border border-text-primary/10">
                    <h4 className="font-bold mb-4">{t('summary')}</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between"><span className="text-text-primary/60">{t('court')}</span><span>{court.name}</span></div>
                      <div className="flex justify-between"><span className="text-text-primary/60">{t('date')}</span><span>{selectedDate}</span></div>
                      <div className="flex justify-between"><span className="text-text-primary/60">{t('time')}</span><span>{selectedTime}</span></div>
                      {selectedPosition && <div className="flex justify-between"><span className="text-text-primary/60">{t('position')}</span><span>{selectedPosition}</span></div>}
                      <div className="flex justify-between"><span className="text-text-primary/60">{t('duration')}</span><span>1 {t('hour')}</span></div>
                      <div className="h-px bg-text-primary/10 my-2" />
                      <div className="flex justify-between font-bold text-lg"><span className="text-text-primary/60">{t('total')}</span><span className="text-lime-primary">{court.price} {court.currency}</span></div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-bold mb-3 flex items-center gap-2"><CreditCard size={16} /> {t('payment_method')}</h4>
                    <div className="space-y-2">
                      <button className="w-full p-4 rounded-xl border border-lime-primary bg-lime-primary/10 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-text-primary/10 rounded-full flex items-center justify-center">💰</div>
                          <span className="font-bold">VitaPlatz {t('wallet')}</span>
                        </div>
                        <span className="text-sm text-lime-primary">{t('balance')}: {currentUser.VtCoinBalance} VtC</span>
                      </button>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button variant="outline" className="w-1/3 py-4" onClick={() => setStep(1)}>{t('back')}</Button>
                    <Button className="w-2/3 py-4" onClick={handleConfirm}>{t('confirm_payment')}</Button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center py-8 text-center space-y-4">
                  <div className="w-20 h-20 bg-lime-primary/20 rounded-full flex items-center justify-center text-lime-primary mb-4">
                    <CheckCircle2 size={40} />
                  </div>
                  <h3 className="text-2xl font-bold">{t('booking_confirmed')}</h3>
                  <p className="text-text-primary/60">{court.name} {t('booking_success_msg')} {selectedPosition ? `${selectedPosition} ` : ''} {selectedDate} {t('at')} {selectedTime}.</p>
                  
                  <div className="w-full bg-text-primary/5 rounded-2xl p-4 mt-4 border border-text-primary/10">
                    <div className="text-xs text-text-primary/40 mb-1">{t('booking_code')}</div>
                    <div className="text-xl font-mono font-bold tracking-widest text-lime-primary">PZ-{Math.floor(Math.random() * 10000)}</div>
                  </div>

                  <Button className="w-full py-4 mt-8" onClick={onClose}>{t('done')}</Button>
                </motion.div>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};
