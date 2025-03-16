import Image from 'next/image';
import Link from 'next/link';

const TrendingNow = ({ data, loading, compact = false }) => {
    if (!data?.length && !loading) {
        return null;
    }

    return (
        <div>
            <h2 className={`font-bold ${compact ? 'text-xl mb-4' : 'text-2xl mb-6'}`}>
                Trending Now
            </h2>
            <div className={`space-y-4 ${compact ? 'max-h-[600px] overflow-y-auto' : ''}`}>
                {loading ? (
                    // Loading skeletons
                    <>
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="flex gap-4">
                                <div className="flex-none w-24 h-24 bg-gray-200 animate-pulse rounded-lg"></div>
                                <div className="flex-1 space-y-2">
                                    <div className="h-4 bg-gray-200 animate-pulse rounded w-1/4"></div>
                                    <div className="h-4 bg-gray-200 animate-pulse rounded"></div>
                                    <div className="h-4 bg-gray-200 animate-pulse rounded w-3/4"></div>
                                </div>
                            </div>
                        ))}
                    </>
                ) : (
                    // Actual content
                    data.map((item, index) => (
                        <Link
                            key={item.id}
                            href={'#'}
                            className="flex gap-4 group"
                        >
                            <div className="relative flex-none w-24 h-24 rounded-lg overflow-hidden">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                            </div>
                            <div className="flex-1">
                                <span className="text-sm text-blue-500">#{index + 1} Trending</span>
                                <h3 className="font-semibold group-hover:text-blue-500 line-clamp-2">
                                    {item.title}
                                </h3>
                                {!compact && (
                                    <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                                        {item.excerpt}
                                    </p>
                                )}
                            </div>
                        </Link>
                    ))
                )}
            </div>
        </div>
    );
};

export default TrendingNow; 