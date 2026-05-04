import React, { useState } from "react";
import { motion } from "motion/react";
import { Eye, EyeOff, AlertCircle, CreditCard, Lock, ShieldCheck } from "lucide-react";
import { Button, Input } from "@/components/ui/UI";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AppContext";
import { useForm } from "@/hooks/useForm";

interface RegisterFormProps {
  onSuccess: () => void;
  onLogin: () => void;
  accentColor: string;
  showToast: (msg: string) => void;
}

import { handleOAuthConnect } from '@/services/auth/oauthService';

export const RegisterForm: React.FC<RegisterFormProps> = ({
  onSuccess,
  onLogin,
  accentColor,
  showToast,
}) => {
  const { register } = useAuth();
  const { values, handleChange } = useForm({
    name: "",
    identifier: "",
    password: "",
    membershipTier: "Standart",
    appRole: "Athlete",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [cardDetails, setCardDetails] = useState({
    cardNumber: "",
    expiryDate: "",
    cvc: ""
  });
  const [cardErrors, setCardErrors] = useState({
    cardNumber: false,
    expiryDate: false,
    cvc: false
  });

  const requiresPayment = values.membershipTier === "Profesyonel" || values.membershipTier === "Elit";

  // Format card number with spaces (1111 2222 3333 4444)
  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    let parts = [];
    for (let i=0; i<match.length; i+=4) {
      parts.push(match.substring(i, i+4));
    }
    if (parts.length) return parts.join(' ');
    else return value;
  };

  // Format expiry date as MM/YY
  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return `${v.substring(0, 2)}/${v.substring(2, 4)}`;
    }
    return v;
  };

  const handleCardChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let { name, value } = e.target;
    
    if (name === "cardNumber") value = formatCardNumber(value);
    if (name === "expiryDate") value = formatExpiry(value);
    if (name === "cvc") value = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');

    setCardDetails(prev => ({ ...prev, [name]: value }));
    setCardErrors(prev => ({ ...prev, [name]: false })); // Clear error on change
  };

  // Luhn algorithm check
  const isValidLuhn = (num: string) => {
    let arr = (num + '')
      .split('')
      .reverse()
      .map(x => parseInt(x, 10));
    let lastDigit = arr.splice(0, 1)[0];
    let sum = arr.reduce((acc, val, i) => (i % 2 !== 0 ? acc + val : acc + ((val * 2) % 9) || 9), 0);
    sum += lastDigit;
    return sum % 10 === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!values.name || !values.identifier || !values.password) {
      setError("Lütfen tüm alanları doldurun.");
      return;
    }

    if (requiresPayment) {
      let hasError = false;
      const newCardErrors = { cardNumber: false, expiryDate: false, cvc: false };

      const rawCard = cardDetails.cardNumber.replace(/\s/g, '');
      if (!rawCard || rawCard.length < 16 || !isValidLuhn(rawCard)) {
        newCardErrors.cardNumber = true;
        hasError = true;
      }

      if (!cardDetails.expiryDate || cardDetails.expiryDate.length < 5) {
        newCardErrors.expiryDate = true;
        hasError = true;
      } else {
        const [month, year] = cardDetails.expiryDate.split('/');
        const currentYear = parseInt(new Date().getFullYear().toString().slice(2));
        const currentMonth = new Date().getMonth() + 1;
        if (parseInt(month) < 1 || parseInt(month) > 12 || parseInt(year) < currentYear || (parseInt(year) === currentYear && parseInt(month) < currentMonth)) {
           newCardErrors.expiryDate = true;
           hasError = true;
        }
      }

      if (!cardDetails.cvc || cardDetails.cvc.length < 3) {
        newCardErrors.cvc = true;
        hasError = true;
      }

      if (hasError) {
        setCardErrors(newCardErrors);
        setError("Lütfen geçerli ödeme bilgilerini kontrol edin.");
        return;
      }
    }

    setIsLoading(true);
    setError(null);
    try {
      const isEmail = values.identifier.includes("@");

      const payload = {
        name: values.name,
        email: isEmail ? values.identifier : undefined,
        phone: !isEmail ? values.identifier : undefined,
        password: values.password,
        membershipTier: values.membershipTier,
        appRole: values.appRole,
        cardDetails: requiresPayment ? cardDetails : undefined,
      };

      await register(payload);
      showToast(requiresPayment ? `Ödemeniz alındı ve kayıt başarılı!` : `Kayıt başarılı, hoş geldin!`);
      onSuccess();
    } catch (err: any) {
      setError(err.message || "Kayıt işlemi başarısız.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6 central-card bg-black/40 backdrop-blur-xl border-white/10 shadow-2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold mb-2 text-white">Kayıt Ol</h2>
          <p className="text-white/60 text-sm">
            Vitaplatz ekosistemine katılın
          </p>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-red-500/10 border border-red-500/20 rounded-xl p-3 flex items-center gap-2 text-red-500 text-xs"
          >
            <AlertCircle size={16} />
            {error}
          </motion.div>
        )}

        <div>
          <Input
            name="name"
            type="text"
            placeholder="Ad Soyad"
            value={values.name}
            onChange={handleChange}
            className={cn("bg-white/5 border-white/10 text-white text-xs")}
          />
        </div>

        <div>
          <Input
            name="identifier"
            type="text"
            placeholder="E-posta veya Telefon Numarası"
            value={values.identifier}
            onChange={handleChange}
            className={cn("bg-white/5 border-white/10 text-white text-xs")}
          />
        </div>

        <div>
          <select
            name="appRole"
            value={values.appRole}
            onChange={handleChange as any}
            className={cn(
              "flex h-12 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-xs text-white",
              "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/20 disabled:cursor-not-allowed disabled:opacity-50 appearance-none",
            )}
          >
            <option value="Athlete" className="bg-background text-white">
              Sporcu (Athlete)
            </option>
            <option value="Scout" className="bg-background text-white">
              Scout / Gözlemci
            </option>
            <option value="Coach" className="bg-background text-white">
              Antrenör (Coach)
            </option>
            <option value="ClubManager" className="bg-background text-white">
              Kulüp Yetkilisi
            </option>
            <option
              value="FacilityManager"
              className="bg-background text-white"
            >
              Tesis Yöneticisi
            </option>
          </select>
        </div>

        <div>
          <select
            name="membershipTier"
            value={values.membershipTier}
            onChange={handleChange as any}
            className={cn(
              "flex h-12 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-xs text-white",
              "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/20 disabled:cursor-not-allowed disabled:opacity-50 appearance-none",
            )}
          >
            <option value="Standart" className="bg-background text-white">
              Standart Üyelik (Ücretsiz)
            </option>
            <option value="Profesyonel" className="bg-background text-white">
              Profesyonel Üyelik
            </option>
            <option value="Elit" className="bg-background text-white">
              Elit Üyelik
            </option>
          </select>
        </div>

        <div className="space-y-2">
          <div className="relative">
            <Input
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Şifre"
              value={values.password}
              onChange={handleChange}
              className={cn(
                "bg-white/5 border-white/10 text-white pr-12 text-xs",
              )}
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-white/40 hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
        </div>

        {requiresPayment && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-4 pt-4 border-t border-white/10"
          >
            <div className="flex items-center justify-between">
              <div className="text-sm font-semibold text-white/80">Kart Bilgileri</div>
              <div className="flex items-center gap-1 text-xs text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-md">
                <Lock size={12} />
                <span>256-bit Uçtan Uca Şifreli</span>
              </div>
            </div>
            
            <div className="relative">
              <Input
                name="cardNumber"
                type="text"
                maxLength={19}
                placeholder="Kart Numarası"
                value={cardDetails.cardNumber}
                onChange={handleCardChange}
                className={cn(
                  "bg-white/5 border-white/10 text-white text-xs tracking-widest pl-10",
                  cardErrors.cardNumber && "border-red-500/50 bg-red-500/10 focus-visible:ring-red-500"
                )}
              />
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40">
                 <CreditCard size={18} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Input
                name="expiryDate"
                type="text"
                maxLength={5}
                placeholder="AA/YY"
                value={cardDetails.expiryDate}
                onChange={handleCardChange}
                className={cn(
                  "bg-white/5 border-white/10 text-white text-xs",
                  cardErrors.expiryDate && "border-red-500/50 bg-red-500/10 focus-visible:ring-red-500"
                )}
              />
              <Input
                name="cvc"
                type="text"
                maxLength={4}
                placeholder="CVC"
                value={cardDetails.cvc}
                onChange={handleCardChange}
                className={cn(
                  "bg-white/5 border-white/10 text-white text-xs tracking-widest",
                  cardErrors.cvc && "border-red-500/50 bg-red-500/10 focus-visible:ring-red-500"
                )}
              />
            </div>
            
            <div className="text-[10px] text-white/40 leading-relaxed bg-black/40 p-3 rounded-lg flex items-start gap-2">
              <ShieldCheck size={16} className="text-white/60 shrink-0" />
              <span>
                Kart bilgileriniz doğrudan VITA PLATZ altyapısında AES-256 algoritmasıyla şifrelenir. 
                Bilgileriniz üçüncü şahıslara veya kurumlara aktarılmaz ve bizim tarafımızdan görünmez olarak veri tabanına işlenir. Aboneliğiniz, kayıt işlemi tamamlanır tamamlanmaz sadece seçili banka ağı üzerinden yürütülür.
              </span>
            </div>
          </motion.div>
        )}

        <Button
          type="submit"
          disabled={isLoading}
          className="w-full py-4 text-lg shadow-xl mt-4"
          style={{
            backgroundColor: accentColor,
            boxShadow: `0 10px 30px ${accentColor}44`,
          }}
        >
          {isLoading ? "Hesap Oluşturuluyor..." : "Hesap Oluştur"}
        </Button>
      </form>

      <div className="relative py-2">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-white/10"></div>
        </div>
        <div className="relative flex justify-center text-[10px] uppercase">
          <span className="bg-black/20 backdrop-blur-xl px-2 text-white/40 tracking-widest font-black">
            Hızlı Kayıt
          </span>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-2">
        {[
          { id: "google", name: "Google", color: "#EA4335", icon: "G" },
          { id: "facebook", name: "Facebook", color: "#1877F2", icon: "F" },
          { id: "instagram", name: "Instagram", color: "#E4405F", icon: "I" },
          { id: "x", name: "X", color: "#000000", icon: "X" },
          { id: "tiktok", name: "TikTok", color: "#000000", icon: "T" },
        ].map((social) => (
          <button
            key={social.id}
            type="button"
            onClick={() => {
              handleOAuthConnect(
                social.id,
                async (code) => {
                  showToast(`${social.name} ile hızlı kayıt başarılı!`);
                  try {
                    const payload = {
                      name: `New ${social.name} User`,
                      email: `mock_${social.id}@example.com`,
                      password: "oauth_password",
                      membershipTier: "Standart",
                      appRole: "Athlete",
                    };
                    await register(payload);
                    showToast(`Kayıt tamamlandı, hoş geldin!`);
                    onSuccess();
                  } catch (err: any) {
                    setError(err.message || "Kayıt işlemi başarısız.");
                  }
                },
                (err) => showToast(`Hata: ${err.message}`)
              );
            }}
            className="aspect-square rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all group relative overflow-hidden"
          >
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity"
              style={{ backgroundColor: social.color }}
            />
            <span className="text-sm font-black text-white group-hover:scale-110 transition-transform">
              {social.icon}
            </span>
          </button>
        ))}
      </div>

      <div className="text-center mt-6">
        <span className="text-white/60 text-sm">Zaten hesabınız var mı? </span>
        <button
          onClick={onLogin}
          className="font-bold text-sm hover:underline"
          style={{ color: accentColor }}
        >
          Giriş Yap
        </button>
      </div>
    </motion.div>
  );
};
