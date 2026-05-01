import React, { useState } from "react";
import { motion } from "motion/react";
import { Eye, EyeOff, AlertCircle, ShieldCheck } from "lucide-react";
import { Button, Input } from "@/components/ui/UI";
import { cn } from "@/lib/utils";
import { VIRTUAL_DB } from "../services/auth.service";
import { useAuth } from "@/context/AppContext";
import { useForm } from "@/hooks/useForm";

interface LoginFormProps {
  onSuccess: () => void;
  onRegister: () => void;
  onForgotPassword: () => void;
  accentColor: string;
  showToast: (msg: string) => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({
  onSuccess,
  onRegister,
  onForgotPassword,
  accentColor,
  showToast,
}) => {
  const { login } = useAuth();
  const { values, handleChange } = useForm({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      await login(values.email, values.password);
      // Wait for React to re-render, show toast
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

      {/* Test Credentials inside LoginForm */}
      <div className="mt-8 p-6 bg-white/5 rounded-3xl border border-white/5 backdrop-blur-md">
        <h3 className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck size={14} className="text-lime-primary" /> Test Erişim
          </div>
        </h3>
        <div className="space-y-2 max-h-[200px] overflow-y-auto pr-3 custom-scrollbar">
          {VIRTUAL_DB.users.map((cred) => (
            <div
              key={cred.email}
              className="group flex flex-col gap-1 p-3 bg-black/20 hover:bg-white/5 rounded-2xl border border-white/5 transition-all cursor-pointer"
              onClick={() => {
                handleChange({
                  target: { name: "email", value: cred.email },
                } as any);
                handleChange({
                  target: { name: "password", value: cred.password },
                } as any);
                showToast(`${cred.name} bilgileri yüklendi.`);
              }}
            >
              <div className="flex justify-between items-center text-[10px]">
                <span className="font-bold text-white/80">{cred.name}</span>
                <span className="text-[8px] uppercase text-lime-primary/60">
                  {cred.appRole}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
