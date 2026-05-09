/**
 * PURPOSE:
 * Kullanıcıların VtCoin bakiyelerini yönettiği, bakiye yükleme (Top-Up) ve çekme (Withdraw) işlemlerini yaptığı cüzdan bileşeni.
 *
 * WHY:
 * Platform içi harcamalar (tesis kiralama, etkinliklere katılma) için sanal para birimi olan
 * Sanal Para'nın yönetilmesini sağlar. Ayrıca işlem geçmişini gösterir.
 *
 * HOW:
 * - `currentUser.VtCoinBalance` ve `currentUser.transactions` verilerini kullanır.
 * - `processSecurePayment` servisi ile (simüle edilmiş) güvenli ödeme işlemlerini gerçekleştirir.
 * - Kredi kartı formatlama (`formatCardNumber`, `formatExpiry`) işlevlerini içerir.
 * - İşlem geçmişini filtreleme ('all', 'purchase', 'refund') özelliği sunar.
 *
 * CONTEXT:
 * Alt navigasyondan (BottomNav) veya yan menüden (Sidebar) "Cüzdan/Ödeme" sekmesine tıklandığında açılır.
 */
import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  Wallet,
  CreditCard,
  ArrowUpRight,
  ArrowDownLeft,
  Zap,
  Trophy,
  Diamond,
  History,
  Clock,
  Search,
  Filter,
  RefreshCcw,
  CheckCircle2,
  AlertCircle,
  X,
  Lock,
} from "lucide-react";
import { useAppContext } from "@/context/AppContext";
import { Button, Badge, ContentLoader } from "../ui/UI";
import { formatCurrency, cn } from "@/lib/utils";
import { processSecurePayment } from "@/services/paymentService";
import { MembershipTier } from "@/types/enums";

/**
 * PURPOSE:
 * Ödeme ve Cüzdan yönetimi bileşeni.
 */
