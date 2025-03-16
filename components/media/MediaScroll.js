import Image from 'next/image';
import Link from 'next/link';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useRef } from 'react';

const MediaScroll = ({ data, loading }) => {
    const sliderRef = useRef(null);

    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        arrows: false,
        autoplay: true,
        autoplaySpeed: 3000,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1
                }
            },
            {
                breakpoint: 640,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ]
    };

    const goToPrev = () => {
        if (sliderRef.current) {
            sliderRef.current.slickPrev();
        }
    };

    const goToNext = () => {
        if (sliderRef.current) {
            sliderRef.current.slickNext();
        }
    };

    if (loading) {
        return (
            <div className="flex gap-4 overflow-hidden">
                {[1, 2, 3].map((i) => (
                    <div
                        key={i}
                        className="flex-none w-72 h-64 bg-gray-200 animate-pulse rounded-lg"
                    ></div>
                ))}
            </div>
        );
    }

    if (!data?.length) {
        return null;
    }

    return (
        <div className="relative">
            <div className="px-2">
                <Slider ref={sliderRef} {...settings}>
                    {data.map((item) => (
                        <div key={item.id} className="px-2">
                            <Link
                                href={`/media/${item.slug}`}
                                className="block group"
                            >
                                <div className="relative h-64 rounded-lg overflow-hidden mb-3">
                                    <Image
                                        src={item.photo}
                                        alt={item.title}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                </div>
                                <h3 className="font-semibold text-lg mb-1 group-hover:text-blue-500 line-clamp-1">
                                    {item.title}
                                </h3>
                                <p className="text-gray-600 text-sm line-clamp-2">
                                    {item.excerpt}
                                </p>
                            </Link>
                        </div>
                    ))}
                </Slider>
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-center gap-4 mt-6">
                <button
                    onClick={goToPrev}
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-[#A5F632] text-black hover:bg-blue-600 transition-colors"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 19l-7-7 7-7"
                        />
                    </svg>
                </button>
                <button
                    onClick={goToNext}
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-[#A5F632] text-black hover:bg-blue-600 transition-colors"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                        />
                    </svg>
                </button>
            </div>
        </div>
    );
};

export default MediaScroll;