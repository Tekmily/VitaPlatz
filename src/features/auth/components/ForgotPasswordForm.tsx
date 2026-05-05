import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, AlertCircle, Mail, Send, CheckCircle2 } from "lucide-react";
import { Button, Input } from "@/components/ui/UI";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AppContext";

interface ForgotPasswordFormProps {
  onBack: () => void;
  accentColor: string;
  showToast: (msg: string) => void;
}

export const ForgotPasswordForm: React.FC<ForgotPasswordFormProps> = ({
  onBack,
  accentColor,
  showToast,
}) => {
  const { resetPassword } = useAuth();
  const [identifier, setIdentifier] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier) {
      setError("Lütfen e-posta veya telefon numaranızı girin.");
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      await resetPassword(identifier);
      setIsSent(true);
      showToast("Şifre sıfırlama bağlantısı gönderildi!");
    } catch (err: any) {
      setError(err.message || "İşlem başarısız oldu.");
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
      <div className="flex items-center gap-2 mb-4">
        <button 
          onClick={onBack}
          className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/60 hover:text-white"
        >
          <ArrowLeft size={20} />
        </button>
        <h2 className="text-xl font-bold text-white">Şifre Kurtarma</h2>
      </div>

      {isSent ? (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-8 space-y-4"
        >
          <div className="w-16 h-16 bg-emerald-500/20 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 size={32} />
          </div>
          <h3 className="text-lg font-bold text-white h-auto">Bağlantı Gönderildi!</h3>
          <p className="text-sm text-white/60">
            {identifier} adresine bir şifre sıfırlama bağlantısı gönderdik. Lütfen gelen kutunuzu (ve spam klasörünü) kontrol edin.
          </p>
          <Button 
            className="w-full mt-6" 
            onClick={onBack}
            style={{ backgroundColor: accentColor }}
          >
            Giriş Ekranına Dön
          </Button>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <p className="text-white/60 text-sm mb-6">
            Hesabınıza kayıtlı e-posta adresinizi veya telefon numaranızı girin. Size şifrenizi sıfırlamanız için bir bağlantı göndereceğiz.
          </p>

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

          <div className="relative">
            <Input
              type="text"
              placeholder="E-posta veya Telefon"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              className="bg-white/5 border-white/10 text-white pl-10 h-14"
            />
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40">
              <Mail size={18} />
            </div>
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full py-4 text-lg shadow-xl mt-4 flex items-center justify-center gap-2"
            style={{
              backgroundColor: accentColor,
              boxShadow: `0 10px 30px ${accentColor}44`,
            }}
          >
            {isLoading ? "Gönderiliyor..." : (
              <>
                <Send size={18} /> Bağlantı Gönder
              </>
            )}
          </Button>
        </form>
      )}
    </motion.div>
  );
};
