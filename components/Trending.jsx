import React, { useEffect } from "react";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import { fetchTrendsRequest } from "@/actions/news";
import rightIcon from "../public/images/carbon_arrow-down.png";
import Image from "next/image";

function Trending({ }) {
  const router = useRouter();
  const trends = useSelector((state) => state.news.trends);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchTrendsRequest());
  }, [dispatch]);

  const diffTime = (time) => {
    const backendDate = new Date(time);
    const currentDate = new Date();
    const timeDiffMs = currentDate - backendDate;
    const timeDiffHours = Math.floor(timeDiffMs / (1000 * 60 * 60));
    return timeDiffHours + " hours ago";
  };

  return (
    <div className="flex flex-col gap-2 font-montserrat">
      <h2 className={`font-bold text-2xl mb-6`}>
        Trending Now
      </h2>
      <div className='h-2 w-full flex gap-2'>
        <div
          className='h-2 w-[20%] sm:w-[15%] lg:w-[10%] bg-[#90C745] pl-2'
          style={{
            clipPath: 'polygon(0 0, 100% 0, 95% 100%, 0 100%)'
          }}
        >
        </div>
        <div className='flex-1 flex flex-col justify-between'>
          <div className='w-full flex flex-end pl-2'>
            <div className='h-[1px] w-full bg-[#D9D9D9] justify-end'>
            </div>
          </div>
          <div className='h-[1px] w-full bg-[#D9D9D9]'></div>
        </div>
      </div>
      {trends.map((item) => (
        <div className="flex  justify-between items-center px-1 py-2">
          <div className="flex gap-4">
            <div className="flex items-center min-w-[80px] min-h-[80px]">
              <Image
                src={item.news_image}
                className="w-[80px] h-[80px] rounded-lg"
                width={100}
                height={100}
              />
            </div>

            <div className="flex flex-col justify-between py-2">
              <div className="text-base font-semibold cursor-pointer line-clamp-2" onClick={() => router.push(`/news/${item.slug}`)}>
                {item.news_title}
              </div>
              <div className="text-xs">{diffTime(item.created_at)}</div>
            </div>
          </div>
          <Image
            src={rightIcon}
            className="w-[24px] h-[24px]"
            width={24}
            height={24}
          />
        </div>
      ))}
    </div>
  );
}

export default Trending;
