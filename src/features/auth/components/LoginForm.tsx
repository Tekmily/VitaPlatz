import React, { useState } from "react";
import { motion } from "motion/react";
import { Eye, EyeOff, AlertCircle, ShieldCheck } from "lucide-react";
import { Button, Input } from "@/components/ui/UI";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AppContext";
import { useForm } from "@/hooks/useForm";

interface LoginFormProps {
  onSuccess: () => void;
  onRegister: () => void;
  onForgotPassword: () => void;
  accentColor: string;
  showToast: (msg: string) => void;
}

import { handleOAuthConnect } from "@/services/auth/oauthService";

export const LoginForm: React.FC<LoginFormProps> = ({
  onSuccess,
  onRegister,
  onForgotPassword,
  accentColor,
  showToast,
}) => {
  const { login } = useAuth();
  const [values, setValues] = useState(() => {
    const savedEmail = localStorage.getItem("v_remembered_email");
    return { email: savedEmail || "", password: "" };
  });
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(
    !!localStorage.getItem("v_remembered_email"),
  );
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      await login(values.email, values.password);

      if (rememberMe) {
        localStorage.setItem("v_remembered_email", values.email);
      } else {
        localStorage.removeItem("v_remembered_email");
      }

      showToast("Hoş geldin!");
      onSuccess();
    } catch (err: any) {
      setError(err.message);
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
          <h2 className="text-2xl font-bold mb-2 text-white">Hoş Geldiniz</h2>
          <p className="text-white/60 text-sm">
            Hesabınıza erişmek için bilgilerinizi girin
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
            name="email"
            type="text"
            placeholder="E-posta veya Telefon Numarası"
            value={values.email}
            onChange={handleChange}
            className={cn("bg-white/5 border-white/10 text-white text-xs")}
          />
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

        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setRememberMe(!rememberMe)}
              className="w-4 h-4 rounded border flex items-center justify-center transition-all"
              style={{
                backgroundColor: rememberMe
                  ? accentColor
                  : "rgba(255,255,255,0.05)",
                borderColor: rememberMe ? accentColor : "rgba(255,255,255,0.1)",
              }}
            >
              {rememberMe && <div className="w-2 h-2 bg-black rounded-sm" />}
            </button>
            <span className="text-[10px] text-white/40 uppercase font-bold tracking-widest">
              Beni Hatırla
            </span>
          </div>
          <button
            type="button"
            onClick={onForgotPassword}
            className="text-[10px] font-bold uppercase tracking-widest hover:underline"
            style={{ color: accentColor }}
          >
            Şifremi Unuttum
          </button>
        </div>

        <Button
          type="submit"
          disabled={isLoading}
          className="w-full py-4 text-lg shadow-xl"
          style={{
            backgroundColor: accentColor,
            boxShadow: `0 10px 30px ${accentColor}44`,
          }}
        >
          {isLoading ? "Giriş Yapılıyor..." : "Giriş Yap"}
        </Button>
      </form>

      <div className="space-y-3 mt-4 bg-white/5 border border-white/10 p-4 rounded-xl">
        <div className="text-[10px] text-white/50 uppercase tracking-widest text-center font-bold">
          Test Kullanıcıları
        </div>
        <div className="grid grid-cols-3 gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="text-[11px] h-9 bg-white/5 border-white/10 text-white/80"
            onClick={() => {
              setValues({ email: "yusuftekmil@vitaplatz.com", password: "password123" });
            }}
          >
            Admin (Yusuf)
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="text-[11px] h-9 bg-white/5 text-yellow-400 border-yellow-500/30"
            onClick={() => {
              setValues({ email: "ali@vitaplatz.com", password: "password123" });
            }}
          >
            Pro (Ali)
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="text-[11px] h-9 bg-white/5 text-purple-400 border-purple-500/30"
            onClick={() => {
              setValues({ email: "sude@vitaplatz.com", password: "password123" });
            }}
          >
            Elite (Sude)
          </Button>
        </div>
      </div>

      <div className="relative py-4">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-white/10"></div>
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-black/20 backdrop-blur-xl px-2 text-white/40 tracking-widest font-black">
            Veya Şununla Devam Et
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
                  showToast(`${social.name} ile başarılı giriş yapıldı!`);
                  try {
                    await login(
                      `mock_${social.id}@example.com`,
                      "password",
                    );
                    showToast(`${social.name} hesabıyla giriş yapıldı.`);
                    onSuccess();
                  } catch (err: any) {
                    showToast(err.message || "Giriş Başarısız.");
                  }
                },
                (err) => showToast(`Hata: ${err.message}`),
              );
            }}
            className="aspect-square rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all group relative overflow-hidden"
          >
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity"
              style={{ backgroundColor: social.color }}
            />
            <span className="text-lg font-black text-white group-hover:scale-110 transition-transform">
              {social.icon}
            </span>
          </button>
        ))}
      </div>

      <div className="text-center mt-6">
        <span className="text-white/60 text-sm">Hesabınız yok mu? </span>
        <button
          onClick={onRegister}
          className="font-bold text-sm hover:underline"
          style={{ color: accentColor }}
        >
          Hesap Oluştur
        </button>
      </div>
    </motion.div>
  );
};
