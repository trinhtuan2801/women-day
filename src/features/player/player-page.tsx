import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import type { Option } from '@/types';
import { useQuery } from '@tanstack/react-query';
import { addDoc, getDocs } from 'firebase/firestore';
import { useState } from 'react';
import { optionCollectionRef, voterCollectionRef } from '../../firebase/config';

export default function PlayerPage() {
  const {
    data: options,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: ['options'],
    queryFn: async () => {
      const querySnapshot = await getDocs(optionCollectionRef);
      const data = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      console.log(data);
      return data as Option[];
    },
  });

  const [checkedList, setCheckedList] = useState<string[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const reset = () => {
    setCheckedList([]);
    refetch();
    setIsSubmitted(false);
  };

  const submit = async () => {
    await addDoc(voterCollectionRef, {
      vote_for: checkedList,
    });
    setIsSubmitted(true);
  };

  return (
    <div className='flex flex-col items-center py-16'>
      <div className='flex flex-col gap-2 w-[500px]'>
        {options?.map((option) => (
          <div
            key={option.id}
            className='flex items-center px-4 py-2 border border-border rounded-lg'
            onClick={() => {
              if (isSubmitted) return;
              const isChecked = checkedList.includes(option.id);
              if (isChecked) {
                setCheckedList((prev) => prev.filter((id) => id !== option.id));
              } else {
                if (checkedList.length === 3) return;
                setCheckedList((prev) => [...prev, option.id]);
              }
            }}
          >
            <Checkbox id={option.id} checked={checkedList.includes(option.id)} />
            <label htmlFor={option.id} className='ml-2'>
              {option.label}
            </label>
          </div>
        ))}
        <Button className='self-stretch mt-2' onClick={submit} disabled={isFetching || isSubmitted}>
          Submit
        </Button>
        <Button className='self-stretch mt-2 ' variant='destructive' onClick={reset}>
          Reset
        </Button>
      </div>
    </div>
  );
}
