import React, { useState } from "react";
import { motion } from "motion/react";
import { Eye, EyeOff, AlertCircle } from "lucide-react";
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!values.name || !values.identifier || !values.password) {
      setError("Lütfen tüm alanları doldurun.");
      return;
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
      };

      await register(payload);
      showToast(`Kayıt başarılı, hoş geldin!`);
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
