import Image from 'next/image';
import Link from 'next/link';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import CelebrateReadMoreButton from "../reusable/CelebrateReadMoreButton";
import { useRouter } from 'next/router';

const MediaRelease = ({ data, coverData, loading }) => {
    const router = useRouter();

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    const settings = {
        dots: false,
        infinite: true,
        slidesToShow: 2,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        arrows: false,
        speed: 500,
        cssEase: "linear",
        vertical: true,
        verticalSwiping: true,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    vertical: false,
                    verticalSwiping: false,
                    slidesToShow: 2,
                }
            },
            {
                breakpoint: 640,
                settings: {
                    vertical: false,
                    verticalSwiping: false,
                    slidesToShow: 1,
                }
            }
        ]
    };

    if (loading) {
        return (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="h-96 bg-gray-200 animate-pulse rounded-lg"></div>
                <div className="space-y-4">
                    {[1, 2].map((i) => (
                        <div key={i} className="h-44 bg-gray-200 animate-pulse rounded-lg"></div>
                    ))}
                </div>
            </div>
        );
    }

    if (!data?.length || !coverData) {
        return null;
    }

    return (
        <div className='flex flex-col gap-4'>
            <div className='flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 sm:gap-0'>
                <div className='text-2xl sm:text-3xl font-black font-montserrat [-webkit-text-stroke:_1px_black]'>
                    Latest Media Releases
                </div>
                <div className='self-end sm:self-auto'>
                    <CelebrateReadMoreButton
                        title={"READ MORE"}
                        backgroundColor={"#A5F632"}
                        borderColor={"#A5F632"}
                        color1="black"
                        onClick={() => router.push(`/celebrate-culture`)}
                    />
                </div>
            </div>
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
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Large Featured Release */}
                <Link href={'#'} className="group">
                    <div className="relative h-96 lg:h-[700px] rounded-lg overflow-hidden">
                        <Image
                            src={coverData.photo}
                            alt={coverData.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent">
                            <div className="absolute bottom-0 left-0 p-6">
                                <div className="flex items-center gap-3 mb-3">
                                    <span className="inline-block px-3 py-1 bg-blue-500 text-white text-sm rounded-full">
                                        Featured Release
                                    </span>
                                    <span className="text-white/90 text-sm font-medium">
                                        {formatDate(coverData.date)}
                                    </span>
                                </div>
                                <h2 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-300">
                                    {coverData.title}
                                </h2>
                                <p className="text-gray-200 line-clamp-2">
                                    {coverData.excerpt}
                                </p>
                            </div>
                        </div>
                    </div>
                </Link>

                {/* Carousel for Smaller Release Items */}
                <div className="lg:h-[700px] sm:px-0">
                    <Slider {...settings}>
                        {data.map((item) => (
                            <div key={item.id} className="pb-4 px-2">
                                <Link
                                    href={`/media/${item.slug}`}
                                    className="block group"
                                >
                                    <div className="relative h-[340px] rounded-lg overflow-hidden">
                                        <Image
                                            src={item.photo}
                                            alt={item.title}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent">
                                            <div className="absolute bottom-0 left-0 p-4">
                                                <div className="flex items-center gap-2 mb-2 flex-wrap">
                                                    <span className="inline-block px-2 py-1 bg-blue-500 text-white text-xs rounded-full">
                                                        {item.category}
                                                    </span>
                                                    <span className="text-white/90 text-xs font-medium">
                                                        {formatDate(item.date)}
                                                    </span>
                                                </div>
                                                <h3 className="text-lg font-semibold text-white group-hover:text-blue-300">
                                                    {item.title}
                                                </h3>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </Slider>
                </div>
            </div>
        </div>
    );
};

export default MediaRelease; 