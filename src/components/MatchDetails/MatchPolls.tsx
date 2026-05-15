import React, { useState, useEffect } from 'react';
import { Button } from '../ui/UI';
import { useAppContext } from '@/context/AppContext';
import axios from 'axios';

interface PollOption {
  id: string;
  optionText: string;
}

interface Poll {
  id: string;
  question: string;
  options: PollOption[];
}

interface MatchPollsProps {
  matchId: string;
}

export const MatchPolls: React.FC<MatchPollsProps> = ({ matchId }) => {
  const [polls, setPolls] = useState<Poll[]>([]);
  const { currentUser, showToast } = useAppContext();

  useEffect(() => {
    fetchPolls();
  }, [matchId]);

  const fetchPolls = async () => {
    try {
      const response = await axios.get(`/api/v1/polls/match/${matchId}`);
      setPolls(response.data);
    } catch (e) {
      console.error(e);
    }
  };

  const castVote = async (pollId: string, optionId: string) => {
    if (!currentUser) return;
    try {
      await axios.post(`/api/v1/polls/${pollId}/vote?userId=${currentUser.id}&optionId=${optionId}`);
      showToast('Oyunuz kaydedildi!');
      fetchPolls();
    } catch (e) {
      showToast('Oy verme işlemi başarısız.');
    }
  };

  return (
    <div className="space-y-4">
      {polls.map(poll => (
        <div key={poll.id} className="central-card !p-4">
          <h4 className="font-bold mb-3">{poll.question}</h4>
          <div className="grid gap-2">
            {poll.options.map((opt: any) => (
              <Button key={opt.id} variant="outline" onClick={() => castVote(poll.id, opt.id)}>
                {opt.optionText}
              </Button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
