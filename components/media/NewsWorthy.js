import Image from 'next/image';
import Link from 'next/link';
import { useInView } from 'react-intersection-observer';
import { useEffect } from 'react';
import CelebrateReadMoreButton from '../reusable/CelebrateReadMoreButton';
const NewsWorthy = ({ data, loading, hasMore, onLoadMore }) => {
    const { ref, inView } = useInView({
        threshold: 0,
    });
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };
    useEffect(() => {
        if (inView && hasMore && !loading) {
            onLoadMore();
        }
    }, [inView, hasMore, loading, onLoadMore]);

    if (!data?.length && !loading) {
        return null;
    }

    return (
        <div className='flex flex-col gap-4'>
            <div className='flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 sm:gap-0'>
                <div className='text-2xl sm:text-3xl font-black font-montserrat [-webkit-text-stroke:_1px_black]'>
                    News Worthy
                </div>
                <div className='self-end sm:self-auto'>
                    <CelebrateReadMoreButton
                        title={"READ MORE"}
                        backgroundColor={"#A5F632"}
                        borderColor={"#A5F632"}
                        color1="black"
                        onClick={() => router.push(`/celebrate-culture`)}
                    />
                </div></div>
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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.map((item) => (
                    <Link
                        key={item.id}
                        href={`/media/${item.slug}`}
                        className="group"
                    >
                        <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                            <div className="relative h-48">
                                <Image
                                    src={item.photo}
                                    alt={item.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                            </div>
                            <div className="p-4">
                                <span className="inline-block px-2 py-1 mb-2 bg-blue-100 text-blue-600 text-xs rounded-full">
                                    {item.category}
                                </span>
                                <h3 className="text-lg font-semibold mb-2 group-hover:text-blue-500 line-clamp-1">
                                    {item.title}
                                </h3>
                                <p className="text-gray-600 text-sm line-clamp-2">
                                    {item.excerpt}
                                </p>
                                <div className="mt-4 flex gap-2 text-sm text-gray-500">
                                    <span>{formatDate(item.date)}</span>
                                    <span>{item.time}</span>
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}

                {/* Loading items */}
                {loading && (
                    <>
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="bg-white rounded-lg overflow-hidden shadow-md">
                                <div className="h-48 bg-gray-200 animate-pulse"></div>
                                <div className="p-4 space-y-3">
                                    <div className="w-20 h-6 bg-gray-200 animate-pulse rounded-full"></div>
                                    <div className="h-6 bg-gray-200 animate-pulse rounded"></div>
                                    <div className="h-4 bg-gray-200 animate-pulse rounded"></div>
                                    <div className="h-4 bg-gray-200 animate-pulse rounded"></div>
                                </div>
                            </div>
                        ))}
                    </>
                )}

                {/* Intersection observer target */}
                {hasMore && (
                    <div ref={ref} className="h-10"></div>
                )}
            </div>
        </div>
    );
};

export default NewsWorthy; 