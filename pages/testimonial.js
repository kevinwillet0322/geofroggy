
import dynamic from 'next/dynamic';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTestimonialRequest } from '@/actions/home';
const Testimonials = dynamic(() => import('@/components/testimonials'));

export default function Home() {
  const data = useSelector((state) => state.home.testimonial);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchTestimonialRequest());
  }, [dispatch]);

  return (
    <div className="mx-auto font-lexend">
      <Testimonials data={data} />
    </div>
  );
}
