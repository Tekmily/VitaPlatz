/**
 * PURPOSE:
 * Seçilen bir tesisin (saha/kort) detaylarını, fotoğraflarını, değerlendirmelerini gösteren
 * ve rezervasyon (kiralama) işleminin yapıldığı tam ekran modal bileşeni.
 *
 * WHY:
 * Kullanıcıların tesis hakkında karar vermesi ve istedikleri tarih/saat için
 * rezervasyon yapabilmesi için gerekli tüm bilgileri ve adımları sunar.
 *
 * HOW:
 * - `court` prop'u ile tesis verisini alır.
 * - `mode` state'i ile "Detaylar" (details) ve "Rezervasyon" (booking) ekranları arasında geçiş yapar.
 * - Rezervasyon sürecinde tarih/saat seçimi, kadro (pozisyon) belirleme ve ödeme adımlarını yönetir.
 * - `processSecurePayment` servisi ile ödeme işlemini simüle eder ve `AppContext` üzerinden rezervasyonu kaydeder.
 *
 * CONTEXT:
 * `Courts` bileşeninden bir tesis kartına tıklandığında açılır.
 */
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";
import {
  X,
  Calendar,
  Clock,
  MapPin,
  CreditCard,
  CheckCircle2,
  User,
  Star,
  Heart,
  Share2,
  MessageSquare,
  Map,
  Navigation,
  ThumbsUp,
  Send,
  Info,
  Copy,
  Image as ImageIcon,
  Search,
  Users,
  Brain,
  Trophy,
  Mic,
  UserPlus,
  UserCheck,
  Crown,
  Play,
  Target,
  Shield,
  Sparkles,
} from "lucide-react";
import { useAppContext } from "@/context/AppContext";
import { Court, Booking } from "@/types";
import { formatCurrency, cn, formatNumber } from "@/lib/utils";
import { Button, Input, Avatar, ContentLoader } from "../ui/UI";
import { getImage, fetchImages } from "@/services/videoService";
import { LiveVoiceRoom } from "../MatchDetails/LiveVoiceRoom";

interface Review {
  id: string;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  date: string;
  likes: number;
}

interface CourtDetailsModalProps {
  court: Court;
  onClose: () => void;
  initialMode?: "details" | "booking" | "view";
}

const PositionButton: React.FC<{
  pos: string;
  status: "available" | "rented" | "pending" | "selected";
  onSelect: (pos: string) => void;
  selectedUser?: { name: string; avatar: string };
  isRecommended?: boolean;
}> = ({ pos, status, onSelect, selectedUser, isRecommended }) => {
  const { accentColor } = useAppContext();
  const isDisabled = status === "rented" || status === "pending";

  return (
    <div className="relative flex flex-col items-center gap-1">
      <button
        disabled={isDisabled}
        onClick={() => onSelect(pos)}
        className={cn(
          "w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-[9px] sm:text-[10px] font-black transition-all border-2 shadow-xl transform active:scale-95 relative",
          status === "rented" &&
            "bg-red-500/20 border-red-500/50 text-red-500 cursor-not-allowed",
          status === "pending" &&
            "bg-yellow-500/20 border-yellow-500/50 text-yellow-500 cursor-not-allowed animate-pulse",
          status === "selected" && "border-white text-black scale-110 z-10",
          status === "available" &&
            "bg-emerald-500/20 border-emerald-500/50 text-emerald-400 hover:bg-emerald-500/30 hover:scale-105",
          isRecommended &&
            status === "available" &&
            "ring-2 ring-lime-primary ring-offset-2 ring-offset-black",
        )}
        style={
          status === "selected"
            ? {
                backgroundColor: accentColor,
                boxShadow: `0 0 20px ${accentColor}66`,
              }
            : {}
        }
        title={pos}
      >
        {isRecommended && status === "available" && (
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute inset-0 rounded-full bg-lime-primary/20 pointer-events-none"
          />
        )}
        {selectedUser ? (
          <img
            src={selectedUser.avatar}
            alt={selectedUser.name}
            className="w-full h-full rounded-full object-cover"
          />
        ) : (
          pos.split("-")[0]
        )}
      </button>
      {selectedUser && (
        <span className="text-[8px] font-bold text-white bg-black/50 px-1 rounded truncate max-w-[40px]">
          {selectedUser.name.split(" ")[0]}
        </span>
      )}
    </div>
  );
};

const PositionPopover: React.FC<{
  pos: string;
  onClose: () => void;
  onSelect: (userId: string | null) => void;
  currentUser: any;
  currentSelection?: string;
  selectedPositions: { pos: string; userId: string }[];
}> = ({
  pos,
  onClose,
  onSelect,
  currentUser,
  currentSelection,
  selectedPositions,
}) => {
  const { accentColor, users } = useAppContext();
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState<"me" | "groups" | "friends">("me");

  const selectedUserIds = selectedPositions.map((p) => p.userId);

  const friends = (users || []).filter(
    (u) =>
      u.id !== currentUser?.id &&
      (u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.username.toLowerCase().includes(search.toLowerCase())) &&
      (!selectedUserIds.includes(u.id) || u.id === currentSelection),
  );
  const mateGroups = currentUser?.mateGroups || [];

  const getPositionSuitability = (user: any, pos: string) => {
    if (!user.scoutStats) return 0;
    const { pace, shooting, passing, dribbling, defending, physical } =
      user.scoutStats;

    // Basit bir eşleştirme mantığı
    if (pos.toLowerCase().includes("def") && (defending > 70 || physical > 70))
      return 1;
    if (pos.toLowerCase().includes("mid") && (passing > 70 || dribbling > 70))
      return 1;
    if (
      pos.toLowerCase().includes("for") ||
      (pos.toLowerCase().includes("stri") && (shooting > 70 || pace > 70))
    )
      return 1;

    return 0;
  };

  const sortedFriends = [...friends].sort((a, b) => {
    return getPositionSuitability(b, pos) - getPositionSuitability(a, pos);
  });

  return (
    <div className="fixed inset-0 z-[300] bg-black/40 backdrop-blur-sm overflow-y-auto px-4 py-8 flex flex-col items-center">
      <div className="flex-1 min-h-[2rem] w-full" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.8, y: 10 }}
        className="w-full max-w-[280px] bg-bg-primary backdrop-blur-2xl border border-text-primary/10 shadow-2xl overflow-hidden rounded-3xl !p-0 shrink-0 relative z-10"
      >
        <div className="p-3 border-b border-text-primary/10 flex items-center justify-between bg-text-primary/5">
          <div className="flex flex-col">
            <span
              className="text-[9px] font-black uppercase tracking-widest"
              style={{ color: accentColor }}
            >
              {pos} {currentSelection ? "DÜZENLE" : "SEÇİMİ"}
            </span>
            <span className="text-[7px] text-text-primary/50 font-bold uppercase">
              Oyuncu belirle
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-6 h-6 rounded-full bg-text-primary/10 flex items-center justify-center text-text-primary/60 hover:text-text-primary transition-colors hover:bg-text-primary/20"
          >
            <X size={14} />
          </button>
        </div>

        <div className="flex border-b border-text-primary/10 bg-text-primary/5">
          <button
            onClick={() => setTab("me")}
            className={cn(
              "flex-1 py-3 text-[9px] font-black uppercase tracking-widest transition-all",
              tab === "me"
                ? ""
                : "text-text-primary/50 hover:bg-text-primary/10",
            )}
            style={
              tab === "me"
                ? { color: accentColor, backgroundColor: `${accentColor}1a` }
                : {}
            }
          >
            Kendim
          </button>
          <button
            onClick={() => setTab("groups")}
            className={cn(
              "flex-1 py-3 text-[9px] font-black uppercase tracking-widest transition-all",
              tab === "groups"
                ? ""
                : "text-text-primary/50 hover:bg-text-primary/10",
            )}
            style={
              tab === "groups"
                ? { color: accentColor, backgroundColor: `${accentColor}1a` }
                : {}
            }
          >
            Gruplar
          </button>
          <button
            onClick={() => setTab("friends")}
            className={cn(
              "flex-1 py-3 text-[9px] font-black uppercase tracking-widest transition-all",
              tab === "friends"
                ? ""
                : "text-text-primary/50 hover:bg-text-primary/10",
            )}
            style={
              tab === "friends"
                ? { color: accentColor, backgroundColor: `${accentColor}1a` }
                : {}
            }
          >
            Arkadaşlar
          </button>
        </div>

        <div className="p-3 space-y-3">
          {currentSelection && (
            <Button
              variant="secondary"
              className="w-full py-1.5 bg-red-500/10 text-red-500 border-red-500/20 hover:bg-red-500/20 text-[9px] h-8 font-black uppercase tracking-widest shadow-none"
              onClick={() => onSelect(null)}
            >
              SEÇİMİ İPTAL ET
            </Button>
          )}

          {tab === "me" && (
            <button
              disabled={
                selectedUserIds.includes(currentUser?.id) &&
                currentSelection !== currentUser?.id
              }
              onClick={() => onSelect(currentUser?.id)}
              className={cn(
                "w-full flex items-center gap-2 p-2 rounded-xl bg-text-primary/5 hover:bg-text-primary/10 border border-text-primary/10 transition-all text-left group shadow-sm",
                selectedUserIds.includes(currentUser?.id) &&
                  currentSelection !== currentUser?.id &&
                  "opacity-50 grayscale cursor-not-allowed",
              )}
            >
              <img
                src={currentUser?.avatar}
                className="w-8 h-8 rounded-full border-2 transition-all"
                style={{ borderColor: `${accentColor}33` }}
              />
              <div>
                <div className="text-[10px] font-black text-text-primary uppercase tracking-tight">
                  Kendim İçin Seç
                </div>
                <div className="text-[7px] text-text-primary/50 uppercase font-black tracking-tighter">
                  Pozisyonu sen dolduracaksın
                </div>
              </div>
            </button>
          )}

          {(tab === "groups" || tab === "friends") && (
            <div className="relative">
              <Search
                size={12}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 text-text-primary/40"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Ara..."
                className="w-full bg-text-primary/5 border border-text-primary/10 rounded-lg py-2 pl-8 pr-2 text-[10px] text-text-primary outline-none transition-all placeholder:text-text-primary/40 font-bold focus:bg-text-primary/10"
                style={{ "--focus-border": accentColor } as any}
              />
            </div>
          )}

          <div className="max-h-56 overflow-y-auto no-scrollbar space-y-1 pr-1 pb-1">
            {tab === "friends" &&
              sortedFriends.map((friend) => {
                const isRecommended = getPositionSuitability(friend, pos) === 1;
                return (
                  <button
                    key={friend.id}
                    onClick={() => onSelect(friend.id)}
                    className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-text-primary/5 transition-all text-left border border-transparent hover:border-text-primary/10 group"
                  >
                    <div className="flex items-center gap-2">
                      <img
                        src={friend.avatar}
                        className="w-7 h-7 rounded-full border border-text-primary/10 group-hover:border-accent transition-all"
                        style={{ "--accent-color": accentColor } as any}
                      />
                      <div>
                        <div className="text-[10px] font-black text-text-primary uppercase tracking-tight">
                          {friend.name}
                        </div>
                        <div className="text-[7px] text-text-primary/50 font-black uppercase tracking-tighter">
                          @{friend.username}
                        </div>
                      </div>
                    </div>
                    {isRecommended && (
                      <div
                        className="text-[8px] font-black px-1.5 py-0.5 rounded uppercase"
                        style={{
                          backgroundColor: `${accentColor}26`,
                          color: accentColor,
                        }}
                      >
                        Önerilen
                      </div>
                    )}
                  </button>
                );
              })}

            {tab === "groups" &&
              mateGroups.map((group) => (
                <div key={group.id} className="space-y-1 pt-2 first:pt-0">
                  <div className="flex items-center justify-between px-1.5 mb-1">
                    <div className="text-[8px] font-black uppercase tracking-widest text-text-primary/60">
                      {group.name}
                    </div>
                    <button
                      onClick={() => onSelect(`group-${group.id}`)}
                      className="text-[7px] font-black uppercase bg-text-primary/5 px-2 py-1 rounded hover:bg-text-primary/10 transition-colors shadow-sm text-text-primary hover:text-text-primary"
                      style={{ color: accentColor }}
                    >
                      Grubu Doldur
                    </button>
                  </div>
                  {users
                    .filter((u) => group.userIds.includes(u.id))
                    .map((member) => {
                      const isAlreadySelected =
                        selectedUserIds.includes(member.id) &&
                        currentSelection !== member.id;
                      return (
                        <button
                          key={member.id}
                          disabled={isAlreadySelected}
                          onClick={() => onSelect(member.id)}
                          className={cn(
                            "w-full flex items-center gap-2 p-2 rounded-lg hover:bg-text-primary/5 transition-all text-left border border-transparent hover:border-text-primary/10 group",
                            isAlreadySelected &&
                              "opacity-50 grayscale cursor-not-allowed",
                          )}
                        >
                          <img
                            src={member.avatar}
                            className="w-6 h-6 rounded-full border border-text-primary/10 group-hover:border-accent transition-all"
                            style={{ "--accent-color": accentColor } as any}
                          />
                          <div className="text-[10px] font-black text-text-primary uppercase tracking-tight">
                            {member.name}
                          </div>
                        </button>
                      );
                    })}
                </div>
              ))}
          </div>
        </div>
      </motion.div>
      <div className="flex-1 w-full min-h-[2rem]" onClick={onClose} />
    </div>
  );
};