export const Payment: React.FC = () => {
  const {
    currentUser,
    showToast,
    updateCurrentUser,
    setActiveTab,
    accentColor,
  } = useAppContext();
  const [filter, setFilter] = useState<"all" | "purchase" | "refund">("all");
  const shouldReduceMotion = useReducedMotion();
  const [showTopUp, setShowTopUp] = useState(false);
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [topUpAmount, setTopUpAmount] = useState<number | null>(null);
  const [withdrawAmount, setWithdrawAmount] = useState<number | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [cardDetails, setCardDetails] = useState({
    number: "",
    expiry: "",
    cvv: "",
  });
  const [withdrawCardDetails, setWithdrawCardDetails] = useState({
    number: "",
    expiry: "",
    cvv: "",
  });

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length) {
      return parts.join(" ");
    } else {
      return v;
    }
  };

  const formatExpiry = (value: string) => {
    let v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");

    if (v.length >= 1) {
      if (parseInt(v[0], 10) > 1) {
        v = "0" + v[0] + v.substring(1);
      }
    }

    if (v.length >= 2) {
      let month = parseInt(v.substring(0, 2), 10);
      if (month > 12) {
        v = "12" + v.substring(2);
      } else if (month === 0) {
        v = "01" + v.substring(2);
      }
    }

    if (v.length > 4) {
      v = v.substring(0, 4);
    }

    if (v.length > 2) {
      return v.substring(0, 2) + "/" + v.substring(2);
    } else if (v.length === 2 && value.endsWith("/")) {
      return v.substring(0, 2) + "/";
    } else if (v.length === 2 && value.length === 2) {
      // Only add a slash automatically when they type the second digit of the month
      return v.substring(0, 2) + "/";
    }

    return v;
  };

  const handleTopUp = async () => {
    if (
      !topUpAmount ||
      cardDetails.number.length < 19 ||
      cardDetails.expiry.length < 5 ||
      cardDetails.cvv.length < 3
    ) {
      showToast("Lütfen kart bilgilerini eksiksiz girin.");
      return;
    }

    // Validate Expiry Date
    const [month, year] = cardDetails.expiry.split("/");
    const currentYear = new Date().getFullYear() % 100;
    const currentMonth = new Date().getMonth() + 1;

    if (parseInt(month) < 1 || parseInt(month) > 12) {
      showToast("Geçersiz ay girdiniz.");
      return;
    }
    if (
      parseInt(year) < currentYear ||
      (parseInt(year) === currentYear && parseInt(month) < currentMonth)
    ) {
      showToast("Kartınızın son kullanma tarihi geçmiş.");
      return;
    }

    setIsProcessing(true);

    try {
      const result = await processSecurePayment({
        type: "top-up",
        amount: topUpAmount,
        cardDetails: {
          cardholderName: currentUser.name || "VITA PLATZ USER",
          cardNumber: cardDetails.number.replace(/\s/g, ""),
          expiry: cardDetails.expiry,
          cvv: cardDetails.cvv,
        },
      });

      if (result.success) {
        setShowTopUp(false);

        const newTransaction = {
          id: Math.random().toString(36).substr(2, 9),
          type: "deposit" as const,
          amount: topUpAmount,
          description: "Banka Kartı ile Yükleme",
          timestamp: new Date().toISOString(),
        };

        updateCurrentUser({
          VtCoinBalance: (currentUser.VtCoinBalance || 0) + topUpAmount,
          transactions: [
            newTransaction,
            ...(Array.isArray(currentUser.transactions)
              ? currentUser.transactions
              : []),
          ],
        });

        setTopUpAmount(null);
        setCardDetails({ number: "", expiry: "", cvv: "" });
        showToast(
          `${topUpAmount} Sanal Para hesabınıza güvenli bir şekilde yüklendi!`,
        );
      } else {
        showToast(result.error || "İşlem başarısız oldu.");
      }
    } catch (error) {
      showToast("Güvenli iletişim hatası. Lütfen tekrar deneyin.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleWithdraw = async () => {
    if (
      !withdrawAmount ||
      withdrawCardDetails.number.length < 19 ||
      withdrawCardDetails.expiry.length < 5 ||
      withdrawCardDetails.cvv.length < 3
    ) {
      showToast("Lütfen kart bilgilerini eksiksiz girin.");
      return;
    }

    if (withdrawAmount > currentUser.VtCoinBalance) {
      showToast("Yetersiz bakiye.");
      return;
    }

    // Validate Expiry Date
    const [month, year] = withdrawCardDetails.expiry.split("/");
    const currentYear = new Date().getFullYear() % 100;
    const currentMonth = new Date().getMonth() + 1;

    if (parseInt(month) < 1 || parseInt(month) > 12) {
      showToast("Geçersiz ay girdiniz.");
      return;
    }
    if (
      parseInt(year) < currentYear ||
      (parseInt(year) === currentYear && parseInt(month) < currentMonth)
    ) {
      showToast("Kartınızın son kullanma tarihi geçmiş.");
      return;
    }

    setIsProcessing(true);

    try {
      const result = await processSecurePayment({
        type: "withdrawal",
        amount: withdrawAmount,
        cardDetails: {
          cardholderName: currentUser.name || "VITA PLATZ USER",
          cardNumber: withdrawCardDetails.number.replace(/\s/g, ""),
          expiry: withdrawCardDetails.expiry,
          cvv: withdrawCardDetails.cvv,
        },
      });

      if (result.success) {
        setShowWithdraw(false);

        const newTransaction = {
          id: Math.random().toString(36).substr(2, 9),
          type: "withdrawal" as const,
          amount: -withdrawAmount,
          description: "Banka Kartına Çekim",
          timestamp: new Date().toISOString(),
        };

        updateCurrentUser({
          VtCoinBalance: (currentUser.VtCoinBalance || 0) - withdrawAmount,
          transactions: [
            newTransaction,
            ...(Array.isArray(currentUser.transactions)
              ? currentUser.transactions
              : []),
          ],
        });

        setWithdrawAmount(null);
        setWithdrawCardDetails({ number: "", expiry: "", cvv: "" });
        showToast(
          `${withdrawAmount} Sanal Para banka hesabınıza güvenli bir şekilde aktarıldı!`,
        );
      } else {
        showToast(result.error || "İşlem başarısız oldu.");
      }
    } catch (error) {
      showToast("Güvenli iletişim hatası. Lütfen tekrar deneyin.");
    } finally {
      setIsProcessing(false);
    }
  };

  const allTransactions = [
    ...(Array.isArray(currentUser.transactions)
      ? currentUser.transactions
      : []),
    {
      id: "ref-101",
      type: "refund",
      amount: 450,
      description: "Saha İadesi: Işıklandırma Sorunu",
      timestamp: new Date(Date.now() - 86400000).toISOString(),
      status: "completed",
    },
    {
      id: "ref-102",
      type: "refund",
      amount: 1200,
      description: "Rezervasyon İptali",
      timestamp: new Date(Date.now() - 172800000).toISOString(),
      status: "pending",
    },
  ].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
  );

  const filteredTransactions = allTransactions.filter((t) => {
    if (filter === "all") return true;
    if (filter === "purchase") return t.amount < 0 || t.type === "booking";
    if (filter === "refund") return t.type === "refund";
    return true;
  });

  return (
    <div className="w-full py-8 px-4 md:px-8 space-y-12 pb-24">
      {/* Premium Wallet Header */}
      <div className="relative group">
        <div
          className="absolute inset-0 blur-3xl rounded-[3rem] opacity-50 group-hover:opacity-80 transition-opacity"
          style={{
            background: `linear-gradient(to right, ${accentColor}33, #06b6d433)`,
          }}
        />
        <div className="central-card !p-10 bg-text-primary/5 backdrop-blur-3xl border border-text-primary/10 overflow-hidden shadow-2xl">
          <div
            className="absolute top-0 right-0 w-64 h-64 blur-[100px] -mr-32 -mt-32 rounded-full"
            style={{ backgroundColor: `${accentColor}1a` }}
          />

          <div className="flex flex-col md:flex-row justify-between items-center gap-8 relative z-10">
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                <div
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{ backgroundColor: accentColor }}
                />
                <span className="text-[10px] text-text-primary/40 uppercase tracking-[0.3em] font-black">
                  Güncel Bakiye
                </span>
              </div>
              <h2 className="text-6xl font-black tracking-tighter flex items-baseline gap-3">
                {currentUser.VtCoinBalance || 0}
                <span
                  className="text-2xl font-display"
                  style={{ color: accentColor }}
                >
                  VtC
                </span>
              </h2>
              <p className="text-xs text-text-primary/20 mt-2 font-bold uppercase tracking-widest">
                Hesap No: VT-9928-1102
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              <Button
                className="h-16 px-8 rounded-2xl gap-3 text-lg font-black shadow-xl hover:scale-105 active:scale-95 transition-all"
                style={{
                  backgroundColor: accentColor,
                  boxShadow: `0 10px 30px ${accentColor}33`,
                }}
                onClick={() => setShowTopUp(true)}
              >
                <ArrowUpRight size={24} /> YÜKLE
              </Button>
              <Button
                variant="secondary"
                className="h-16 px-8 rounded-2xl gap-3 text-lg font-black bg-text-primary/5 border-text-primary/10 hover:bg-text-primary/10 hover:scale-105 active:scale-95 transition-all"
                onClick={() => setShowWithdraw(true)}
              >
                <ArrowDownLeft size={24} /> ÇEK
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Top-up Form */}
      <AnimatePresence>
        {showTopUp && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div
              className="central-card !p-8 bg-text-primary/5 space-y-8"
              style={{ borderColor: `${accentColor}33` }}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-black uppercase tracking-tighter">
                  Bakiye Yükle
                </h3>
                <button
                  onClick={() => setShowTopUp(false)}
                  className="text-text-primary/40 hover:text-text-primary"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-4">
                <p className="text-xs font-bold text-text-primary/40 uppercase tracking-widest">
                  Yüklenecek Miktarı Belirleyin
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[100, 250, 500, 1000].map((amount) => (
                    <Button
                      key={amount}
                      onClick={() => setTopUpAmount(amount)}
                      variant={topUpAmount === amount ? "primary" : "secondary"}
                      className={cn(
                        "py-4 rounded-xl font-black transition-all border h-auto",
                        topUpAmount === amount
                          ? "shadow-lg"
                          : "bg-text-primary/5 text-text-primary border-text-primary/10 hover:bg-text-primary/10",
                      )}
                      style={
                        topUpAmount === amount
                          ? {
                              backgroundColor: accentColor,
                              borderColor: accentColor,
                              boxShadow: `0 10px 20px ${accentColor}33`,
                            }
                          : {}
                      }
                    >
                      {amount} VtC
                    </Button>
                  ))}
                </div>
              </div>

              {topUpAmount && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6 pt-4 border-t border-text-primary/5"
                >
                  <div className="flex justify-end">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-[10px] font-black uppercase tracking-widest hover:bg-accent"
                      style={
                        {
                          color: accentColor,
                          "--accent-hover": `${accentColor}1a`,
                        } as any
                      }
                      onClick={() =>
                        setCardDetails({
                          number: "4532 1122 3344 5566",
                          expiry: "12/28",
                          cvv: "123",
                        })
                      }
                    >
                      Kayıtlı Kartı Kullan
                    </Button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-text-primary/40 uppercase tracking-widest">
                        Kart Numarası
                      </label>
                      <input
                        type="text"
                        placeholder="**** **** **** ****"
                        maxLength={19}
                        value={cardDetails.number}
                        onChange={(e) =>
                          setCardDetails({
                            ...cardDetails,
                            number: formatCardNumber(e.target.value),
                          })
                        }
                        className="w-full h-12 bg-text-primary/5 border border-text-primary/10 rounded-xl px-4 text-sm outline-none transition-colors font-mono tracking-widest"
                        style={{ "--focus-border": accentColor } as any}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-text-primary/40 uppercase tracking-widest">
                          SKT
                        </label>
                        <input
                          type="text"
                          placeholder="MM/YY"
                          maxLength={5}
                          value={cardDetails.expiry}
                          onChange={(e) =>
                            setCardDetails({
                              ...cardDetails,
                              expiry: formatExpiry(e.target.value),
                            })
                          }
                          className="w-full h-12 bg-text-primary/5 border border-text-primary/10 rounded-xl px-4 text-sm outline-none transition-colors font-mono tracking-widest"
                          style={{ "--focus-border": accentColor } as any}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-text-primary/40 uppercase tracking-widest">
                          CVV
                        </label>
                        <input
                          type="text"
                          placeholder="***"
                          maxLength={3}
                          value={cardDetails.cvv}
                          onChange={(e) =>
                            setCardDetails({
                              ...cardDetails,
                              cvv: e.target.value.replace(/[^0-9]/g, ""),
                            })
                          }
                          className="w-full h-12 bg-text-primary/5 border border-text-primary/10 rounded-xl px-4 text-sm outline-none transition-colors font-mono tracking-widest"
                          style={{ "--focus-border": accentColor } as any}
                        />
                      </div>
                    </div>
                  </div>

                  <div
                    className="flex items-center gap-2 p-3 rounded-xl border"
                    style={{
                      backgroundColor: `${accentColor}1a`,
                      borderColor: `${accentColor}33`,
                    }}
                  >
                    <Lock
                      size={16}
                      className="shrink-0"
                      style={{ color: accentColor }}
                    />
                    <p
                      className="text-[9px] leading-tight"
                      style={{ color: accentColor }}
                    >
                      Bilgileriniz 2048-bit RSA asimetrik şifreleme ile uçtan
                      uca korunmaktadır.
                    </p>
                  </div>

                  <Button
                    className="w-full h-14 cut-corner-sm font-black text-lg gap-3"
                    onClick={handleTopUp}
                    disabled={isProcessing}
                  >
                    {isProcessing ? (
                      <>
                        <ContentLoader type="spinner" />
                        BANKA İLE İLETİŞİM KURULUYOR...
                      </>
                    ) : (
                      <>ÖDEME YAP ({topUpAmount} VtC)</>
                    )}
                  </Button>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Withdraw Form */}
      <AnimatePresence>
        {showWithdraw && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div
              className="central-card !p-8 bg-text-primary/5 space-y-8"
              style={{ borderColor: `${accentColor}33` }}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-black uppercase tracking-tighter">
                  Para Çek
                </h3>
                <button
                  onClick={() => setShowWithdraw(false)}
                  className="text-text-primary/40 hover:text-text-primary"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-4">
                <p className="text-xs font-bold text-text-primary/40 uppercase tracking-widest">
                  Çekilecek Miktarı Belirleyin
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[100, 250, 500, 1000].map((amount) => (
                    <Button
                      key={amount}
                      onClick={() => setWithdrawAmount(amount)}
                      variant={
                        withdrawAmount === amount ? "primary" : "secondary"
                      }
                      className={cn(
                        "py-4 rounded-xl font-black transition-all border h-auto",
                        withdrawAmount === amount
                          ? "shadow-lg"
                          : "bg-text-primary/5 text-text-primary border-text-primary/10 hover:bg-text-primary/10",
                      )}
                      style={
                        withdrawAmount === amount
                          ? {
                              backgroundColor: accentColor,
                              borderColor: accentColor,
                              boxShadow: `0 10px 20px ${accentColor}33`,
                            }
                          : {}
                      }
                    >
                      {amount} VtC
                    </Button>
                  ))}
                </div>
              </div>

              {withdrawAmount && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6 pt-4 border-t border-text-primary/5"
                >
                  <div className="flex justify-end">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-[10px] font-black uppercase tracking-widest hover:bg-accent"
                      style={
                        {
                          color: accentColor,
                          "--accent-hover": `${accentColor}1a`,
                        } as any
                      }
                      onClick={() =>
                        setWithdrawCardDetails({
                          number: "4532 1122 3344 5566",
                          expiry: "12/28",
                          cvv: "123",
                        })
                      }
                    >
                      Kayıtlı Kartı Kullan
                    </Button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-text-primary/40 uppercase tracking-widest">
                        Kart Numarası
                      </label>
                      <input
                        type="text"
                        placeholder="**** **** **** ****"
                        maxLength={19}
                        value={withdrawCardDetails.number}
                        onChange={(e) =>
                          setWithdrawCardDetails({
                            ...withdrawCardDetails,
                            number: formatCardNumber(e.target.value),
                          })
                        }
                        className="w-full h-12 bg-text-primary/5 border border-text-primary/10 rounded-xl px-4 text-sm outline-none transition-colors font-mono tracking-widest"
                        style={{ "--focus-border": accentColor } as any}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-text-primary/40 uppercase tracking-widest">
                          SKT
                        </label>
                        <input
                          type="text"
                          placeholder="MM/YY"
                          maxLength={5}
                          value={withdrawCardDetails.expiry}
                          onChange={(e) =>
                            setWithdrawCardDetails({
                              ...withdrawCardDetails,
                              expiry: formatExpiry(e.target.value),
                            })
                          }
                          className="w-full h-12 bg-text-primary/5 border border-text-primary/10 rounded-xl px-4 text-sm outline-none transition-colors font-mono tracking-widest"
                          style={{ "--focus-border": accentColor } as any}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-text-primary/40 uppercase tracking-widest">
                          CVV
                        </label>
                        <input
                          type="text"
                          placeholder="***"
                          maxLength={3}
                          value={withdrawCardDetails.cvv}
                          onChange={(e) =>
                            setWithdrawCardDetails({
                              ...withdrawCardDetails,
                              cvv: e.target.value.replace(/[^0-9]/g, ""),
                            })
                          }
                          className="w-full h-12 bg-text-primary/5 border border-text-primary/10 rounded-xl px-4 text-sm outline-none transition-colors font-mono tracking-widest"
                          style={{ "--focus-border": accentColor } as any}
                        />
                      </div>
                    </div>
                  </div>

                  <div
                    className="flex items-center gap-2 p-3 rounded-xl border"
                    style={{
                      backgroundColor: `${accentColor}1a`,
                      borderColor: `${accentColor}33`,
                    }}
                  >
                    <Lock
                      size={16}
                      className="shrink-0"
                      style={{ color: accentColor }}
                    />
                    <p
                      className="text-[9px] leading-tight"
                      style={{ color: accentColor }}
                    >
                      Bilgileriniz 2048-bit RSA asimetrik şifreleme ile uçtan
                      uca korunmaktadır.
                    </p>
                  </div>

                  <Button
                    className="w-full h-14 cut-corner-sm font-black text-lg gap-3"
                    onClick={handleWithdraw}
                    disabled={isProcessing}
                  >
                    {isProcessing ? (
                      <>
                        <ContentLoader type="spinner" />
                        BANKA İLE İLETİŞİM KURULUYOR...
                      </>
                    ) : (
                      <>PARA ÇEK ({withdrawAmount} VtC)</>
                    )}
                  </Button>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subscription Plans */}
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-text-primary/10" />
          <h3 className="font-black text-xl tracking-[0.2em] uppercase text-text-primary/60">
            Üyelik Planları
          </h3>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-text-primary/10" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {['Starter', 'Pro Athlete', 'Elite Club'].map((plan) => {
            const isActive = (plan === 'Starter' && (!currentUser.membershipTier || currentUser.membershipTier === 'Standart')) ||
                              (plan === 'Pro Athlete' && currentUser.membershipTier === 'Profesyonel') ||
                              (plan === 'Elite Club' && currentUser.membershipTier === 'Elit');
            
            const iconMap: any = { 'Starter': Zap, 'Pro Athlete': Trophy, 'Elite Club': Diamond };
            const priceMap: any = { 'Starter': '0', 'Pro Athlete': '1000', 'Elite Club': '2000' };
            const featuresMap: any = {
                'Starter': ["Reklamsız Deneyim", "Temel İstatistikler", "Topluluk Erişimi"],
                'Pro Athlete': ["AI Scout Erişimi", "%20 Saha İndirimi", "Gelişmiş Analizler", "Öncelikli Rezervasyon"],
                'Elite Club': ["Tüm Pro Özellikler", "NFT Sertifikası", "VIP Destek", "Özel Turnuvalar"]
            };

            return (
              <PlanCard                
                key={plan}
                icon={iconMap[plan]}
                name={plan}
                price={priceMap[plan]}
                features={featuresMap[plan]}
                active={isActive}
                activeUntil={isActive ? (plan === 'Starter' ? "∞" : "30.06.2026") : undefined}
              />
            )
          })}
        </div>
      </div>

      {/* Unified Transaction History */}
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center border border-white/10">
              <History size={20} style={{ color: accentColor }} />
            </div>
            <h3 className="font-black text-2xl tracking-tighter uppercase">
              Hesap Hareketleri
            </h3>
          </div>

          <div className="flex p-1 bg-text-primary/5 rounded-2xl border border-text-primary/5">
            {(["all", "purchase", "refund"] as const).map((t) => (
              <Button
                key={t}
                onClick={() => setFilter(t)}
                variant={filter === t ? "primary" : "ghost"}
                size="sm"
                className={cn(
                  "px-6 py-2.5 text-[10px] rounded-xl transition-all",
                  filter === t
                    ? "shadow-lg"
                    : "text-text-primary/40 hover:text-text-primary",
                )}
                style={
                  filter === t
                    ? {
                        backgroundColor: accentColor,
                        borderColor: accentColor,
                        boxShadow: `0 10px 20px ${accentColor}33`,
                      }
                    : {}
                }
              >
                {t === "all"
                  ? "HEPSİ"
                  : t === "purchase"
                    ? "HARCAMALAR"
                    : "İADELER"}
              </Button>
            ))}
          </div>
        </div>

        <div
          className="space-y-3"
          style={{
            maskImage:
              "linear-gradient(to bottom, transparent, black 20px, black calc(100% - 20px), transparent)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent, black 20px, black calc(100% - 20px), transparent)",
          }}
        >
          <AnimatePresence mode="popLayout">
            {filteredTransactions.map((t, i) => (
              <motion.div
                key={t.id}
                initial={
                  shouldReduceMotion
                    ? { opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }
                    : { opacity: 0, scale: 0.8, y: 50, filter: "blur(10px)" }
                }
                whileInView={{
                  opacity: 1,
                  scale: 1,
                  y: 0,
                  filter: "blur(0px)",
                }}
                viewport={{ once: false, margin: "-10% 0px -10% 0px" }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.5,
                  type: "spring",
                  bounce: 0.2,
                }}
                exit={{ opacity: 0, scale: 0.95 }}
              >
                <TransactionItem
                  {...t}
                  icon={
                    t.type === "booking"
                      ? "⚽"
                      : t.type === "refund"
                        ? "🔄"
                        : "💰"
                  }
                  name={t.description}
                  date={new Date(t.timestamp).toLocaleDateString("tr-TR", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                  currency="VtC"
                />
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredTransactions.length === 0 && (
            <div className="py-20 text-center bg-text-primary/5 rounded-[2rem] border border-dashed border-text-primary/10">
              <div className="w-16 h-16 bg-text-primary/5 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertCircle size={32} className="text-text-primary/20" />
              </div>
              <p className="text-text-primary/40 font-bold uppercase tracking-widest text-xs">
                Henüz bir işlem bulunmuyor
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const PlanCard: React.FC<{
  icon: any;
  name: string;
  price: string;
  features: string[];
  active?: boolean;
  activeUntil?: string;
}> = ({ icon: Icon, name, price, features, active, activeUntil }) => {
  const { showToast, accentColor, updateCurrentUser } = useAppContext();
  return (
    <div
      className={cn(
        "central-card flex flex-col h-full transition-all duration-500 hover:scale-[1.02] border-text-primary/5",
        active ? "shadow-lg" : "bg-text-primary/5 hover:bg-text-primary/10",
      )}
      style={
        active
          ? {
              backgroundColor: `${accentColor}1a`,
              borderColor: `${accentColor}4d`,
            }
          : {}
      }
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <div
            className={cn(
              "w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:rotate-12",
              active
                ? "text-black shadow-lg"
                : "bg-text-primary/5 text-text-primary/40",
            )}
            style={
              active
                ? {
                    backgroundColor: accentColor,
                    boxShadow: `0 10px 20px ${accentColor}33`,
                  }
                : {}
            }
          >
            <Icon size={20} />
          </div>
          <div>
            <h4 className="text-sm font-black uppercase tracking-tight">
              {name}
            </h4>
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-black">
                {price === '0' ? 'Ücretsiz' : `€${price}`}
              </span>
              {price !== '0' && (
                <span className="text-[8px] text-text-primary/40 uppercase tracking-widest font-bold">
                  /ay
                </span>
              )}
            </div>
          </div>
        </div>
        {active && activeUntil && (
           <div className="text-[8px] font-black uppercase text-text-primary/60 bg-text-primary/10 px-2 py-1 rounded">
             AKTİF: {activeUntil}
           </div>
        )}
      </div>
      <ul className="space-y-2 mb-6 flex-1">
        {features.slice(0, 3).map((f, i) => (
          <li
            key={i}
            className="text-[10px] text-text-primary/60 flex items-center gap-2 font-medium"
          >
            <div
              className="w-1 h-1 rounded-full"
              style={{
                backgroundColor: active
                  ? accentColor
                  : "rgba(var(--text-primary), 0.2)",
              }}
            />
            {f}
          </li>
        ))}
      </ul>
      <Button
        variant={active ? "primary" : "secondary"}
        className={cn(
          "w-full py-3 rounded-xl font-black uppercase tracking-widest text-[8px]",
          active ? "shadow-lg" : "bg-text-primary/5 border-text-primary/10",
        )}
        style={
          active
            ? {
                backgroundColor: accentColor,
                boxShadow: `0 10px 20px ${accentColor}33`,
              }
            : {}
        }
        onClick={() => {
          const tierMap: Record<string, MembershipTier> = {
            'Starter': 'Standart',
            'Pro Athlete': 'Profesyonel',
            'Elite Club': 'Elit'
          };
          updateCurrentUser({ membershipTier: tierMap[name] });
          showToast(`${name} planına geçildi!`);
        }}
        disabled={active}
      >
        {active ? "AKTİF" : "SEÇ"}
      </Button>
    </div>
  );
};

const TransactionItem: React.FC<{
  icon: string;
  name: string;
  date: string;
  amount: number;
  currency: string;
  id?: string;
  type?: string;
  timestamp?: string;
  status?: string;
}> = ({ icon, name, date, amount, currency, id, type, timestamp, status }) => {
  const { reportTransaction, accentColor } = useAppContext();
  const isRefund = type === "refund";
  const isPending = status === "pending";

  return (
    <div className="central-card flex items-center justify-between !p-5 bg-text-primary/5 border border-text-primary/5 hover:bg-text-primary/10 transition-all group relative overflow-hidden">
      {isRefund && (
        <div
          className="absolute left-0 top-0 bottom-0 w-1"
          style={{ backgroundColor: accentColor }}
        />
      )}

      <div className="flex items-center gap-5 flex-1 min-w-0">
        <div
          className={cn(
            "w-14 h-14 rounded-2xl flex items-center justify-center text-2xl border transition-all",
            isRefund
              ? "border-accent"
              : "bg-text-primary/5 border-text-primary/5",
          )}
          style={
            isRefund
              ? {
                  backgroundColor: `${accentColor}1a`,
                  borderColor: `${accentColor}33`,
                }
              : {}
          }
        >
          {icon}
        </div>
        <div className="min-w-0">
          <div className="text-sm font-bold flex items-center gap-3 truncate">
            {name}
            {isPending && (
              <Badge
                variant="secondary"
                className="text-[8px] uppercase tracking-widest py-0.5 bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
              >
                BEKLİYOR
              </Badge>
            )}
            {isRefund && !isPending && (
              <Badge
                variant="primary"
                className="text-[8px] uppercase tracking-widest py-0.5"
                style={{ backgroundColor: accentColor }}
              >
                İADE EDİLDİ
              </Badge>
            )}
          </div>
          <div className="text-[10px] text-text-primary/40 uppercase tracking-widest font-bold mt-1">
            {date}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-8">
        <div
          className="text-xl font-black tracking-tighter"
          style={{ color: isRefund || amount > 0 ? accentColor : "inherit" }}
        >
          {isRefund || amount > 0 ? "+" : ""}
          {amount} <span className="text-xs font-display">{currency}</span>
        </div>

        {!isRefund && (
          <Button
            variant="ghost"
            size="sm"
            className="opacity-0 group-hover:opacity-100 text-red-500 hover:bg-red-500/10 text-[10px] font-black uppercase tracking-widest h-10 px-4 rounded-xl transition-all"
            onClick={() => reportTransaction(id || "unknown")}
          >
            BİLDİR
          </Button>
        )}
      </div>
    </div>
  );
};
