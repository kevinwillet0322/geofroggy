
import dynamic from 'next/dynamic';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCelebrateCulturesRequest } from '@/actions/celebrateculture';
const CelebrateCulutures = dynamic(() => import('@/components/celebrateCultures'));

export default function Home() {
  const data = useSelector((state) => state.cultures.cultures);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchCelebrateCulturesRequest());
  }, [dispatch]);

  return (
    <div className="mx-auto font-lexend">
      <CelebrateCulutures data={data} />
    </div>
  );
}
