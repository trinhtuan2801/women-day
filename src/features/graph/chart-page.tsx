import type { Option } from '@/types';
import { useQuery } from '@tanstack/react-query';
import { getDocs } from 'firebase/firestore';
import { useMemo } from 'react';
import { optionCollectionRef, voterCollectionRef } from '../../firebase/config';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router';

type Vote = {
  id: string;
  vote_for: string[];
};

export default function GraphPage() {
  const navigate = useNavigate();
  const { data: votes } = useQuery({
    queryKey: ['votes'],
    queryFn: async () => {
      const querySnapshot = await getDocs(voterCollectionRef);
      const data = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      return data as Vote[];
    },
  });

  const { data: options } = useQuery({
    queryKey: ['options'],
    queryFn: async () => {
      const querySnapshot = await getDocs(optionCollectionRef);
      const data = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      return data as Option[];
    },
  });

  const voteMap = useMemo(() => {
    if (!options || !votes) return {};
    const map = options.reduce((acc, option) => {
      acc[option.id] = 0;
      return acc;
    }, {} as Record<string, number>);

    votes.forEach((vote) => {
      vote.vote_for.forEach((optionId) => {
        map[optionId]++;
      });
    });

    return map;
  }, [options, votes]);

  const chartData = useMemo(() => {
    if (!options || !voteMap) return [];
    return options
      .map((option) => ({
        label: option.label,
        value: voteMap[option.id],
      }))
      .sort((a, b) => b.value - a.value);
  }, [options, voteMap]);

  const totalVotes = useMemo(() => {
    if (!chartData) return 0;
    return chartData.reduce((acc, option) => acc + option.value, 0);
  }, [chartData]);

  return (
    <div className='flex flex-col items-center py-16'>
      <div className='flex flex-col gap-2 w-[500px]'>
        <div className='flex gap-2 mb-4'>
          <Button onClick={() => navigate('/admin')}>Admin</Button>
          <Button onClick={() => navigate('/chart')}>Chart</Button>
        </div>
        {chartData.map(({ label, value }) => {
          const getRandomColor = () => {
            const hue = Math.floor(Math.random() * 360); // Full color wheel
            const saturation = Math.floor(Math.random() * 30) + 70; // 70–100% saturation
            const lightness = Math.floor(Math.random() * 20) + 50; // 50–70% lightness
            return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
          };
          const color = getRandomColor();
          return (
            <div className='flex'>
              <div>{label}</div>
              <div
                className='ml-4'
                style={{ width: `${(value / totalVotes) * 100}%`, backgroundColor: color }}
              ></div>
              <div className='ml-2'>{value}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
