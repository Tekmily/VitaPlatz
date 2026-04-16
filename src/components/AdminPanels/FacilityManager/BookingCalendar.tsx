import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  Search, 
  Filter, 
  Calendar as CalendarIcon, 
  Clock, 
  MapPin, 
  User, 
  X, 
  CheckCircle2, 
  AlertCircle,
  MoreHorizontal
} from 'lucide-react';
import { format, addDays, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay, parseISO, addHours, startOfDay, isPast, isToday } from 'date-fns';
import { tr } from 'date-fns/locale';
import { useAppContext } from '@/context/AppContext';
import { Button, Badge, Avatar } from '../../ui/UI';
import { cn } from '@/lib/utils';
import { Booking, Court } from '@/types';

export const BookingCalendar: React.FC = () => {
  const { bookings, courts, bookCourt, showToast, accentColor, currentUser } = useAppContext();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedCourtId, setSelectedCourtId] = useState<string>(courts[0]?.id || '');
  const [showAddModal, setShowAddModal] = useState(false);
  
  // New Booking State
  const [newBooking, setNewBooking] = useState({
    date: format(new Date(), 'yyyy-MM-dd'),
    time: '10:00-11:00',
    position: 'Tam Saha',
    userId: currentUser.id
  });

  const weekDays = useMemo(() => {
    const start = startOfWeek(currentDate, { weekStartsOn: 1 });
    const end = endOfWeek(currentDate, { weekStartsOn: 1 });
    return eachDayOfInterval({ start, end });
  }, [currentDate]);

  const timeSlots = [
    '08:00-09:00', '09:00-10:00', '10:00-11:00', '11:00-12:00', 
    '12:00-13:00', '13:00-14:00', '14:00-15:00', '15:00-16:00',
    '16:00-17:00', '17:00-18:00', '18:00-19:00', '19:00-20:00',
    '20:00-21:00', '21:00-22:00', '22:00-23:00', '23:00-00:00'
  ];

  const filteredBookings = useMemo(() => {
    return bookings.filter(b => b.courtId === selectedCourtId && b.status !== 'cancelled');
  }, [bookings, selectedCourtId]);

  const getBookingForSlot = (date: Date, time: string) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    return filteredBookings.find(b => b.date === dateStr && b.time === time);
  };

  const handlePrevWeek = () => setCurrentDate(prev => addDays(prev, -7));
  const handleNextWeek = () => setCurrentDate(prev => addDays(prev, 7));
  const handleToday = () => setCurrentDate(new Date());

  const handleAddBooking = () => {
    const court = courts.find(c => c.id === selectedCourtId);
    if (!court) return;

    const booking: Booking = {
      id: Math.random().toString(36).substr(2, 9),
      courtId: selectedCourtId,
      userId: newBooking.userId,
      date: newBooking.date,
      time: newBooking.time,
      position: newBooking.position,
      status: 'confirmed',
      price: court.price,
      bookingCode: Math.random().toString(36).substring(2, 8).toUpperCase(),
      createdAt: new Date().toISOString()
    };

    bookCourt(booking);
    setShowAddModal(false);
  };

  const selectedCourt = courts.find(c => c.id === selectedCourtId);

  return (
    <div className="space-y-6">
      {/* Calendar Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center bg-text-primary/5 rounded-xl p-1 border border-text-primary/10">
            <button onClick={handlePrevWeek} className="p-2 hover:bg-text-primary/10 rounded-lg transition-colors">
              <ChevronLeft size={20} />
            </button>
            <div className="px-4 font-bold text-sm min-w-[140px] text-center">
              {format(weekDays[0], 'd MMM', { locale: tr })} - {format(weekDays[6], 'd MMM yyyy', { locale: tr })}
            </div>
            <button onClick={handleNextWeek} className="p-2 hover:bg-text-primary/10 rounded-lg transition-colors">
              <ChevronRight size={20} />
            </button>
          </div>
          <Button variant="secondary" size="sm" onClick={handleToday} className="h-10 px-4 text-xs font-bold uppercase tracking-widest">
            Bugün
          </Button>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Filter size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-primary/40" />
            <select 
              value={selectedCourtId}
              onChange={(e) => setSelectedCourtId(e.target.value)}
              className="bg-text-primary/5 border border-text-primary/10 rounded-xl pl-10 pr-4 py-2 text-sm font-bold outline-none focus:border-lime-primary transition-all appearance-none min-w-[200px]"
            >
              {courts.map(court => (
                <option key={court.id} value={court.id}>{court.name}</option>
              ))}
            </select>
          </div>
          <Button 
            variant="primary" 
            className="h-10 px-6 gap-2 text-xs font-black uppercase tracking-widest shadow-lg shadow-lime-primary/20"
            onClick={() => setShowAddModal(true)}
          >
            <Plus size={18} /> Yeni Kayıt
          </Button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="logo-style-card !p-0 overflow-hidden border-text-primary/10">
        <div className="overflow-x-auto no-scrollbar">
          <div className="min-w-[800px]">
            {/* Grid Header */}
            <div className="grid grid-cols-[100px_repeat(7,1fr)] border-b border-text-primary/10">
              <div className="p-4 bg-text-primary/5 border-r border-text-primary/10 flex items-center justify-center">
                <Clock size={18} className="text-text-primary/40" />
              </div>
              {weekDays.map((day, i) => (
                <div 
                  key={i} 
                  className={cn(
                    "p-4 text-center border-r border-text-primary/10 last:border-r-0",
                    isToday(day) ? "bg-lime-primary/5" : ""
                  )}
                >
                  <div className={cn(
                    "text-[10px] font-black uppercase tracking-widest mb-1",
                    isToday(day) ? "text-lime-primary" : "text-text-primary/40"
                  )}>
                    {format(day, 'EEEE', { locale: tr })}
                  </div>
                  <div className={cn(
                    "text-lg font-display font-black",
                    isToday(day) ? "text-lime-primary" : ""
                  )}>
                    {format(day, 'd')}
                  </div>
                </div>
              ))}
            </div>

            {/* Grid Body */}
            <div className="divide-y divide-text-primary/10">
              {timeSlots.map((time, timeIdx) => (
                <div key={timeIdx} className="grid grid-cols-[100px_repeat(7,1fr)] group">
                  <div className="p-4 text-[10px] font-black text-text-primary/40 text-center bg-text-primary/5 border-r border-text-primary/10 flex items-center justify-center">
                    {time.split('-')[0]}
                  </div>
                  {weekDays.map((day, dayIdx) => {
                    const booking = getBookingForSlot(day, time);
                    const isPastSlot = isPast(addHours(startOfDay(day), parseInt(time.split(':')[0]) + 1));
                    
                    return (
                      <div 
                        key={dayIdx} 
                        className={cn(
                          "p-1 min-h-[80px] border-r border-text-primary/10 last:border-r-0 transition-colors relative",
                          !booking && !isPastSlot && "hover:bg-lime-primary/5 cursor-pointer",
                          isPastSlot && !booking && "bg-text-primary/[0.02]"
                        )}
                        onClick={() => {
                          if (!booking && !isPastSlot) {
                            setNewBooking({
                              ...newBooking,
                              date: format(day, 'yyyy-MM-dd'),
                              time: time
                            });
                            setShowAddModal(true);
                          }
                        }}
                      >
                        {booking ? (
                          <motion.div 
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className={cn(
                              "h-full rounded-xl p-2 text-[10px] flex flex-col justify-between border shadow-sm",
                              booking.userId === currentUser.id 
                                ? "bg-lime-primary/20 border-lime-primary/30 text-lime-primary" 
                                : "bg-text-primary/5 border-text-primary/10 text-text-primary/60"
                            )}
                          >
                            <div className="font-bold truncate">
                              {booking.position}
                            </div>
                            <div className="flex items-center justify-between mt-1">
                              <span className="font-black uppercase tracking-tighter opacity-60">
                                {booking.bookingCode}
                              </span>
                              <div className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center">
                                <CheckCircle2 size={10} />
                              </div>
                            </div>
                          </motion.div>
                        ) : isPastSlot ? (
                          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <AlertCircle size={14} className="text-text-primary/10" />
                          </div>
                        ) : (
                          <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                            <Plus size={16} className="text-lime-primary/40" />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Add Booking Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setShowAddModal(false)}
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-md bg-bg-primary border border-white/10 rounded-[2.5rem] shadow-2xl overflow-hidden"
            >
              <div className="p-8 border-b border-white/5">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-black uppercase tracking-widest">Yeni Rezervasyon</h3>
                  <button onClick={() => setShowAddModal(false)} className="p-2 hover:bg-white/5 rounded-full transition-colors">
                    <X size={20} />
                  </button>
                </div>

                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-text-primary/40">Saha</label>
                    <div className="p-4 bg-text-primary/5 rounded-2xl border border-white/5 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-lime-primary/10 flex items-center justify-center text-lime-primary">
                        <MapPin size={20} />
                      </div>
                      <div>
                        <div className="font-bold text-sm">{selectedCourt?.name}</div>
                        <div className="text-[10px] text-text-primary/40">{selectedCourt?.location}</div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-text-primary/40">Tarih</label>
                      <div className="p-4 bg-text-primary/5 rounded-2xl border border-white/5 flex items-center gap-2">
                        <CalendarIcon size={16} className="text-lime-primary" />
                        <span className="text-sm font-bold">{format(parseISO(newBooking.date), 'd MMM yyyy', { locale: tr })}</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-text-primary/40">Saat</label>
                      <div className="p-4 bg-text-primary/5 rounded-2xl border border-white/5 flex items-center gap-2">
                        <Clock size={16} className="text-lime-primary" />
                        <span className="text-sm font-bold">{newBooking.time}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-text-primary/40">Pozisyon</label>
                    <select 
                      value={newBooking.position}
                      onChange={(e) => setNewBooking({...newBooking, position: e.target.value})}
                      className="w-full bg-text-primary/5 border border-white/5 rounded-2xl p-4 text-sm font-bold outline-none focus:border-lime-primary transition-all appearance-none"
                    >
                      <option value="Tam Saha">Tam Saha</option>
                      <option value="Kaleci">Kaleci</option>
                      <option value="Defans">Defans</option>
                      <option value="Orta Saha">Orta Saha</option>
                      <option value="Forvet">Forvet</option>
                    </select>
                  </div>

                  <div className="p-6 bg-lime-primary/10 rounded-3xl border border-lime-primary/20">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-text-primary/60">Toplam Ücret</span>
                      <span className="text-xl font-black text-lime-primary">{selectedCourt?.price} VtC</span>
                    </div>
                    <p className="text-[10px] text-text-primary/40 italic">Rezervasyon anında bakiyenizden düşülecektir.</p>
                  </div>
                </div>
              </div>

              <div className="p-8 bg-text-primary/5">
                <Button 
                  variant="primary" 
                  className="w-full h-14 rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-lime-primary/20"
                  onClick={handleAddBooking}
                >
                  Rezervasyonu Onayla
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
