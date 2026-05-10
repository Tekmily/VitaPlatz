import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Eye, EyeOff, AlertCircle, CreditCard, Lock, ShieldCheck, Check, Info } from "lucide-react";
import { Button, Input } from "@/components/ui/UI";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AppContext";
import { useForm } from "@/hooks/useForm";
import { handleOAuthConnect } from '@/services/auth/oauthService';
import { DataRepository } from "@/services/api/repository";

interface RegisterFormProps {
  onSuccess: () => void;
  onLogin: () => void;
  accentColor: string;
  showToast: (msg: string) => void;
}

export const RegisterForm: React.FC<RegisterFormProps> = ({
  onSuccess,
  onLogin,
  accentColor,
  showToast,
}) => {
  const { register, login } = useAuth();
  const { values, handleChange, setValues } = useForm({
    name: "",
    username: "",
    email: "",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
    membershipTier: "Standart",
    appRole: "Athlete",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  
  const [usernameStatus, setUsernameStatus] = useState<'idle' | 'checking' | 'available' | 'taken'>('idle');
  const [usernameSuggestions, setUsernameSuggestions] = useState<string[]>([]);
  const [isManualUsername, setIsManualUsername] = useState(false);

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

  // Password strength calculation
  const evaluatePasswordStrength = (pass: string) => {
    let score = 0;
    if (pass.length === 0) return { score: 0, color: 'bg-white/10', text: '' };
    if (pass.length >= 8) score += 1;
    if (/[A-Z]/.test(pass)) score += 1;
    if (/[a-z]/.test(pass)) score += 1;
    if (/[0-9]/.test(pass)) score += 1;
    if (/[^A-Za-z0-9]/.test(pass)) score += 1;

    if (score <= 2) return { score, color: 'bg-red-500', text: 'Zayıf' };
    if (score === 3 || score === 4) return { score, color: 'bg-yellow-500', text: 'İyi' };
    return { score, color: 'bg-emerald-500', text: 'Profesyonel' };
  };

  const passStrength = evaluatePasswordStrength(values.password);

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
  const formatExpiry = (value: string, oldValue: string) => {
    if (oldValue.length === 3 && oldValue.endsWith('/') && value.length === 2 && value === oldValue.substring(0, 2)) {
      return value.substring(0, 1);
    }
    let v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 1) {
      const firstDigit = parseInt(v.substring(0, 1));
      if (v.length === 1 && firstDigit > 1) {
        v = `0${firstDigit}`;
      } else if (v.length >= 2) {
        const month = parseInt(v.substring(0, 2));
        if (month > 12) {
          v = `12${v.substring(2)}`;
        } else if (month === 0) {
          v = `01${v.substring(2)}`;
        }
      }
    }
    if (v.length >= 2) {
      return `${v.substring(0, 2)}/${v.substring(2, 4)}`;
    }
    return v;
  };

  const handleCardChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let { name, value } = e.target;
    if (name === "cardNumber") value = formatCardNumber(value);
    if (name === "expiryDate") value = formatExpiry(value, cardDetails.expiryDate);
    if (name === "cvc") value = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    setCardDetails(prev => ({ ...prev, [name]: value }));
    setCardErrors(prev => ({ ...prev, [name]: false })); 
  };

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

  const generateBaseUsername = (nameText: string) => {
    const trMap: Record<string, string> = { 'ç': 'c', 'ğ': 'g', 'ı': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u', 'Ç': 'C', 'Ğ': 'G', 'İ': 'I', 'Ö': 'O', 'Ş': 'S', 'Ü': 'U' };
    return nameText
      .toLowerCase()
      .trim()
      .replace(/[çğıöşüÇĞİÖŞÜ]/g, (m) => trMap[m])
      .replace(/[^a-z0-9]/g, '')
      .substring(0, 20);
  };

  const checkUsernameUniqueness = async (u: string) => {
    if (!u) return setUsernameStatus('idle');
    setUsernameStatus('checking');
    try {
      const res = await DataRepository.auth.checkUsername(u);
      if (res.exists) {
        setUsernameStatus('taken');
        setUsernameSuggestions(res.suggestions || []);
      } else {
        setUsernameStatus('available');
        setUsernameSuggestions([]);
      }
    } catch {
      setUsernameStatus('idle'); 
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (values.username) {
        checkUsernameUniqueness(values.username);
      } else {
        setUsernameStatus('idle');
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [values.username]);

  useEffect(() => {
    if (!isManualUsername && values.name) {
       const mapped = generateBaseUsername(values.name);
       if (mapped !== values.username) {
         setValues(prev => ({ ...prev, username: mapped }));
       }
    }
  }, [values.name, isManualUsername, setValues, values.username]);

  const handleUsernameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsManualUsername(true);
    handleChange(e);
  };

  const applySuggestion = (suggestion: string) => {
    setIsManualUsername(true);
    setValues(prev => ({ ...prev, username: suggestion }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!values.name || !values.username || !values.email || !values.phoneNumber || !values.password || !values.confirmPassword) {
      setError("Lütfen tüm alanları doldurun.");
      return;
    }

    if (usernameStatus === 'taken' || usernameStatus === 'checking') {
      setError("Geçerli ve uygun bir kullanıcı adı seçmelisiniz.");
      return;
    }

    if (passStrength.score < 5) {
      setError("Şifreniz yeterince güçlü değil. (En az 8 karakter, büyük harf, küçük harf, rakam ve özel karakter içermelidir)");
      return;
    }

    if (values.password !== values.confirmPassword) {
      setError("Şifreler eşleşmiyor.");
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
      const payload = {
        name: values.name,
        username: values.username,
        email: values.email,
        phoneNumber: values.phoneNumber,
        password: values.password,
        confirmPassword: values.confirmPassword,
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

        <div className="space-y-2">
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 text-xs font-bold">@</span>
            <Input
              name="username"
              type="text"
              placeholder="Kullanıcı Adı"
              value={values.username}
              onChange={handleUsernameChange}
              className={cn(
                "bg-white/5 border-white/10 text-white text-xs pl-8 pr-10",
                usernameStatus === 'taken' && "border-red-500/50 bg-red-500/10 focus-visible:ring-red-500",
                usernameStatus === 'available' && "border-emerald-500/50 bg-emerald-500/10"
              )}
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
               {usernameStatus === 'checking' && <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />}
               {usernameStatus === 'taken' && <AlertCircle size={16} className="text-red-500" />}
               {usernameStatus === 'available' && <Check size={16} className="text-emerald-500" />}
            </div>
          </div>
          
          {usernameStatus === 'taken' && usernameSuggestions.length > 0 && (
             <motion.div 
               initial={{ opacity: 0, height: 0 }} 
               animate={{ opacity: 1, height: 'auto' }} 
               className="text-[10px] space-y-2"
             >
               <span className="text-red-400">Bu kullanıcı adı alınmış. Öneriler:</span>
               <div className="flex flex-wrap gap-2">
                 {usernameSuggestions.map(s => (
                   <button 
                     key={s} 
                     type="button" 
                     onClick={() => applySuggestion(s)}
                     className="px-2 py-1 bg-white/5 hover:bg-white/10 text-white/80 rounded border border-white/10 transition-colors"
                   >
                     @{s}
                   </button>
                 ))}
               </div>
             </motion.div>
          )}

          <div className="flex items-start gap-1.5 text-[10px] text-white/40 bg-black/20 p-2 rounded-md">
            <Info size={12} className="shrink-0 mt-0.5" />
            <span>Kullanıcı adınız kayıttan sonra Profil ayarlarınız üzerinde bir daha değiştirilemez.</span>
          </div>
        </div>

        <div>
          <Input
            name="email"
            type="email"
            placeholder="E-posta Adresi"
            value={values.email}
            onChange={handleChange}
            className={cn("bg-white/5 border-white/10 text-white text-xs")}
          />
        </div>

        <div>
          <Input
            name="phoneNumber"
            type="tel"
            placeholder="Telefon Numarası (Örn: +905...)"
            value={values.phoneNumber}
            onChange={handleChange}
            className={cn("bg-white/5 border-white/10 text-white text-xs")}
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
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
              <option value="Athlete" className="bg-background text-white">Sporcu (Athlete)</option>
              <option value="Scout" className="bg-background text-white">Scout / Gözlemci</option>
              <option value="Coach" className="bg-background text-white">Antrenör (Coach)</option>
              <option value="ClubManager" className="bg-background text-white">Kulüp Yetkilisi</option>
              <option value="FacilityManager" className="bg-background text-white">Tesis Yöneticisi</option>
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
              <option value="Standart" className="bg-background text-white">Standart</option>
              <option value="Profesyonel" className="bg-background text-white">Profesyonel</option>
              <option value="Elit" className="bg-background text-white">Elit Üyelik</option>
            </select>
          </div>
        </div>

        <div className="space-y-4">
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
            {/* Password Strength Meter */}
            {values.password && (
              <div className="space-y-1">
                <div className="flex gap-1 h-1.5">
                  {[1, 2, 3, 4, 5].map(step => (
                     <div 
                       key={step} 
                       className={cn("h-full flex-1 rounded-full transition-all duration-300", 
                         step <= passStrength.score ? passStrength.color : "bg-white/10"
                       )}
                     />
                  ))}
                </div>
                <div className="text-[10px] text-right font-medium" style={{color: passStrength.score > 2 ? '#10b981' : '#ef4444'}}>
                   {passStrength.text}
                </div>
              </div>
            )}
          </div>

          <div className="relative">
            <Input
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Şifreyi Onayla"
              value={values.confirmPassword}
              onChange={handleChange}
              className={cn(
                "bg-white/5 border-white/10 text-white pr-12 text-xs",
                (values.confirmPassword && values.password !== values.confirmPassword) && "border-red-500/50 bg-red-500/10 focus-visible:ring-red-500"
              )}
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="text-white/40 hover:text-white transition-colors"
              >
                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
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
              <div className="flex items-center gap-1 text-[10px] text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-md mb-1">
                <Lock size={10} />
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

      <div className="grid grid-cols-3 gap-2">
        {[
          { id: "google", name: "Google", color: "#EA4335", icon: "G" },
          { id: "instagram", name: "Instagram", color: "#E4405F", icon: "I" },
          { id: "tiktok", name: "TikTok", color: "#000000", icon: "T" },
        ].map((social) => (
          <button
            key={social.id}
            type="button"
            onClick={() => {
              handleOAuthConnect(
                social.id,
                async (code) => {
                  showToast(`${social.name} ile kayıt işlemine başlanıyor...`);
                  try {
                    const { authService } = await import('@/services/auth/authService');
                    const user = await authService.oauthLogin(social.id, code);
                    await login(user.email);
                    showToast(`${social.name} ile başarılı şekilde kayıt olundu ve giriş yapıldı!`);
                    onSuccess();
                  } catch (err: any) {
                    showToast(err.message || "Giriş Başarısız.");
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
