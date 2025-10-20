import { addDoc, deleteDoc, doc, getDocs } from 'firebase/firestore';
import { useQuery } from '@tanstack/react-query';
import { deleteCollection, optionCollectionRef } from '../../firebase/config';
import type { Option } from '@/types';
import { TrashIcon } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router';

export default function AdminPage() {
  const navigate = useNavigate();
  const { data: options, refetch } = useQuery({
    queryKey: ['options'],
    queryFn: async () => {
      const querySnapshot = await getDocs(optionCollectionRef);
      const data = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      console.log(data);
      return data as Option[];
    },
  });

  const [label, setLabel] = useState('');

  const addItem = () => {
    addDoc(optionCollectionRef, { label });
    setLabel('');
    refetch();
  };

  const removeItem = (id: string) => {
    deleteDoc(doc(optionCollectionRef, id));
    refetch();
  };

  const deleteAllOptions = async () => {
    await deleteCollection('options');
    refetch();
  };

  const deleteAllVotes = async () => {
    await deleteCollection('voters');
    refetch();
  };

  return (
    <div className='flex flex-col items-center py-16'>
      <div className='flex flex-col gap-2 w-[500px]'>
        <div className='flex gap-2'>
          <Button onClick={() => navigate('/admin')}>Admin</Button>
          <Button onClick={() => navigate('/chart')}>Chart</Button>
        </div>
        <Input
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addItem()}
        />

        <Button className='mt-2' onClick={addItem}>
          Add
        </Button>
        <Button className='mt-2' variant='destructive' onClick={deleteAllOptions}>
          Delete all options
        </Button>
        <Button className='mt-2' variant='destructive' onClick={deleteAllVotes}>
          Delete all votes
        </Button>
        <div className='mt-2' />
        {options?.map((option) => (
          <div
            key={option.id}
            className='flex justify-between items-center px-4 py-2 border border-border rounded-lg'
          >
            <label htmlFor={option.id} className='ml-2'>
              {option.label}
            </label>
            <TrashIcon onClick={() => removeItem(option.id)} />
          </div>
        ))}
      </div>
    </div>
  );
}
