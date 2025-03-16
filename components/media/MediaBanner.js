import Image from 'next/image';
import Link from 'next/link';

const MediaBanner = ({ data, loading }) => {
    if (loading) {
        return (
            <div className="w-full h-96 bg-gray-200 animate-pulse rounded-lg"></div>
        );
    }

    if (!data) {
        return null;
    }

    return (
        <div className='flex flex-col gap-4'>
            <div className='text-4xl lg:text-5xl font-black font-[1000] font-montserrat [-webkit-text-stroke:_2px_black]'>Media Center</div>
            <div className='h-[2px] w-full bg-black'></div>
            <div className="relative h-96 rounded-lg overflow-hidden">

                <Image
                    src={data.photo}
                    alt={data.title}
                    fill
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent ">
                    <div className="absolute bottom-0 left-0 p-8">
                        <div className="font-bold text-white mb-2">
                            {data.title}
                        </div>
                        <h1 className="text-4xl font-bold text-white mb-2">
                            {data.content}
                        </h1>
                        <p className="text-gray-200 mb-6 line-clamp-2">
                            {data.excerpt}
                        </p>
                    </div>
                </div>
            </div>
        </div>

    );
};

export default MediaBanner; 