/**
 * PURPOSE:
 * Tesis detaylarını ve rezervasyon sürecini yöneten ana bileşen.
 *
 * HOW:
 * - `mode` state'i ile "Detaylar" (details) ve "Rezervasyon" (booking) ekranları arasında geçiş yapar.
 * - Rezervasyon sürecinde tarih/saat seçimi, kadro (pozisyon) belirleme ve ödeme adımlarını yönetir.
 * - `processSecurePayment` servisi ile ödeme işlemini simüle eder ve `AppContext` üzerinden rezervasyonu kaydeder.
 */
export const CourtDetailsModal: React.FC<CourtDetailsModalProps> = ({
  court,
  onClose,
  initialMode = "details",
}) => {
  const {
    bookCourt,
    bookMultiplePositions,
    currentUser,
    t,
    bookings,
    showToast,
    activeBookingId,
    setActiveBookingId,
    updateBooking,
    deductVtCoin,
    accentColor,
    setAccentColor,
    followCourt,
    unfollowCourt,
    users,
  } = useAppContext();

  // Dynamic Theme Integration
  useEffect(() => {
    const originalColor = accentColor;

    const getSportColor = (sport: string) => {
      switch (sport.toLowerCase()) {
        case "football":
        case "futsal":
          return "#5ca815"; // Green
        case "basketball":
          return "#f97316"; // Orange
        case "tennis":
          return "#eab308"; // Yellow
        case "padell":
        case "volleyball":
          return "#06b6d4"; // Cyan/Blue
        default:
          return "#5ca815";
      }
    };

    const newColor = getSportColor(court.sport);
    setAccentColor(newColor);

    return () => {
      // Revert back when modal closes
      setAccentColor(originalColor);
    };
  }, [court.sport, setAccentColor]);

  const [mode, setMode] = useState<"details" | "booking" | "invite" | "view">(
    initialMode === "view" ? "details" : initialMode,
  );

  const restrictedRoles = [
    "Commentator",
    "Journalist",
    "Photographer",
    "Referee",
    "Scout",
    "Doctor",
    "Physiotherapist",
    "Nutritionist",
  ];
  const canBook = !restrictedRoles.includes(currentUser?.appRole as string);

  const handleStartBooking = () => {
    if (!canBook) {
      showToast(
        `${currentUser?.appRole} rolündeyken saha kiralama işlemi yapamazsınız.`,
      );
      return;
    }
    setMode("booking");
  };
  const [activeTab, setActiveTab] = useState<
    "overview" | "reviews" | "gallery"
  >("overview");
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Real dates generation
  const getDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < 14; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      dates.push(d);
    }
    return dates;
  };
  const [availableDates] = useState(getDates());
  const [selectedDate, setSelectedDate] = useState<Date>(availableDates[0]);
  const [selectedTime, setSelectedTime] = useState<string>("10:00-11:00");
  const [selectedPositions, setSelectedPositions] = useState<
    { pos: string; userId: string; price: number }[]
  >([]);
  const [popoverPos, setPopoverPos] = useState<string | null>(null);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("tr-TR", {
      weekday: "short",
      day: "numeric",
      month: "short",
    });
  };

  const isDaySelected = (date: Date) => {
    return selectedDate.toDateString() === date.toDateString();
  };

  // Handle Change Position mode
  useEffect(() => {
    if (activeBookingId) {
      const booking = bookings.find((b) => b.id === activeBookingId);
      if (booking) {
        // Try to find matching date object
        const matchingDate =
          availableDates.find((d) => formatDate(d) === booking.date) ||
          availableDates[0];
        setSelectedDate(matchingDate);
        setSelectedTime(booking.time);
        setSelectedPositions([
          {
            pos: booking.position,
            userId: booking.userId,
            price: booking.price,
          },
        ]);
        setMode("booking");
        setStep(1); // Start at step 1 but with pre-filled values
      }
    }
  }, [activeBookingId, bookings, availableDates]);
  const [isFavorite, setIsFavorite] = useState(false);

  const [reviews, setReviews] = useState<Review[]>([]);
  useEffect(() => {
    // There is no backend for reviews yet. We will leave it empty. Let's add some empty states.
  }, [court.id]);
  const [newComment, setNewComment] = useState("");
  const [newRating, setNewRating] = useState(5);
  const [galleryImages, setGalleryImages] = useState<string[]>([]);
  const [isLoadingGallery, setIsLoadingGallery] = useState(false);
  const [showVoiceRoom, setShowVoiceRoom] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);

  useEffect(() => {
    if (activeTab === "gallery" && galleryImages.length === 0) {
      setIsLoadingGallery(true);
      fetchImages(`${court.sport} stadium court`, 6).then((images) => {
        setGalleryImages(images);
        setIsLoadingGallery(false);
      });
    }
  }, [activeTab, court.sport]);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const review: Review = {
      id: Math.random().toString(36).substr(2, 9),
      userName: currentUser?.name || "user",
      userAvatar: currentUser?.avatar || "",
      rating: newRating,
      comment: newComment,
      date: "Şimdi",
      likes: 0,
    };

    setReviews([review, ...reviews]);
    setNewComment("");
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: court.name,
          text: `${court.name} sahasına göz at!`,
          url: window.location.href,
        })
        .catch(() => {});
    } else {
      alert("Paylaşım linki kopyalandı!");
    }
  };

  const getPositionStatus = (
    pos: string,
  ): "available" | "rented" | "pending" | "selected" => {
    const data = court?.positions ? court.positions[pos] : null;
    const isRented = data ? !data.available : false;

    if (isRented) return "rented";
    if (selectedPositions.some((p) => p.pos === pos)) {
      return "selected";
    }
    if (popoverPos === pos) return "pending";
    return "available";
  };

  const dates = [
    "Today",
    "Tomorrow",
    "Wed, 12",
    "Thu, 13",
    "Fri, 14",
    "Sat, 15",
    "Sun, 16",
  ];
  const slotDuration = court.slotDuration || 60;
  const times = Array.from({ length: 24 }, (_, i) => {
    const startStr = `${i.toString().padStart(2, "0")}:00`;
    const endStr = `${((i + 1) % 24).toString().padStart(2, "0")}:00`;
    return `${startStr}-${endStr}`;
  });

  const isSlotRented = (date: Date, time: string) => {
    // Check real bookings only
    const dateStr = formatDate(date);
    return bookings.some(
      (b) =>
        b.courtId === court.id &&
        b.date === dateStr &&
        b.time === time &&
        (b.status === "confirmed" || b.status === "pending"),
    );
  };

  const isDateFullyRented = (date: Date) => {
    return times.every((t) => isSlotRented(date, t));
  };

  const handleConfirm = async () => {
    if (!selectedDate || !selectedTime || selectedPositions.length === 0)
      return;

    const dateStr = formatDate(selectedDate);

    // CRITICAL: Double Booking Validation
    const isDoubleBooked = bookings.some(
      (b) =>
        b.courtId === court.id &&
        b.date === dateStr &&
        b.time === selectedTime &&
        selectedPositions.some((p) => p.pos === b.position) &&
        (b.status === "confirmed" || b.status === "pending"),
    );

    if (isDoubleBooked) {
      showToast(
        "Maalesef seçtiğiniz pozisyonlardan biri az önce rezerve edildi.",
      );
      return;
    }

    if (activeBookingId) {
      // Change Position Mode
      const oldBooking = bookings.find((b) => b.id === activeBookingId);
      if (oldBooking) {
        const newPos = selectedPositions[0];
        const priceDiff = newPos.price - oldBooking.price;

        if (priceDiff > 0) {
          const success = await deductVtCoin(
            priceDiff,
            `Pozisyon değişikliği farkı: ${oldBooking.position} -> ${newPos.pos}`,
            "booking",
          );
          if (!success) return;
        } else if (priceDiff < 0) {
          showToast(`Fiyat farkı (${Math.abs(priceDiff)} VtC) iade edildi.`);
        }

        updateBooking(activeBookingId, {
          position: newPos.pos,
          price: newPos.price,
          time: selectedTime,
          date: dateStr,
        });
        setActiveBookingId(null);
      }
    } else {
      const newBookings: Booking[] = selectedPositions.map((p) => ({
        id: Math.random().toString(36).substr(2, 9),
        courtId: court.id,
        userId: p.userId,
        bookedByUserId: currentUser?.id || "",
        date: dateStr,
        time: selectedTime,
        position: p.pos,
        status: "confirmed",
        price: p.price,
        bookingCode: `PZ-${Math.floor(100000 + Math.random() * 900000)}`,
        createdAt: new Date().toISOString(),
      }));

      bookMultiplePositions(newBookings);
    }

    setStep(3);
  };

  const getTeamBalance = () => {
    let attack = 0;
    let defend = 0;

    selectedPositions.forEach((p) => {
      const user = users.find((u) => u.id === p.userId) || currentUser;
      if (user?.scoutStats) {
        attack +=
          user.scoutStats.shooting +
          user.scoutStats.pace +
          user.scoutStats.dribbling;
        defend +=
          user.scoutStats.defending +
          user.scoutStats.physical +
          user.scoutStats.passing;
      }
    });

    const total = attack + defend;
    if (total === 0) return 50;
    return (attack / total) * 100;
  };

  const getRadarData = () => {
    let stats = { Teknik: 0, Hız: 0, Şut: 0, Savunma: 0, Fizik: 0, Pas: 0 };
    let count = 0;

    selectedPositions.forEach((p) => {
      const user = users.find((u) => u.id === p.userId) || currentUser;
      if (user?.scoutStats) {
        stats.Şut += user.scoutStats.shooting;
        stats.Hız += user.scoutStats.pace;
        stats.Teknik += user.scoutStats.dribbling;
        stats.Savunma += user.scoutStats.defending;
        stats.Fizik += user.scoutStats.physical;
        stats.Pas += user.scoutStats.passing;
        count++;
      }
    });

    if (count === 0) {
      return [
        { subject: "SVT", A: 0, fullMark: 100 }, // Savunma Toplam
        { subject: "HIZ", A: 0, fullMark: 100 },
        { subject: "ŞUT", A: 0, fullMark: 100 },
        { subject: "TKN", A: 0, fullMark: 100 },
        { subject: "FZK", A: 0, fullMark: 100 },
        { subject: "PAS", A: 0, fullMark: 100 },
      ];
    }

    return [
      { subject: "SVT", A: Math.round(stats.Savunma / count), fullMark: 100 },
      { subject: "HIZ", A: Math.round(stats.Hız / count), fullMark: 100 },
      { subject: "ŞUT", A: Math.round(stats.Şut / count), fullMark: 100 },
      { subject: "TKN", A: Math.round(stats.Teknik / count), fullMark: 100 },
      { subject: "FZK", A: Math.round(stats.Fizik / count), fullMark: 100 },
      { subject: "PAS", A: Math.round(stats.Pas / count), fullMark: 100 },
    ];
  };

  const handleGroupSelect = (groupId: string) => {
    const group = currentUser.mateGroups?.find((g) => g.id === groupId);
    if (!group) return;

    const availablePositions = Object.keys(court.positions || {}).filter(
      (pos) =>
        !court.positions?.[pos]?.userId &&
        !selectedPositions.some((p) => p.pos === pos),
    );

    const membersToSelect = group.userIds.filter(
      (uid) => !selectedPositions.some((p) => p.userId === uid),
    );

    const newSelections: { pos: string; userId: string; price: number }[] = [];
    const price = court.pricePerPosition || court.price / court.maxPlayers;

    membersToSelect.forEach((uid, idx) => {
      if (availablePositions[idx]) {
        newSelections.push({
          pos: availablePositions[idx],
          userId: uid,
          price,
        });
      }
    });

    if (newSelections.length > 0) {
      setSelectedPositions((prev) => [...prev, ...newSelections]);
      showToast(`${newSelections.length} arkadaşınız kadroya eklendi.`);
    } else {
      showToast("Eklenecek yeni arkadaş veya boş pozisyon bulunamadı.");
    }
    setPopoverPos(null);
  };

  const handlePositionSelect = (userId: string | null) => {
    if (!popoverPos) return;
    const pos = popoverPos;

    if (userId === null) {
      setSelectedPositions((prev) => prev.filter((p) => p.pos !== pos));
      setPopoverPos(null);
      return;
    }

    // Check if it's a group ID
    if (userId.startsWith("group-")) {
      handleGroupSelect(userId.replace("group-", ""));
      return;
    }

    // Enforce single selection per user
    const alreadySelectedUser = selectedPositions.some(
      (p) => p.userId === userId && p.pos !== pos,
    );
    if (alreadySelectedUser) {
      const userName =
        userId === currentUser.id
          ? "Kendiniz"
          : users.find((u) => u.id === userId)?.name || "Bu kullanıcı";
      showToast(`${userName} için zaten bir pozisyon seçtiniz.`);
      return;
    }

    const price = court.pricePerPosition || court.price / court.maxPlayers;
    setSelectedPositions((prev) => {
      const filtered = prev.filter((p) => p.pos !== pos);
      return [...filtered, { pos, userId, price }];
    });
    setPopoverPos(null);
  };

  const renderPositionButton = (pos: string) => {
    const status = getPositionStatus(pos);
    const selected = selectedPositions.find((p) => p.pos === pos);
    const selectedUser = selected
      ? users.find((u) => u.id === selected.userId) || currentUser
      : undefined;

    // Position Recommendation Logic
    const isRecommended =
      status === "available" &&
      currentUser.sportRole &&
      (pos
        .toUpperCase()
        .includes(currentUser.sportRole.toUpperCase().substring(0, 2)) ||
        (currentUser.sportRole === "Forward" && pos === "ST-A") ||
        (currentUser.sportRole === "Midfielder" && pos === "CM-A") ||
        (currentUser.sportRole === "Defender" && pos === "CB-A") ||
        (currentUser.sportRole === "Goalkeeper" && pos === "GK-A"));

    return (
      <div className="relative">
        <PositionButton
          pos={pos}
          status={status}
          onSelect={(p) => setPopoverPos(p)}
          selectedUser={selectedUser}
          isRecommended={isRecommended}
        />
        {isRecommended && (
          <div className="absolute -top-2 -right-2 z-10 ring-2 ring-black bg-lime-primary text-black font-black text-[6px] px-1 py-0.5 rounded shadow-lg pointer-events-none uppercase tracking-tighter">
            ÖNERİ
          </div>
        )}
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="modal-overlay"
    >
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="modal-content max-w-lg bg-bg-sidebar"
      >
        <div className="p-5 sm:p-6 border-b border-white/5 flex items-center justify-between">
          <h2 className="text-base font-black tracking-tight uppercase italic">
            {mode === "details" ? "SAHA DETAYLARI" : "KİRALAMA İŞLEMİ"}
          </h2>
          <div className="flex items-center gap-2">
            {mode === "details" && (
              <>
                <button
                  onClick={() => {
                    const following = currentUser?.followedCourts?.includes(
                      court.id,
                    );
                    if (following) unfollowCourt(court.id);
                    else followCourt(court.id);
                  }}
                  className="px-3 h-8 rounded-lg flex items-center justify-center font-bold text-xs transition-all border"
                  style={{
                    backgroundColor: currentUser?.followedCourts?.includes(
                      court.id,
                    )
                      ? "transparent"
                      : accentColor,
                    color: currentUser?.followedCourts?.includes(court.id)
                      ? accentColor
                      : "black",
                    borderColor: accentColor,
                  }}
                >
                  {currentUser?.followedCourts?.includes(court.id)
                    ? <UserCheck size={16} />
                    : <UserPlus size={16} />}
                </button>
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className={cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center transition-all",
                    isFavorite
                      ? "bg-red-500/20 text-red-500"
                      : "bg-white/5 hover:bg-white/10 text-text-primary/60",
                  )}
                >
                  <Heart
                    size={16}
                    className={isFavorite ? "fill-red-500" : ""}
                  />
                </button>
                <button
                  onClick={handleShare}
                  className="w-8 h-8 bg-white/5 hover:bg-white/10 rounded-lg flex items-center justify-center transition-all text-text-primary/60"
                >
                  <Share2 size={16} />
                </button>
              </>
            )}
            <button
              onClick={onClose}
              className="w-8 h-8 bg-white/5 hover:bg-white/10 rounded-lg flex items-center justify-center transition-all"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="p-6 overflow-y-auto no-scrollbar">
          {/* Court Cover Photo */}
          <div className="relative mb-6 z-0">
            <img
              src={court.image}
              alt={court.name}
              className="w-full h-48 rounded-2xl object-cover border border-white/10"
            />

            {/* Image Overlay - User requested positioning in front */}
            <div className="absolute top-4 left-4 z-10 p-2 bg-black/50 rounded-full backdrop-blur-sm">
              <ImageIcon size={20} className="text-white" />
            </div>
          </div>

          {/* Court Header */}
          {/* User requested div background and text color styling */}
          <div
            className="flex gap-4 mb-6 p-4 rounded-xl"
            style={{ backgroundColor: `${accentColor}33` }}
          >
            <img
              src={court.image}
              alt={court.name}
              className="w-24 h-24 rounded-xl object-cover border border-white/10"
            />
            <div className="text-black/90">
              <h3 className="font-bold text-xl text-black">{court.name}</h3>
              <div className="flex items-center gap-1 text-black/70 text-sm mb-2">
                <MapPin size={14} /> {court.location}
              </div>
              <div className="flex items-center gap-2">
                <div
                  className="text-black px-2 py-0.5 rounded text-[10px] font-black"
                  style={{ backgroundColor: accentColor }}
                >
                  {court.sport.toUpperCase()}
                </div>
                <div className="flex items-center gap-1 text-black/80 text-xs font-bold">
                  <Star size={12} className="fill-yellow-600" /> {court.rating}
                </div>
              </div>
            </div>
          </div>

          {mode === "booking" && (
            <div className="flex items-center justify-center gap-2 mb-8 px-4">
              {[
                { id: 1, label: "Tarih & Saat" },
                { id: 2, label: "Kadro & Ödeme" },
                { id: 3, label: "Onay" },
              ].map((s, i) => (
                <React.Fragment key={s.id}>
                  <div className="flex items-center gap-2">
                    <div
                      className={cn(
                        "w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black transition-all",
                        step >= s.id
                          ? "bg-white text-black"
                          : "bg-white/10 text-white/40",
                      )}
                      style={
                        step >= s.id
                          ? { backgroundColor: accentColor, color: "black" }
                          : {}
                      }
                    >
                      {step > s.id ? <CheckCircle2 size={12} /> : s.id}
                    </div>
                    <span
                      className={cn(
                        "text-[9px] font-black uppercase tracking-widest hidden sm:block",
                        step >= s.id ? "text-white" : "text-white/20",
                      )}
                    >
                      {s.label}
                    </span>
                  </div>
                  {i < 2 && (
                    <div
                      className={cn(
                        "h-px w-8 transition-all",
                        step > s.id ? "" : "bg-white/10",
                      )}
                      style={
                        step > s.id ? { backgroundColor: accentColor } : {}
                      }
                    />
                  )}
                </React.Fragment>
              ))}
            </div>
          )}

          {mode === "details" ? (
            <div className="space-y-6">
              {/* Tabs */}
              <div className="flex border-b border-white/5">
                <button
                  onClick={() => setActiveTab("overview")}
                  className={cn(
                    "flex-1 py-3 text-xs font-black uppercase tracking-widest transition-all border-b-2",
                    activeTab === "overview"
                      ? ""
                      : "border-transparent text-text-primary/40",
                  )}
                  style={
                    activeTab === "overview"
                      ? { borderColor: accentColor, color: accentColor }
                      : {}
                  }
                >
                  Genel Bakış
                </button>
                <button
                  onClick={() => setActiveTab("reviews")}
                  className={cn(
                    "flex-1 py-3 text-xs font-black uppercase tracking-widest transition-all border-b-2",
                    activeTab === "reviews"
                      ? ""
                      : "border-transparent text-text-primary/40",
                  )}
                  style={
                    activeTab === "reviews"
                      ? { borderColor: accentColor, color: accentColor }
                      : {}
                  }
                >
                  Değerlendirmeler ({formatNumber(reviews.length)})
                </button>
                <button
                  onClick={() => setActiveTab("gallery")}
                  className={cn(
                    "flex-1 py-3 text-xs font-black uppercase tracking-widest transition-all border-b-2",
                    activeTab === "gallery"
                      ? ""
                      : "border-transparent text-text-primary/40",
                  )}
                  style={
                    activeTab === "gallery"
                      ? { borderColor: accentColor, color: accentColor }
                      : {}
                  }
                >
                  Galeri
                </button>
              </div>

              <AnimatePresence mode="wait">
                {activeTab === "overview" ? (
                  <motion.div
                    key="overview"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className="space-y-6"
                  >
                    <div className="space-y-2">
                      <h4 className="text-xs font-black text-text-primary/40 uppercase tracking-widest">
                        Açıklama
                      </h4>
                      <p className="text-sm text-text-primary/80 leading-relaxed">
                        {court.description ||
                          "Bu saha için henüz bir açıklama girilmemiş."}
                      </p>
                    </div>

                    {/* Court Conqueror Section */}
                    <div
                      className="logo-style-card p-4 relative overflow-hidden group"
                      style={{
                        backgroundColor: `${accentColor}0d`,
                        borderColor: `${accentColor}33`,
                      }}
                    >
                      <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Trophy size={64} style={{ color: accentColor }} />
                      </div>
                      <div className="relative z-10 flex items-center gap-4">
                        <div className="relative">
                          <Avatar
                            src="https://i.pravatar.cc/150?u=conqueror"
                            size="lg"
                            className="ring-4 shadow-lg"
                            style={
                              {
                                ringColor: accentColor,
                                boxShadow: `0 0 20px ${accentColor}66`,
                              } as any
                            }
                          />
                          <div
                            className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center border-2 border-bg-card shadow-lg"
                            style={{ backgroundColor: accentColor }}
                          >
                            <Trophy size={12} className="text-black" />
                          </div>
                        </div>
                        <div>
                          <div
                            className="text-[10px] font-black uppercase tracking-[0.2em] mb-1"
                            style={{ color: accentColor }}
                          >
                            Saha Fatihi
                          </div>
                          <div className="text-base font-black italic uppercase tracking-tight">
                            Mert Hakan
                          </div>
                          <div className="text-[10px] text-text-primary/40 font-bold uppercase tracking-widest">
                            {formatNumber(12)} Galibiyet • {formatNumber(24)}{" "}
                            Maç
                          </div>
                        </div>
                        <div className="ml-auto text-right">
                          <div className="text-[8px] font-black text-text-primary/40 uppercase tracking-widest mb-1">
                            Fatih İndirimi
                          </div>
                          <div
                            className="text-sm font-black"
                            style={{ color: accentColor }}
                          >
                            -%15 VtC
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="logo-style-item">
                        <div className="text-[10px] text-text-primary/40 uppercase font-black mb-1">
                          Kapasite
                        </div>
                        <div className="text-lg font-bold">
                          {court.maxPlayers} Kişi
                        </div>
                      </div>
                      <div className="logo-style-item">
                        <div className="text-[10px] text-text-primary/40 uppercase font-black mb-1">
                          Doluluk
                        </div>
                        <div
                          className="text-lg font-bold"
                          style={{ color: accentColor }}
                        >
                          %{court.occupancy}
                        </div>
                      </div>
                    </div>

                    {/* Locker Room Feature Implementation */}
                    {(() => {
                      const courtPositions = Object.values(
                        court.positions || {},
                      ) as any[];
                      const isCourtFull =
                        courtPositions.length > 0 &&
                        courtPositions.every((p) => !p.available);
                      const userHasPosition =
                        courtPositions.some(
                          (p) => p.userId === currentUser.id,
                        ) ||
                        bookings.some(
                          (b) =>
                            b.courtId === court.id &&
                            b.userId === currentUser.id,
                        );

                      return (
                        <div
                          className={cn(
                            "central-card !p-5 border-2 transition-all duration-500",
                            isCourtFull
                              ? "border-blue-500/50 bg-blue-500/10 shadow-[0_0_20px_rgba(59,130,246,0.2)]"
                              : "border-slate-500/10 bg-slate-500/5 opacity-60 grayscale",
                          )}
                        >
                          <div className="flex items-start gap-4">
                            <div
                              className={cn(
                                "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-colors",
                                isCourtFull
                                  ? "bg-blue-500/20 text-blue-500 animate-pulse"
                                  : "bg-slate-500/20 text-slate-400",
                              )}
                            >
                              <Mic size={24} />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <h3
                                  className={cn(
                                    "font-bold text-lg",
                                    isCourtFull
                                      ? "text-blue-500"
                                      : "text-slate-400",
                                  )}
                                >
                                  Soyunma Odası
                                </h3>
                                {isCourtFull ? (
                                  <span className="text-[10px] font-black bg-blue-500 text-white px-2 py-0.5 rounded uppercase tracking-widest animate-bounce">
                                    AKTİF
                                  </span>
                                ) : (
                                  <span className="text-[10px] font-black bg-slate-500/20 text-slate-400 px-2 py-0.5 rounded uppercase tracking-widest italic">
                                    KADRO BEKLENİYOR
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-text-primary/60 mt-1 mb-4">
                                {isCourtFull
                                  ? userHasPosition
                                    ? "Tüm kadro doldu! Odadaki arkadaşlarını duyabiliyorsun. Hemen katıl ve taktikleri belirle."
                                    : "Bu saha tam kapasite dolu. Sadece kadrodaki oyuncular odaya giriş yapabilir."
                                  : "Soyunma odası sesli kanalı tüm pozisyonlar kiralandığında otomatik olarak aktifleşecektir."}
                              </p>
                              <Button
                                variant={
                                  isCourtFull && userHasPosition
                                    ? "primary"
                                    : "secondary"
                                }
                                disabled={!isCourtFull || !userHasPosition}
                                className={cn(
                                  "w-full font-black uppercase tracking-widest text-xs h-12 py-0 transition-all",
                                  isCourtFull && userHasPosition
                                    ? "bg-blue-500 hover:bg-blue-600 text-white shadow-lg"
                                    : "bg-white/5 text-white/20",
                                )}
                                onClick={() => setShowVoiceRoom(true)}
                              >
                                {isCourtFull
                                  ? userHasPosition
                                    ? "ODAYA GİRİŞ YAP"
                                    : "ERİŞİM YOK"
                                  : "KADRO DOLUNCA AÇILACAK"}
                              </Button>
                            </div>
                          </div>
                        </div>
                      );
                    })()}

                    <div className="space-y-3">
                      <h4 className="text-xs font-black text-text-primary/40 uppercase tracking-widest">
                        Özellikler
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {[
                          "Aydınlatma",
                          "Otopark",
                          "Kafeterya",
                          "Soyunma Odası",
                          "Duş",
                          "Wi-Fi",
                        ].map((feature) => (
                          <div
                            key={feature}
                            className="px-3 py-1.5 bg-white/5 rounded-lg border border-white/5 text-xs font-medium"
                          >
                            {feature}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="text-xs font-black text-text-primary/40 uppercase tracking-widest">
                        Konum
                      </h4>
                      <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 group">
                        <img
                          src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=800&q=80"
                          alt="Map"
                          className="w-full h-full object-cover opacity-50 grayscale group-hover:grayscale-0 transition-all duration-500"
                        />
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40">
                          <MapPin
                            size={32}
                            className="mb-2 animate-bounce"
                            style={{ color: accentColor }}
                          />
                          <span className="text-xs font-bold text-white mb-4">
                            {court.location}
                          </span>
                          <Button
                            variant="secondary"
                            className="px-4 py-2 text-[10px] flex items-center gap-2"
                          >
                            <Navigation size={12} /> YOL TARİFİ AL
                          </Button>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/5 flex flex-col gap-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-[10px] text-text-primary/40 uppercase font-black">
                            Saatlik Ücret
                          </div>
                          <div
                            className="text-2xl font-display"
                            style={{ color: accentColor }}
                          >
                            {court.price} {court.currency}
                          </div>
                        </div>
                        <Button
                          className="px-8 py-4"
                          onClick={() => handleStartBooking()}
                        >
                          HEMEN KİRALA
                        </Button>
                      </div>

                      {(() => {
                        const positions = Object.values(
                          court.positions || {},
                        ) as { available: boolean }[];
                        const hasAvailable = positions.some((p) => p.available);
                        const hasTaken = positions.some((p) => !p.available);
                        const hasMissingPlayers = hasAvailable && hasTaken;

                        if (hasMissingPlayers) {
                          return (
                            <Button
                              variant="secondary"
                              className="w-full py-4 bg-red-500/10 text-red-500 border-red-500/20 hover:bg-red-500/20 flex items-center justify-center gap-2"
                              onClick={() => setMode("invite")}
                            >
                              <User size={18} />
                              Saha Arkadaşı Bul / Davet Et
                            </Button>
                          );
                        }
                        return null;
                      })()}
                    </div>
                  </motion.div>
                ) : activeTab === "gallery" ? (
                  <motion.div
                    key="gallery"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="space-y-4"
                  >
                    {isLoadingGallery ? (
                      <div className="flex flex-col items-center justify-center py-6 w-full">
                        <ContentLoader type="photo" className="h-[300px]" />
                      </div>
                    ) : galleryImages.length > 0 ? (
                      <div className="grid grid-cols-2 gap-2">
                        {galleryImages.map((img, idx) => (
                          <div
                            key={idx}
                            className="aspect-square cut-corner-sm overflow-hidden border border-white/10 group relative"
                          >
                            <img
                              src={img}
                              alt={`Gallery ${idx}`}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                              <ImageIcon size={24} className="text-white" />
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12 text-text-primary/40">
                        <ImageIcon
                          size={32}
                          className="mx-auto mb-2 opacity-50"
                        />
                        <p className="text-sm">
                          Bu saha için fotoğraf bulunamadı.
                        </p>
                      </div>
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    key="reviews"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="space-y-6"
                  >
                    {/* Rating Summary */}
                    <div className="bg-white/5 p-6 rounded-3xl border border-white/5 flex items-center justify-between">
                      <div className="text-center">
                        <div
                          className="text-4xl font-black"
                          style={{ color: accentColor }}
                        >
                          {court.rating}
                        </div>
                        <div className="flex gap-0.5 justify-center my-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              size={12}
                              className={cn(
                                i < Math.floor(court.rating)
                                  ? "fill-yellow-400 text-yellow-400"
                                  : "text-white/10",
                              )}
                            />
                          ))}
                        </div>
                        <div className="text-[10px] text-text-primary/40 uppercase font-black">
                          {formatNumber(reviews.length)} Yorum
                        </div>
                      </div>
                      <div className="flex-1 max-w-[180px] space-y-2">
                        {[
                          { label: "Zemin", val: 95 },
                          { label: "Işık", val: 88 },
                          { label: "Hizmet", val: 92 },
                        ].map((stat) => (
                          <div key={stat.label} className="space-y-1">
                            <div className="flex justify-between text-[8px] uppercase font-black text-text-primary/40">
                              <span>{stat.label}</span>
                              <span>%{stat.val}</span>
                            </div>
                            <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${stat.val}%` }}
                                className="h-full"
                                style={{ backgroundColor: accentColor }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Add Review Form */}
                    <form onSubmit={handleAddReview} className="space-y-3">
                      <div className="flex items-center justify-between px-1">
                        <h4 className="text-[10px] font-black text-text-primary/40 uppercase tracking-widest">
                          Yorum Yap
                        </h4>
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setNewRating(star)}
                              className="transition-transform active:scale-125"
                            >
                              <Star
                                size={16}
                                className={cn(
                                  star <= newRating
                                    ? "fill-yellow-400 text-yellow-400"
                                    : "text-white/10",
                                )}
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="relative">
                        <textarea
                          value={newComment}
                          onChange={(e) => setNewComment(e.target.value)}
                          placeholder="Deneyiminizi paylaşın..."
                          className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-sm min-h-[100px] outline-none transition-all resize-none"
                          style={{ "--focus-border": accentColor } as any}
                        />
                        <button
                          type="submit"
                          disabled={!newComment.trim()}
                          className="absolute bottom-3 right-3 w-10 h-10 text-black rounded-xl flex items-center justify-center disabled:opacity-50 disabled:grayscale transition-all hover:scale-105 active:scale-95"
                          style={{ backgroundColor: accentColor }}
                        >
                          <Send size={18} />
                        </button>
                      </div>
                    </form>

                    {/* Review List */}
                    <div className="space-y-4">
                      {reviews.map((review) => (
                        <div
                          key={review.id}
                          className="logo-style-item space-y-3"
                        >
                          <div className="flex justify-between items-start">
                            <div className="flex items-center gap-3">
                              <img
                                src={review.userAvatar}
                                alt={review.userName}
                                className="w-10 h-10 rounded-full border border-white/10"
                              />
                              <div>
                                <div className="text-xs font-bold">
                                  {review.userName}
                                </div>
                                <div className="text-[10px] text-text-primary/40">
                                  {review.date}
                                </div>
                              </div>
                            </div>
                            <div className="flex gap-0.5">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={`${review.id}-${i}`}
                                  size={10}
                                  className={cn(
                                    i < review.rating
                                      ? "fill-yellow-400 text-yellow-400"
                                      : "text-white/10",
                                  )}
                                />
                              ))}
                            </div>
                          </div>
                          <p className="text-xs text-text-primary/80 leading-relaxed italic">
                            "{review.comment}"
                          </p>
                          <div className="flex items-center gap-4 pt-2 border-t border-white/5">
                            <button
                              className="flex items-center gap-1.5 text-[10px] font-bold text-text-primary/40 transition-colors hover:text-accent"
                              style={{ "--accent-color": accentColor } as any}
                            >
                              <ThumbsUp size={12} />{" "}
                              {formatNumber(review.likes)}
                            </button>
                            <button
                              className="flex items-center gap-1.5 text-[10px] font-bold text-text-primary/40 transition-colors hover:text-accent"
                              style={{ "--accent-color": accentColor } as any}
                            >
                              <MessageSquare size={12} /> Yanıtla
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : mode === "booking" ? (
            <div className="space-y-6">
              {/* Steps */}
              {step === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-8"
                >
                  {/* Calendar Improvement */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between px-1">
                      <h4 className="font-black text-xs uppercase tracking-[0.2em] text-text-primary/40 flex items-center gap-2">
                        <Calendar size={14} style={{ color: accentColor }} />{" "}
                        Tarih Seçimi
                      </h4>
                      <span className="text-[10px] font-bold text-text-primary/60">
                        {formatDate(selectedDate)}
                      </span>
                    </div>
                    <div className="flex gap-2 overflow-x-auto no-scrollbar pb-4 -mx-6 px-6">
                      {availableDates.map((d) => {
                        const isFull = isDateFullyRented(d);
                        const isSelected = isDaySelected(d);
                        const isToday =
                          d.toDateString() === new Date().toDateString();

                        return (
                          <button
                            key={d.toISOString()}
                            disabled={isFull}
                            onClick={() => setSelectedDate(d)}
                            className={cn(
                              "flex flex-col items-center min-w-[70px] p-3 rounded-2xl transition-all border-2 relative group",
                              isFull
                                ? "bg-red-500/5 border-red-500/20 text-red-500/40 cursor-not-allowed grayscale"
                                : isSelected
                                  ? "bg-white border-white text-black shadow-xl scale-105 z-10"
                                  : "bg-white/5 border-white/5 text-white/60 hover:bg-white/10 hover:border-white/10",
                            )}
                            style={
                              isSelected
                                ? {
                                    backgroundColor: accentColor,
                                    borderColor: accentColor,
                                  }
                                : {}
                            }
                          >
                            <span className="text-[9px] font-black uppercase tracking-widest opacity-60">
                              {d.toLocaleDateString("tr-TR", {
                                weekday: "short",
                              })}
                            </span>
                            <span className="text-xl font-black mt-1">
                              {d.getDate()}
                            </span>
                            <span className="text-[8px] font-bold uppercase mt-1 opacity-60">
                              {d.toLocaleDateString("tr-TR", {
                                month: "short",
                              })}
                            </span>

                            {isToday && !isSelected && (
                              <div
                                className="absolute -top-1 -right-1 w-2 h-2 rounded-full"
                                style={{ backgroundColor: accentColor }}
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Time Slot Improvement */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between px-1">
                      <h4 className="font-black text-xs uppercase tracking-[0.2em] text-text-primary/40 flex items-center gap-2">
                        <Clock size={14} style={{ color: accentColor }} /> Saat
                        Dilimi
                      </h4>
                      <span className="text-[10px] font-bold text-text-primary/60">
                        {selectedTime}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 bg-white/5 p-4 rounded-[32px] border border-white/5">
                      {times.map((t, idx) => {
                        const isRented = isSlotRented(selectedDate, t);
                        const isSelected = selectedTime === t;
                        const [start] = t.split("-");

                        return (
                          <button
                            key={t}
                            disabled={isRented}
                            onClick={() => setSelectedTime(t)}
                            className={cn(
                              "relative py-3 rounded-2xl flex flex-col items-center justify-center transition-all border shadow-sm group",
                              isRented
                                ? "bg-red-500/10 border-red-500/20 text-red-500/40 cursor-not-allowed"
                                : isSelected
                                  ? "text-black shadow-lg scale-105"
                                  : "bg-white/5 border-white/5 text-white/80 hover:bg-white/10",
                            )}
                            style={
                              isSelected
                                ? {
                                    backgroundColor: accentColor,
                                    borderColor: accentColor,
                                  }
                                : {}
                            }
                          >
                            <span className="text-xs font-black italic">
                              {start}
                            </span>
                            <div
                              className={cn(
                                "text-[8px] font-bold uppercase mt-0.5",
                                isSelected ? "text-black/60" : "text-white/30",
                              )}
                            >
                              {isRented ? "DOLU" : "SEÇ"}
                            </div>

                            {isSelected && (
                              <motion.div
                                layoutId="time-check"
                                className="absolute -top-1 -right-1 bg-black text-white w-4 h-4 rounded-full flex items-center justify-center border-2"
                                style={{ borderColor: accentColor }}
                              >
                                <CheckCircle2 size={10} />
                              </motion.div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Player Selection CTA */}
                  <div className="central-card p-4 bg-white/5 border-dashed space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Users size={16} style={{ color: accentColor }} />
                        <span className="text-[10px] font-black uppercase tracking-widest">
                          Seçilen Oyuncular
                        </span>
                      </div>
                      <span
                        className="text-xs font-black"
                        style={{ color: accentColor }}
                      >
                        {selectedPositions.length} / {court.maxPlayers}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {selectedPositions.length > 0 ? (
                        selectedPositions.map((p) => {
                          const user =
                            (users || []).find((u) => u.id === p.userId) ||
                            currentUser;
                          return (
                            <div
                              key={p.pos}
                              className="bg-white/10 px-2 py-1 rounded-lg flex items-center gap-1.5 border border-white/10"
                            >
                              <img
                                src={user?.avatar}
                                className="w-4 h-4 rounded-full"
                              />
                              <span className="text-[9px] font-bold uppercase">
                                {p.pos}
                              </span>
                            </div>
                          );
                        })
                      ) : (
                        <div className="text-[10px] text-text-primary/40 italic">
                          Henüz pozisyon seçilmedi
                        </div>
                      )}
                    </div>
                  </div>

                  {court.positions && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-black text-text-primary/40 uppercase tracking-widest">
                          Saha Yerleşimi
                        </h4>
                        <div className="flex items-center gap-2">
                          <div className="px-2 py-0.5 rounded text-[8px] font-black bg-white/10 text-white/60">
                            ETKİLEŞİMLİ
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="flex justify-between items-center bg-white/5 border border-white/10 p-3 rounded-2xl">
                          <div>
                            <div className="text-[10px] font-black uppercase tracking-widest text-text-primary/40">
                              Takım Dengesi
                            </div>
                            <div
                              className="text-xs font-black italic tracking-wider mt-0.5"
                              style={{ color: accentColor }}
                            >
                              {Math.round(getTeamBalance())}% Ofansif
                            </div>
                          </div>

                          <div className="w-[120px] h-[90px]">
                            <ResponsiveContainer width="100%" height="100%">
                              <RadarChart
                                cx="50%"
                                cy="50%"
                                outerRadius="70%"
                                data={getRadarData()}
                              >
                                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                                <PolarAngleAxis
                                  dataKey="subject"
                                  tick={{
                                    fill: "rgba(255,255,255,0.4)",
                                    fontSize: 7,
                                    fontWeight: 900,
                                  }}
                                />
                                <PolarRadiusAxis
                                  angle={30}
                                  domain={[0, 100]}
                                  tick={false}
                                  axisLine={false}
                                />
                                <Radar
                                  name="Takım"
                                  dataKey="A"
                                  stroke={accentColor}
                                  fill={accentColor}
                                  fillOpacity={0.3}
                                />
                              </RadarChart>
                            </ResponsiveContainer>
                          </div>
                        </div>
                      </div>

                      <motion.div
                        animate={{ scale: popoverPos ? 1.05 : 1 }}
                        className={cn(
                          "relative rounded-3xl border-4 border-white/5 shadow-2xl transition-all duration-500",
                          popoverPos && "z-50",
                        )}
                      >
                        {court.sport === "Football" ||
                        court.sport === "Amateur Football" ||
                        court.sport === "American Football" ||
                        court.sport === "Rugby" ||
                        court.sport === "Handball" ||
                        court.sport === "Hockey" ? (
                          <div
                            className={cn(
                              "aspect-[2/3] relative p-4 rounded-[32px] border-4 border-white/10 overflow-visible transition-colors duration-500",
                              court.sport === "Handball"
                                ? "bg-blue-900/40"
                                : court.sport === "Hockey"
                                  ? "bg-emerald-900/40"
                                  : "bg-emerald-600/20",
                            )}
                          >
                            {/* Pitch lines */}
                            <div className="absolute inset-4 border-2 border-white/20 pointer-events-none rounded-[20px]" />
                            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-white/20 -translate-y-1/2 pointer-events-none" />
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 border-2 border-white/20 rounded-full pointer-events-none" />

                            {/* Chemistry Lines Prototype */}
                            {selectedPositions.length > 1 && (
                              <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30">
                                <filter id="glow">
                                  <feGaussianBlur
                                    stdDeviation="2"
                                    result="coloredBlur"
                                  />
                                  <feMerge>
                                    <feMergeNode in="coloredBlur" />
                                    <feMergeNode in="SourceGraphic" />
                                  </feMerge>
                                </filter>
                                <line
                                  x1="50%"
                                  y1="20%"
                                  x2="50%"
                                  y2="80%"
                                  stroke={accentColor}
                                  strokeWidth="2"
                                  filter="url(#glow)"
                                  strokeDasharray="5,5"
                                />
                              </svg>
                            )}

                            <div className="relative h-full flex flex-col justify-between py-2">
                              <div className="flex flex-col gap-6">
                                <div className="flex justify-center">
                                  {renderPositionButton("GK-A")}
                                </div>
                                <div className="flex justify-around">
                                  {renderPositionButton("LB-A")}
                                  {renderPositionButton("CB-A")}
                                  {renderPositionButton("RB-A")}
                                </div>
                                <div className="flex justify-around">
                                  {renderPositionButton("CM-A")}
                                  {renderPositionButton("CDM-A")}
                                </div>
                                <div className="flex justify-center">
                                  {renderPositionButton("ST-A")}
                                </div>
                              </div>
                              <div className="flex flex-col gap-6">
                                <div className="flex justify-center">
                                  {renderPositionButton("GK-B")}
                                </div>
                                <div className="flex justify-around">
                                  {renderPositionButton("LB-B")}
                                  {renderPositionButton("CB-B")}
                                  {renderPositionButton("RB-B")}
                                </div>
                                <div className="flex justify-around">
                                  {renderPositionButton("CM-B")}
                                  {renderPositionButton("RW-B")}
                                </div>
                                <div className="flex justify-center">
                                  {renderPositionButton("ST-B")}
                                </div>
                              </div>
                            </div>
                          </div>
                        ) : (court.sport as string) === "Fitness" ? (
                          <div className="logo-style-item !bg-white/5 border-dashed space-y-4 py-8">
                            <div className="text-[10px] font-black uppercase text-center tracking-widest text-text-primary/40">
                              Antrenman İstasyonları
                            </div>
                            <div className="grid grid-cols-2 gap-8 px-4">
                              {[
                                "Kardio-1",
                                "Ağırlık-1",
                                "Yoga-Mat",
                                "Serbest-Alan",
                                "Fonksiyonel",
                                "Bench",
                              ].map((station) => (
                                <div
                                  key={station}
                                  className="flex flex-col items-center gap-2 group"
                                >
                                  <div className="text-[8px] font-black uppercase opacity-40 group-hover:opacity-100 transition-opacity">
                                    {station}
                                  </div>
                                  {renderPositionButton(station)}
                                </div>
                              ))}
                            </div>
                          </div>
                        ) : (court.sport as string) === "Cricket" ? (
                          <div
                            className={cn(
                              "aspect-square bg-emerald-600/10 relative p-4 rounded-full border-8 border-white/10 overflow-visible",
                            )}
                          >
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-48 bg-[#d97706]/20 border-2 border-white/20 rounded-sm" />
                            <div className="relative h-full flex flex-col justify-around items-center">
                              {renderPositionButton("WK")}
                              <div className="flex justify-around w-full">
                                {renderPositionButton("SL")}
                                {renderPositionButton("GU")}
                              </div>
                              <div className="flex justify-around w-full">
                                {renderPositionButton("CO")}
                                {renderPositionButton("MI")}
                              </div>
                              {renderPositionButton("BO")}
                            </div>
                          </div>
                        ) : court.sport === "Boxing" ||
                          court.sport === "MMA" ||
                          (court.sport as string) === "Wrestling" ? (
                          <div className="aspect-square bg-red-950/20 relative p-8 border-8 border-white/10 rounded-2xl overflow-visible">
                            <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
                              <div className="w-3/4 h-3/4 border-4 border-white rotate-45" />
                            </div>
                            <div className="relative h-full flex items-center justify-around">
                              <div className="flex flex-col items-center gap-2">
                                <span className="text-[9px] font-black text-red-500 uppercase italic">
                                  Kırmızı
                                </span>
                                {renderPositionButton("RED")}
                              </div>
                              <div className="text-white/20 font-black text-4xl italic tracking-tighter">
                                VS
                              </div>
                              <div className="flex flex-col items-center gap-2">
                                <span className="text-[9px] font-black text-blue-500 uppercase italic">
                                  Mavi
                                </span>
                                {renderPositionButton("BLUE")}
                              </div>
                            </div>
                          </div>
                        ) : court.sport === "Tennis" ||
                          court.sport === "Club Tennis" ||
                          court.sport === "Padel" ? (
                          <div
                            className={cn(
                              "aspect-[3/2] relative p-4 rounded-[22px]",
                              !popoverPos && "overflow-hidden",
                              court.sport === "Padel"
                                ? "bg-[#1e3a8a]"
                                : "bg-[#2c5e8b]",
                            )}
                          >
                            <div className="absolute inset-4 border-2 border-white/40 pointer-events-none" />
                            <div className="absolute inset-y-4 left-1/2 w-0.5 bg-white/40 -translate-x-1/2 pointer-events-none" />
                            <div className="absolute inset-x-4 top-1/2 h-0.5 bg-white/40 -translate-y-1/2 pointer-events-none" />
                            <div className="absolute inset-y-4 left-[20%] w-0.5 bg-white/20 pointer-events-none" />
                            <div className="absolute inset-y-4 right-[20%] w-0.5 bg-white/20 pointer-events-none" />

                            <div className="relative h-full grid grid-cols-2 gap-8 px-8">
                              <div className="flex flex-col justify-around items-center">
                                {renderPositionButton("P1-A")}
                                {renderPositionButton("P2-A")}
                              </div>
                              <div className="flex flex-col justify-around items-center">
                                {renderPositionButton("P1-B")}
                                {renderPositionButton("P2-B")}
                              </div>
                            </div>
                          </div>
                        ) : court.sport === "Basketball" ||
                          court.sport === "Street Basketball" ? (
                          <div
                            className={cn(
                              "aspect-[3/2] bg-[#8b4513] relative p-4 rounded-[22px]",
                              !popoverPos && "overflow-hidden",
                            )}
                          >
                            <div className="absolute inset-4 border-2 border-white/30 pointer-events-none" />
                            <div className="absolute inset-y-4 left-1/2 w-0.5 bg-white/30 -translate-x-1/2 pointer-events-none" />
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 border-2 border-white/30 rounded-full pointer-events-none" />
                            <div className="absolute top-4 left-0 w-24 h-40 border-2 border-white/30 rounded-r-full -translate-x-1/2 pointer-events-none" />
                            <div className="absolute top-4 right-0 w-24 h-40 border-2 border-white/30 rounded-l-full translate-x-1/2 pointer-events-none" />

                            <div className="relative h-full grid grid-cols-2 gap-8 px-4">
                              <div className="flex flex-col justify-around items-center">
                                {renderPositionButton("PG-A")}
                                {renderPositionButton("SG-A")}
                                {renderPositionButton("PF-A")}
                              </div>
                              <div className="flex flex-col justify-around items-center">
                                {renderPositionButton("PG-B")}
                                {renderPositionButton("SG-B")}
                                {renderPositionButton("PF-B")}
                              </div>
                            </div>
                          </div>
                        ) : court.sport === "Volleyball" ||
                          court.sport === "Beach Volleyball" ? (
                          <div
                            className={cn(
                              "aspect-[3/2] bg-[#d97706] relative p-4 rounded-[22px]",
                              !popoverPos && "overflow-hidden",
                            )}
                          >
                            <div className="absolute inset-4 border-2 border-white/40 pointer-events-none" />
                            <div className="absolute inset-y-4 left-1/2 w-1 bg-white/60 -translate-x-1/2 pointer-events-none shadow-[0_0_10px_rgba(255,255,255,0.5)]" />
                            <div className="absolute inset-x-4 top-1/2 h-0.5 bg-white/20 -translate-y-1/2 pointer-events-none" />

                            <div className="relative h-full grid grid-cols-2 gap-8 px-4">
                              <div className="grid grid-cols-2 gap-2 items-center">
                                {renderPositionButton("LF-A")}
                                {renderPositionButton("MF-A")}
                                {renderPositionButton("LB-A")}
                                {renderPositionButton("MB-A")}
                              </div>
                              <div className="grid grid-cols-2 gap-2 items-center">
                                {renderPositionButton("LF-B")}
                                {renderPositionButton("MF-B")}
                                {renderPositionButton("LB-B")}
                                {renderPositionButton("MB-B")}
                              </div>
                            </div>
                          </div>
                        ) : (court.sport as string) === "Boxing" ||
                          (court.sport as string) === "MMA" ? (
                          <div className="aspect-square bg-[#7f1d1d] relative p-8">
                            <div className="absolute inset-4 border-4 border-white/40 pointer-events-none" />
                            <div className="absolute top-4 left-4 w-4 h-4 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
                            <div className="absolute top-4 right-4 w-4 h-4 bg-white rounded-full translate-x-1/2 -translate-y-1/2" />
                            <div className="absolute bottom-4 left-4 w-4 h-4 bg-white rounded-full -translate-x-1/2 translate-y-1/2" />
                            <div className="absolute bottom-4 right-4 w-4 h-4 bg-white rounded-full translate-x-1/2 translate-y-1/2" />

                            <div className="relative h-full flex items-center justify-around">
                              {renderPositionButton("RED")}
                              <div className="text-white/20 font-display text-4xl italic">
                                VS
                              </div>
                              {renderPositionButton("BLUE")}
                            </div>
                          </div>
                        ) : court.sport === "Table Tennis" ||
                          court.sport === "Club Table Tennis" ? (
                          <div className="aspect-[3/2] bg-[#065f46] relative p-4">
                            <div className="absolute inset-4 border-2 border-white/60 pointer-events-none" />
                            <div className="absolute inset-y-4 left-1/2 w-0.5 bg-white/60 -translate-x-1/2 pointer-events-none" />
                            <div className="absolute inset-x-4 top-1/2 h-0.5 bg-white/20 -translate-y-1/2 pointer-events-none" />

                            <div className="relative h-full flex items-center justify-around">
                              {renderPositionButton("P1")}
                              {renderPositionButton("P2")}
                            </div>
                          </div>
                        ) : court.sport === "Badminton" ||
                          court.sport === "Club Badminton" ? (
                          <div className="aspect-[3/5] bg-[#1e40af] relative p-4">
                            <div className="absolute inset-4 border-2 border-white/40 pointer-events-none" />
                            <div className="absolute inset-x-4 top-1/2 h-0.5 bg-white/60 -translate-y-1/2 pointer-events-none shadow-[0_0_10px_rgba(255,255,255,0.3)]" />
                            <div className="absolute inset-x-4 top-[15%] h-0.5 bg-white/20 pointer-events-none" />
                            <div className="absolute inset-x-4 bottom-[15%] h-0.5 bg-white/20 pointer-events-none" />
                            <div className="absolute inset-y-4 left-1/2 w-0.5 bg-white/20 -translate-x-1/2 pointer-events-none" />

                            <div className="relative h-full flex flex-col justify-around items-center">
                              <div className="flex gap-4">
                                {renderPositionButton("P1-A")}
                                {renderPositionButton("P2-A")}
                              </div>
                              <div className="flex gap-4">
                                {renderPositionButton("P1-B")}
                                {renderPositionButton("P2-B")}
                              </div>
                            </div>
                          </div>
                        ) : court.sport === "Squash" ? (
                          <div className="aspect-[2/3] bg-[#4b5563] relative p-4">
                            <div className="absolute inset-4 border-2 border-red-500/40 pointer-events-none" />
                            <div className="absolute inset-x-4 bottom-[30%] h-1 bg-red-500/40 pointer-events-none" />
                            <div className="absolute inset-x-4 top-[20%] h-0.5 bg-red-500/20 pointer-events-none" />
                            <div className="absolute bottom-4 left-1/2 w-0.5 h-[30%] bg-red-500/40 -translate-x-1/2 pointer-events-none" />

                            <div className="relative h-full flex flex-col justify-end items-center pb-8 gap-8">
                              {renderPositionButton("P1")}
                              {renderPositionButton("P2")}
                            </div>
                          </div>
                        ) : court.sport === "Baseball" ? (
                          <div
                            className={cn(
                              "aspect-square bg-[#15803d] relative p-4 rounded-[22px]",
                              !popoverPos && "overflow-hidden",
                            )}
                          >
                            <div className="absolute bottom-[-20%] left-1/2 -translate-x-1/2 w-[140%] aspect-square bg-[#92400e] rounded-full border-4 border-[#15803d] shadow-inner" />
                            <div className="absolute bottom-[10%] left-1/2 -translate-x-1/2 w-4 h-4 bg-white rotate-45 shadow-lg" />
                            <div className="absolute top-[40%] left-[15%] w-4 h-4 bg-white rotate-45 shadow-lg" />
                            <div className="absolute top-[40%] right-[15%] w-4 h-4 bg-white rotate-45 shadow-lg" />
                            <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-4 h-4 bg-white rotate-45 shadow-lg" />

                            <div className="relative h-full flex flex-col justify-between items-center py-4">
                              {renderPositionButton("CF")}
                              <div className="flex justify-around w-full">
                                {renderPositionButton("LF")}
                                {renderPositionButton("RF")}
                              </div>
                              <div className="flex justify-around w-full px-8">
                                {renderPositionButton("SS")}
                                {renderPositionButton("2B")}
                              </div>
                              <div className="flex justify-around w-full">
                                {renderPositionButton("3B")}
                                {renderPositionButton("P")}
                                {renderPositionButton("1B")}
                              </div>
                              {renderPositionButton("C")}
                            </div>
                          </div>
                        ) : (court.sport as string) === "Cricket" ? (
                          <div
                            className={cn(
                              "aspect-square bg-[#15803d] relative p-4 rounded-full border-8 border-[#92400e]/20",
                              !popoverPos && "overflow-hidden",
                            )}
                          >
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-48 bg-[#d97706]/40 border-2 border-white/20 rounded-sm" />
                            <div className="relative h-full flex flex-col justify-around items-center">
                              {renderPositionButton("WK")}
                              <div className="flex justify-around w-full">
                                {renderPositionButton("SL")}
                                {renderPositionButton("GU")}
                              </div>
                              <div className="flex justify-around w-full">
                                {renderPositionButton("CO")}
                                {renderPositionButton("MI")}
                              </div>
                              {renderPositionButton("BO")}
                            </div>
                          </div>
                        ) : court.sport === "Swimming" ? (
                          <div
                            className={cn(
                              "aspect-[2/1] bg-[#0ea5e9] relative p-2 flex flex-col justify-between rounded-[22px]",
                              !popoverPos && "overflow-hidden",
                            )}
                          >
                            {[1, 2, 3, 4, 5, 6].map((lane) => (
                              <div
                                key={lane}
                                className="h-full border-b border-white/30 last:border-0 flex items-center justify-between px-4"
                              >
                                <span className="text-[10px] font-black text-white/40">
                                  {lane}
                                </span>
                                {renderPositionButton(`LANE-${lane}`)}
                                <span className="text-[10px] font-black text-white/40">
                                  {lane}
                                </span>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="p-6 logo-style-item">
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                              {Object.keys(court.positions || {}).map((pos) => (
                                <div
                                  key={pos}
                                  className="flex flex-col items-center gap-2"
                                >
                                  {renderPositionButton(pos)}
                                  <span className="text-[8px] font-black text-text-primary/40 uppercase truncate w-full text-center">
                                    {pos}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                        <AnimatePresence>
                          {popoverPos && (
                            <PositionPopover
                              pos={popoverPos}
                              onClose={() => setPopoverPos(null)}
                              currentUser={currentUser}
                              currentSelection={
                                selectedPositions.find(
                                  (p) => p.pos === popoverPos,
                                )?.userId
                              }
                              selectedPositions={selectedPositions}
                              onSelect={handlePositionSelect}
                            />
                          )}
                        </AnimatePresence>
                      </motion.div>
                    </div>
                  )}

                  <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-3 flex gap-3 items-start">
                    <div className="w-5 h-5 rounded-full bg-red-500 flex items-center justify-center text-[10px] font-bold shrink-0">
                      !
                    </div>
                    <p className="text-[10px] text-red-500 leading-tight">
                      <strong>İptal Politikası:</strong> Rezervasyon saatine 3
                      saatten az süre kala yapılan iptallerde para iadesi
                      yapılmamaktadır.
                    </p>
                  </div>

                  <div className="flex gap-3 pt-6">
                    <Button
                      variant="outline"
                      className="w-1/3 py-4 font-black uppercase tracking-widest text-[10px]"
                      onClick={() => setMode("details")}
                    >
                      {t("back")}
                    </Button>
                    <Button
                      className="w-2/3 py-4 font-black uppercase tracking-widest text-[10px]"
                      disabled={
                        !selectedDate ||
                        !selectedTime ||
                        (court.positions && selectedPositions.length === 0)
                      }
                      onClick={() => setStep(2)}
                      style={{ backgroundColor: accentColor, color: "black" }}
                    >
                      KADROYA DEVAM ET{" "}
                      <Clock size={14} className="ml-2 inline" />
                    </Button>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <div className="logo-style-item">
                    <h4 className="font-bold mb-4">{t("summary")}</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-text-primary/60">
                          {t("court")}
                        </span>
                        <span>{court.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-primary/60">
                          {t("date")}
                        </span>
                        <span>{formatDate(selectedDate)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-primary/60">
                          {t("time")}
                        </span>
                        <span>{selectedTime}</span>
                      </div>
                      <div className="space-y-1 mt-2">
                        <span className="text-text-primary/60 text-xs uppercase font-black tracking-widest">
                          Seçili Pozisyonlar
                        </span>
                        {selectedPositions.map((p) => {
                          const user =
                            users.find((u) => u.id === p.userId) || currentUser;
                          return (
                            <div
                              key={p.pos}
                              className="flex justify-between items-center bg-white/5 p-2 rounded-lg"
                            >
                              <div className="flex items-center gap-2">
                                <img
                                  src={user.avatar}
                                  className="w-5 h-5 rounded-full"
                                />
                                <span className="text-xs font-bold">
                                  {p.pos} - {user.name}
                                </span>
                              </div>
                              <span className="text-xs font-bold text-lime-primary">
                                {p.price} VtC
                              </span>
                            </div>
                          );
                        })}
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-primary/60">
                          {t("duration")}
                        </span>
                        <span>
                          {slotDuration} {t("minutes")}
                        </span>
                      </div>
                      <div className="h-px bg-text-primary/10 my-2" />
                      <div className="flex justify-between font-bold text-lg">
                        <span className="text-text-primary/60">
                          {t("total")}
                        </span>
                        <span className="text-lime-primary">
                          {selectedPositions.reduce(
                            (sum, p) => sum + p.price,
                            0,
                          )}{" "}
                          VtC
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Elit Profil & Hizmetler Seti (Sade ve Okunabilir) */}
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-5 mt-5 mb-5 shadow-sm"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-9 h-9 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-500 shrink-0">
                        <Crown size={18} strokeWidth={2.5} />
                      </div>
                      <div>
                        <div className="text-[10px] font-bold text-amber-500 uppercase tracking-widest mb-0.5">Vita Elit Ayrıcalığı</div>
                        <h3 className="text-sm font-bold text-white leading-none">PREMIUM HİZMETLER</h3>
                      </div>
                    </div>

                    <p className="text-[13px] text-gray-300 font-medium mb-4 leading-relaxed">
                      Elite kulüp üyelerine özel sunulan yüksek çözünürlüklü maç yayını (Canlı), akıllı oyuncu takip sistemi ve sertifikalı hakem gibi ayrıcalıklarla rezervasyon deneyiminizi bir üst seviyeye taşıyın.
                    </p>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="flex items-center gap-2.5 bg-black/40 border border-white/5 rounded-xl p-3">
                        <Play size={14} className="text-amber-500" />
                        <span className="text-xs font-semibold text-gray-200">Canlı Yayın</span>
                      </div>
                      <div className="flex items-center gap-2.5 bg-black/40 border border-white/5 rounded-xl p-3">
                        <Target size={14} className="text-amber-500" />
                        <span className="text-xs font-semibold text-gray-200">Oyuncu Takibi</span>
                      </div>
                      <div className="flex items-center gap-2.5 bg-black/40 border border-white/5 rounded-xl p-3">
                        <Shield size={14} className="text-amber-500" />
                        <span className="text-xs font-semibold text-gray-200">Resmi Hakem</span>
                      </div>
                      <div className="flex items-center gap-2.5 bg-black/40 border border-white/5 rounded-xl p-3">
                        <Sparkles size={14} className="text-amber-500" />
                        <span className="text-xs font-semibold text-gray-200">VIP Deneyim</span>
                      </div>
                    </div>
                  </motion.div>

                  <div>
                    <h4 className="font-bold mb-3 flex items-center gap-2">
                      <CreditCard size={16} /> {t("payment_method")}
                    </h4>
                    <div className="space-y-2">
                      <button className="w-full p-4 rounded-xl border border-lime-primary bg-lime-primary/10 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-text-primary/10 rounded-full flex items-center justify-center">
                            💰
                          </div>
                          <span className="font-bold">
                            VitaPlatz {t("wallet")}
                          </span>
                        </div>
                        <span className="text-sm text-lime-primary">
                          {t("balance")}: {currentUser.VtCoinBalance} VtC
                        </span>
                      </button>
                    </div>
                  </div>

                  <div className="bg-orange-500/10 border border-orange-500/30 p-3 rounded-lg flex flex-col gap-2 mt-4 text-xs text-orange-500/90 mb-4">
                    <p className="font-bold flex items-center gap-1">
                      <Info size={14} /> İptal Politikası:
                    </p>
                    <p>
                      Rezervasyon saatine <strong>24 saat</strong> kala yapılan
                      iptallerde tam iade yapılır. Aksi halde ücret iadesi
                      yapılmaz.
                    </p>
                  </div>

                  <div className="flex items-start gap-2 mb-4">
                    <input
                      type="checkbox"
                      id="terms"
                      className="mt-1"
                      checked={termsAccepted}
                      onChange={(e) => setTermsAccepted(e.target.checked)}
                    />
                    <label
                      htmlFor="terms"
                      className="text-xs text-text-primary/70 leading-snug"
                    >
                      <u className="cursor-pointer hover:text-white transition-colors">
                        Kullanım Koşulları
                      </u>{" "}
                      ve{" "}
                      <u className="cursor-pointer hover:text-white transition-colors">
                        Gizlilik Politikası
                      </u>
                      'nı okudum ve kabul ediyorum. Yukarıdaki iptal
                      politikasını anladım.
                    </label>
                  </div>

                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      className="w-1/3 py-4"
                      onClick={() => setStep(1)}
                    >
                      {t("back")}
                    </Button>
                    <Button
                      className="w-2/3 py-4"
                      disabled={!termsAccepted}
                      onClick={handleConfirm}
                    >
                      {t("confirm_payment")}
                    </Button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-8 text-center space-y-4"
                >
                  <div className="w-20 h-20 bg-lime-primary/20 rounded-full flex items-center justify-center text-lime-primary mb-4">
                    <CheckCircle2 size={40} />
                  </div>
                  <h3 className="text-2xl font-bold">
                    {t("booking_confirmed")}
                  </h3>
                  <p className="text-text-primary/60">
                    {court.name} {t("booking_success_msg")}{" "}
                    {formatDate(selectedDate)} {t("at")} {selectedTime}.
                  </p>

                  <div className="w-full space-y-2 mt-4">
                    <div className="text-xs text-text-primary/40 mb-1 text-left w-full px-1">
                      Rezervasyon Kodları
                    </div>
                    {selectedPositions.map((p, idx) => {
                      const booking =
                        bookings[
                          bookings.length - selectedPositions.length + idx
                        ];
                      const user =
                        users.find((u) => u.id === p.userId) || currentUser;
                      return (
                        <div
                          key={p.pos}
                          className="logo-style-item flex items-center justify-between group py-2"
                        >
                          <div className="flex items-center gap-2">
                            <img
                              src={user.avatar}
                              className="w-6 h-6 rounded-full border border-white/10"
                            />
                            <div className="text-left">
                              <div className="text-[8px] font-black text-lime-primary uppercase tracking-tighter">
                                {p.pos}
                              </div>
                              <div className="text-[10px] font-bold truncate max-w-[100px]">
                                {user.name}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="text-xs font-mono font-bold tracking-widest bg-white/5 px-2 py-1 rounded">
                              {booking?.bookingCode || "PZ-XXXXXX"}
                            </div>
                            <button
                              onClick={() => {
                                if (booking?.bookingCode) {
                                  navigator.clipboard.writeText(
                                    booking.bookingCode,
                                  );
                                  showToast(`${p.pos} kodu kopyalandı!`);
                                }
                              }}
                              className="w-6 h-6 bg-white/5 hover:bg-white/10 rounded flex items-center justify-center transition-all opacity-0 group-hover:opacity-100"
                            >
                              <Copy size={10} />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <Button className="w-full py-4 mt-8" onClick={onClose}>
                    {t("done")}
                  </Button>
                </motion.div>
              )}
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-lg">Saha Arkadaşı Bul</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setMode("details")}
                >
                  Geri
                </Button>
              </div>
              <p className="text-sm text-text-primary/60 mb-6">
                Bu sahada eksik oyuncu var. Arkadaşlarınızı davet edebilir veya
                çevredeki oyunculara istek gönderebilirsiniz.
              </p>

              <div className="space-y-4">
                <div className="logo-style-item flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-lime-primary/20 flex items-center justify-center text-lime-primary">
                      <Share2 size={18} />
                    </div>
                    <div>
                      <div className="font-bold text-sm">Bağlantıyı Paylaş</div>
                      <div className="text-xs text-text-primary/40">
                        WhatsApp, Telegram vb.
                      </div>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => {
                      navigator.clipboard.writeText(window.location.href);
                      showToast("Bağlantı kopyalandı!");
                    }}
                  >
                    Kopyala
                  </Button>
                </div>

                <div className="logo-style-item flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-500">
                      <User size={18} />
                    </div>
                    <div>
                      <div className="font-bold text-sm">
                        Açık İstek Oluştur
                      </div>
                      <div className="text-xs text-text-primary/40">
                        Çevredeki oyunculara bildirim gider
                      </div>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => {
                      showToast(
                        "İstek oluşturuldu! Oyunculara bildirim gönderildi.",
                      );
                      setMode("details");
                    }}
                  >
                    Oluştur
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </motion.div>

      <AnimatePresence>
        {showVoiceRoom && (
          <LiveVoiceRoom
            matchName={court.name}
            onClose={() => setShowVoiceRoom(false)}
            type="locker-room"
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
};
