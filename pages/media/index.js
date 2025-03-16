import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Head from 'next/head';
import {
    fetchMediaBanner,
    fetchMediaScroll,
    fetchMediaRelease,
    fetchMediaReleaseCover,
    fetchNewsWorthy
} from '@/actions/media';

// Import components
import MediaBanner from '@/components/media/MediaBanner';
import MediaScroll from '@/components/media/MediaScroll';
import MediaRelease from '@/components/media/MediaRelease';
import NewsWorthy from '@/components/media/NewsWorthy';

const MediaPage = () => {
    const dispatch = useDispatch();
    const {
        banner,
        scroll,
        mediaRelease,
        mediaReleaseCover,
        newsWorthy
    } = useSelector((state) => state.media);

    useEffect(() => {
        // Fetch all media data when component mounts
        dispatch(fetchMediaBanner());
        dispatch(fetchMediaScroll());
        dispatch(fetchMediaRelease(2));
        dispatch(fetchMediaReleaseCover());
        dispatch(fetchNewsWorthy(5, 1));
    }, [dispatch]);

    const loadMoreNewsWorthy = () => {
        if (!newsWorthy.loading && newsWorthy.hasMore) {
            dispatch(fetchNewsWorthy(5, newsWorthy.pageNo + 1));
        }
    };

    return (
        <>
            <Head>
                <title>Media | GeoFroggy</title>
                <meta name="description" content="Latest media updates and news from GeoFroggy" />
            </Head>

            <div className="min-h-screen bg-gray-100">
                <main className="container mx-auto px-4 py-8">
                    {/* Media Banner Section */}
                    <section className="mb-12">
                        <MediaBanner data={banner.data} loading={banner.loading} />
                    </section>

                    {/* Media Scroll Section */}
                    <section className="mb-12">
                        <MediaScroll data={scroll.data} loading={scroll.loading} />
                    </section>

                    {/* Media Release Section */}
                    <section className="mb-12">
                        <MediaRelease
                            data={mediaRelease.data}
                            coverData={mediaReleaseCover.data}
                            loading={mediaRelease.loading || mediaReleaseCover.loading}
                        />
                    </section>

                    {/* News Worthy Section */}
                    <section className="mb-12">
                        <NewsWorthy
                            data={newsWorthy.data}
                            loading={newsWorthy.loading}
                            hasMore={newsWorthy.hasMore}
                            onLoadMore={loadMoreNewsWorthy}
                        />
                    </section>
                </main>
            </div>
        </>
    );
};

export default MediaPage; 