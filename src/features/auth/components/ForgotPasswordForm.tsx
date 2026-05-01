import React, { useState } from "react";
import { motion } from "motion/react";
import { AlertCircle, CheckCircle } from "lucide-react";
import { Button, Input } from "@/components/ui/UI";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AppContext";
import { useForm } from "@/hooks/useForm";

interface ForgotPasswordFormProps {
  onLogin: () => void;
  accentColor: string;
}

export const ForgotPasswordForm: React.FC<ForgotPasswordFormProps> = ({
  onLogin,
  accentColor,
}) => {
  const { resetPassword } = useAuth();
  const { values, handleChange } = useForm({ identifier: "" });
  const [error, setError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!values.identifier) {
      setError("Lütfen e-posta adresinizi veya telefon numaranızı girin.");
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      await resetPassword(values.identifier);
      setIsSuccess(true);
    } catch (err: any) {
      setError(err.message || "Bir hata oluştu.");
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
      {!isSuccess ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold mb-2 text-white">
              Şifre Kurtarma
            </h2>
            <p className="text-white/60 text-sm">
              Şifrenizi sıfırlamak için e-posta adresinizi veya telefon
              numaranızı girin.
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
              name="identifier"
              type="text"
              placeholder="E-posta veya Telefon Numarası"
              value={values.identifier}
              onChange={handleChange}
              className={cn("bg-white/5 border-white/10 text-white text-xs")}
            />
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
            {isLoading ? "Gönderiliyor..." : "Doğrulama Gönder"}
          </Button>
        </form>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-6"
        >
          <div className="flex justify-center mb-6">
            <CheckCircle size={64} className="text-lime-primary" />
          </div>
          <h2 className="text-xl font-bold mb-4 text-white">
            Doğrulama Gönderildi
          </h2>
          <p className="text-white/60 text-sm mb-8">
            E-posta adresinize veya telefonunuza gelen şifre sıfırlama
            bağlantısına tıklayarak şifrenizi yenileyebilirsiniz.
          </p>

          <Button
            onClick={onLogin}
            className="w-full py-4 shadow-xl"
            style={{
              backgroundColor: accentColor,
              boxShadow: `0 10px 30px ${accentColor}44`,
            }}
          >
            Giriş Ekranına Dön
          </Button>
        </motion.div>
      )}

      {!isSuccess && (
        <div className="text-center mt-6">
          <button
            onClick={onLogin}
            className="font-bold text-sm hover:underline"
            style={{ color: accentColor }}
          >
            Giriş Ekranına Dön
          </button>
        </div>
      )}
    </motion.div>
  );
};
