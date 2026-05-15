import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, MapPin, Users, Trophy, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '../ui/UI';
import { motion, AnimatePresence } from 'motion/react';
import { format, addMonths, subMonths, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, parseISO, isValid, addDays, getDay, startOfYear, eachMonthOfInterval, isSameMonth } from 'date-fns';
import { tr } from 'date-fns/locale';

export const TournamentCalendar: React.FC<{ tournaments: any[] }> = ({ tournaments }) => {
  const [view, setView] = useState<'daily' | 'monthly' | 'yearly'>('monthly');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [isExpanded, setIsExpanded] = useState(false);

  // Navigations
  const next = () => {
    if (view === 'monthly') setCurrentDate(addMonths(currentDate, 1));
    if (view === 'daily') setCurrentDate(addDays(currentDate, 1));
    if (view === 'yearly') setCurrentDate(addMonths(currentDate, 12));
  };
  const prev = () => {
    if (view === 'monthly') setCurrentDate(subMonths(currentDate, 1));
    if (view === 'daily') setCurrentDate(addDays(currentDate, -1));
    if (view === 'yearly') setCurrentDate(subMonths(currentDate, 12));
  };

  const views = ['daily', 'monthly', 'yearly'];

  // Map real tournaments to calendar events
  const mappedEvents = tournaments.map(t => {
    let d = new Date();
    if (t.startDate) {
      const parsed = typeof t.startDate === 'string' ? parseISO(t.startDate) : new Date(t.startDate);
      if (isValid(parsed)) d = parsed;
    }

    return {
      id: t.id,
      date: d.toISOString(),
      title: t.name,
      sport: t.sport || 'Spor',
      location: t.location || 'Bilinmiyor',
      participants: t.currentTeams || t.teams?.length || 0,
      reward: t.reward || '',
      type: 'tournament'
    };
  });

  // Example events to show if the db/backend has 0 tournaments
  const MOCK_EVENTS = [
    {
      id: 'e1',
      date: new Date(new Date().getFullYear(), new Date().getMonth(), 15).toISOString(),
      title: 'Bahar Kupası Elemeleri (Örnek)',
      sport: 'Football',
      location: 'Olimpiyat Yan Saha',
      participants: 16,
      reward: 'Kupa',
      type: 'tournament'
    },
    {
      id: 'e2',
      date: new Date(new Date().getFullYear(), new Date().getMonth(), 22).toISOString(),
      title: 'Şehir Şampiyonası (Örnek)',
      sport: 'Basketball',
      location: 'Kadıköy Arena',
      participants: 8,
      reward: 'Madalya',
      type: 'match'
    },
    {
      id: 'e3',
      date: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 5).toISOString(),
      title: 'Yaz Tenis Turnuvası (Örnek)',
      sport: 'Tennis',
      location: 'TED Akademisi',
      participants: 32,
      reward: 'Seyahat',
      type: 'tournament'
    }
  ];

  const eventsToShow = mappedEvents.length > 0 ? mappedEvents : MOCK_EVENTS;

  const getDayEvents = (day: Date) => {
    return eventsToShow.filter(event => isSameDay(parseISO(event.date), day));
  };

  const getMonthEvents = (date: Date) => {
    return eventsToShow.filter(event => isSameMonth(parseISO(event.date), date));
  };

  const getYearEvents = (date: Date) => {
    return eventsToShow.filter(event => parseISO(event.date).getFullYear() === date.getFullYear());
  };

  // Monthly View calculations
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startOffset = (getDay(monthStart) + 6) % 7; // Adjust Sunday=0 to Monday=0
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });
  const blanks = Array.from({ length: startOffset }).map((_, i) => i);

  // Yearly View calculations
  const yearStart = startOfYear(currentDate);
  const monthsInYear = eachMonthOfInterval({ start: yearStart, end: addMonths(yearStart, 11) });

  return (
    <div className="card-base mb-6 overflow-hidden transition-all duration-300">
      {/* Header section (Always visible) */}
      <div 
        className="p-4 md:p-6 flex items-center justify-between cursor-pointer hover:bg-white/5 active:bg-white/10 transition-colors"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-yellow-400/20 flex items-center justify-center text-yellow-500">
             <CalendarIcon size={20} />
          </div>
          <div>
            <h2 className="font-bold text-lg leading-tight">Turnuva & Etkinlik Takvimi</h2>
            <p className="text-xs text-text-primary/60 mt-0.5">{eventsToShow.length} Yaklaşan Etkinlik</p>
          </div>
        </div>
        <div className="text-text-primary/40">
           {isExpanded ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
        </div>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-text-primary/10"
          >
            <div className="p-4 md:p-6">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
                <div className="flex gap-2 bg-text-primary/5 p-1 rounded-lg self-center md:self-auto w-full md:w-auto overflow-x-auto no-scrollbar">
                  {views.map(v => (
                    <Button 
                        key={v}
                        variant={view === v ? 'primary' : 'ghost'}
                        size="xs"
                        onClick={(e) => { e.stopPropagation(); setView(v as any); }}
                        className="capitalize text-[10px] flex-1 md:flex-none"
                    >
                      {v === 'daily' ? 'Günlük' : v === 'monthly' ? 'Aylık' : 'Yıllık'}
                    </Button>
                  ))}
                </div>
                
                <div className="flex items-center justify-between md:justify-end gap-2 md:gap-4 w-full md:w-auto">
                  <Button variant="ghost" size="sm" onClick={prev} className="hover:bg-text-primary/10 rounded-lg p-2">
                    <ChevronLeft size={18}/>
                  </Button>
                  <h3 className="font-bold text-lg md:text-xl uppercase tracking-widest min-w-[140px] text-center">
                    {view === 'daily' ? format(currentDate, "dd MMM yyyy", { locale: tr }) :
                     view === 'monthly' ? format(currentDate, "MMMM yyyy", { locale: tr }) :
                     format(currentDate, "yyyy")}
                  </h3>
                  <Button variant="ghost" size="sm" onClick={next} className="hover:bg-text-primary/10 rounded-lg p-2">
                    <ChevronRight size={18} />
                  </Button>
                </div>
              </div>

              {/* MONTHLY VIEW */}
              {view === 'monthly' && (
                <>
                  <div className="grid grid-cols-7 gap-1 mb-2">
                    {['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'].map(day => (
                      <div key={day} className="text-center font-bold text-xs py-2 text-text-primary/50 uppercase tracking-widest bg-black/5 dark:bg-white/5 rounded-md">
                        {day}
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-7 gap-1 md:gap-2">
                    {blanks.map(b => <div key={`blank-${b}`} className="min-h-[60px] md:min-h-[80px] bg-text-primary/5 rounded-lg opacity-50"></div>)}
                    <AnimatePresence mode="popLayout">
                      {daysInMonth.map((day, idx) => {
                        const dayEvents = getDayEvents(day);
                        const isToday = isSameDay(day, new Date());
                        return (
                          <motion.div 
                            key={day.toString()}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.2, delay: idx * 0.005 }}
                            className={`min-h-[60px] md:min-h-[80px] border border-text-primary/5 rounded-lg p-1 flex flex-col ${isToday ? 'bg-yellow-400/10 border-yellow-400/30' : 'bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10'} transition-colors cursor-pointer group hover:shadow-sm`}
                            onClick={() => {
                              setCurrentDate(day);
                              setView('daily');
                            }}
                          >
                            <div className={`text-right text-[10px] md:text-xs font-black ${isToday ? 'text-yellow-500' : 'text-text-primary/60 group-hover:text-text-primary'}`}>
                              {format(day, 'd')}
                            </div>
                            <div className="flex-1 mt-0.5 space-y-0.5 overflow-y-auto no-scrollbar">
                              {dayEvents.map(event => (
                                <div key={event.id} className="bg-bg-primary shadow-sm border border-text-primary/10 rounded px-1 py-0.5 text-[8px] leading-tight truncate text-yellow-600 dark:text-yellow-400 font-bold" title={event.title}>
                                  {event.title}
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                  </div>
                </>
              )}

              {/* DAILY VIEW */}
              {view === 'daily' && (
                <div className="min-h-[200px] border border-text-primary/10 rounded-xl p-4 md:p-6 bg-black/5 dark:bg-white/5">
                  <h4 className="font-black text-lg mb-6 flex items-center gap-2">
                    <span className="text-yellow-500">{format(currentDate, "dd MMMM", { locale: tr })}</span> 
                    <span className="text-text-primary/40 font-medium">Programı</span>
                  </h4>
                  <div className="space-y-4">
                    {getDayEvents(currentDate).length > 0 ? getDayEvents(currentDate).map(event => (
                      <div key={event.id} className="flex flex-col md:flex-row items-stretch md:items-center gap-4 bg-bg-primary border border-text-primary/10 p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                        <div className="bg-text-primary/5 rounded-lg p-3 text-center md:min-w-[100px]">
                            <span className="block text-2xl font-black">{format(parseISO(event.date), "HH:mm")}</span>
                            <span className="text-[10px] uppercase tracking-widest text-text-primary/60">{event.sport}</span>
                        </div>
                        <div className="flex-1">
                          <h5 className="font-bold text-lg mb-1">{event.title}</h5>
                          <div className="flex flex-wrap items-center gap-4 text-xs text-text-primary/60">
                            <span className="flex items-center gap-1"><MapPin size={14}/> {event.location}</span>
                            <span className="flex items-center gap-1"><Users size={14}/> {event.participants} Katılım</span>
                            {event.reward && <span className="flex items-center gap-1 text-yellow-600 dark:text-yellow-400 font-medium"><Trophy size={14}/> {event.reward}</span>}
                          </div>
                        </div>
                      </div>
                    )) : (
                      <div className="text-center py-12 text-text-primary/40 font-medium italic bg-bg-primary rounded-xl border border-text-primary/5">
                        Bugün için planlanmış etkinlik bulunmuyor.
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* YEARLY VIEW */}
              {view === 'yearly' && (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                   {monthsInYear.map(month => {
                     const mEvents = getMonthEvents(month);
                     const isCurrentMonth = isSameMonth(month, new Date());
                     return (
                       <div 
                        key={month.toString()} 
                        className={`p-4 rounded-xl border cursor-pointer transition-all hover:scale-105 ${isCurrentMonth ? 'border-yellow-400/50 bg-yellow-400/5' : 'border-text-primary/10 bg-black/5 dark:bg-white/5 hover:border-text-primary/30'}`}
                        onClick={() => {
                          setCurrentDate(month);
                          setView('monthly');
                        }}
                       >
                         <h5 className={`font-black text-sm uppercase tracking-widest mb-2 ${isCurrentMonth ? 'text-yellow-600 dark:text-yellow-400' : ''}`}>
                            {format(month, "MMMM", { locale: tr })}
                         </h5>
                         <div className="text-2xl font-black text-text-primary/80">
                           {mEvents.length} <span className="text-xs font-medium text-text-primary/40 uppercase tracking-widest">Etk.</span>
                         </div>
                       </div>
                     )
                   })}
                </div>
              )}

              {/* Upcoming Highlights (Only in monthly or yearly view to show global upcoming) */}
              {(view === 'monthly' || view === 'yearly') && (
                <div className="mt-8 pt-6 border-t border-text-primary/10">
                  <div className="flex justify-between items-end mb-4">
                     <h4 className="font-bold text-sm uppercase tracking-widest">Öne Çıkan Etkinlikler</h4>
                     <span className="text-[10px] text-text-primary/40 font-bold uppercase tracking-widest">{view === 'monthly' ? 'Bu Ay' : 'Bu Yıl'}</span>
                  </div>
                  <div className="space-y-3">
                    {(view === 'monthly' ? getMonthEvents(currentDate) : getYearEvents(currentDate)).slice(0, 3).map(event => (
                      <div key={event.id} className="flex items-center gap-4 bg-bg-primary border border-text-primary/5 p-3 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer group shadow-sm">
                        <div className="bg-yellow-400 text-black w-12 h-12 rounded-lg flex flex-col items-center justify-center font-black shrink-0 shadow-inner group-hover:scale-110 transition-transform">
                          <span className="text-sm leading-none mb-0.5">{format(parseISO(event.date), 'dd')}</span>
                          <span className="text-[10px] uppercase leading-none">{format(parseISO(event.date), 'MMM', { locale: tr })}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h5 className="font-bold truncate text-sm">{event.title}</h5>
                          <div className="flex items-center gap-3 text-[10px] text-text-primary/60 mt-1 flex-wrap">
                            <span className="flex items-center gap-1"><MapPin size={10}/> {event.location}</span>
                            <span className="flex items-center gap-1"><Users size={10}/> {event.participants}</span>
                          </div>
                        </div>
                        <Button size="sm" variant="ghost" className="shrink-0 group-hover:text-yellow-500 rounded-full h-8 w-8 p-0"><ChevronRight size={16} /></Button>
                      </div>
                    ))}
                    {(view === 'monthly' ? getMonthEvents(currentDate) : getYearEvents(currentDate)).length === 0 && (
                      <div className="text-center text-text-primary/40 py-4 italic text-xs bg-bg-primary rounded-lg border border-text-primary/5">
                        Gösterilecek etkinlik bulunmuyor.
                      </div>
                    )}
                  </div>
                </div>
              )}

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

