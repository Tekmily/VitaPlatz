import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, X as XIcon } from 'lucide-react';
import { Button, Avatar } from '../ui/UI';
import { useAppContext } from '@/context/AppContext';
import axios from 'axios';

interface FollowRequestsModalProps {
  onClose: () => void;
}

export const FollowRequestsModal: React.FC<FollowRequestsModalProps> = ({ onClose }) => {
  const { currentUser, updateCurrentUser, showToast, accentColor } = useAppContext();
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (currentUser?.id) {
      axios.get(`/api/v1/users/${currentUser.id}/follow-requests`)
        .then(res => {
          setRequests(res.data);
          setLoading(false);
        })
        .catch(err => {
          console.error(err);
          setLoading(false);
        });
    }
  }, [currentUser?.id]);

  const handleAction = async (requestId: string, accept: boolean) => {
    try {
      await axios.post(`/api/v1/users/${currentUser.id}/follow-requests/${requestId}/${accept ? 'approve' : 'reject'}`);
      
      const req = requests.find(r => r.id === requestId);
      setRequests(prev => prev.filter(r => r.id !== requestId));
      
      if (accept && req) {
         updateCurrentUser({
             ...currentUser,
             followers: [...(currentUser.followers || []), req.requester.id]
         });
      }

      showToast(accept ? 'İstek kabul edildi' : 'İstek reddedildi');
    } catch (e) {
      showToast('İşlem başarısız');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-sm bg-background-dark border border-text-primary/10 cut-corner overflow-hidden flex flex-col max-h-[80vh]"
      >
        <div className="p-4 border-b border-text-primary/10 flex items-center justify-between sticky top-0 bg-background-dark/95 backdrop-blur-sm z-10">
          <h2 className="font-black italic tracking-widest uppercase text-sm">Takip İstekleri</h2>
          <Button variant="ghost" size="sm" onClick={onClose} className="p-1 h-auto text-text-primary/60 hover:text-white">
            <X size={16} />
          </Button>
        </div>

        <div className="p-4 overflow-y-auto min-h-[200px]">
          {loading ? (
            <div className="flex h-full items-center justify-center">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2" style={{ borderColor: accentColor }} />
            </div>
          ) : requests.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-text-primary/40 text-center space-y-2 py-8">
              <p className="text-xs uppercase tracking-widest font-black">Bekleyen İstek Yok</p>
            </div>
          ) : (
            <div className="space-y-4">
              {requests.map((req) => (
                <div key={req.id} className="flex items-center justify-between p-3 rounded-2xl bg-text-primary/5 border border-text-primary/5">
                  <div className="flex items-center gap-3">
                    <Avatar src={req.requester.avatarUrl || req.requester.profileImage || `https://i.pravatar.cc/150?u=${req.requester.id}`} size="md" />
                    <div>
                      <div className="font-bold text-sm text-text-primary">{req.requester.name || req.requester.username}</div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                     <Button 
                        variant="primary" 
                        className="w-8 h-8 p-0 flex items-center justify-center"
                        style={{ backgroundColor: accentColor }}
                        onClick={() => handleAction(req.id, true)}
                     >
                        <Check size={14} />
                     </Button>
                     <Button 
                        variant="ghost" 
                        className="w-8 h-8 p-0 flex items-center justify-center text-red-500 hover:bg-red-500/10"
                        onClick={() => handleAction(req.id, false)}
                     >
                        <XIcon size={14} />
                     </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
