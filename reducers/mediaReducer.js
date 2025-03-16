import * as types from '@/actions/types';

const initialState = {
    banner: {
        data: null,
        loading: false,
        error: null
    },
    scroll: {
        data: null,
        loading: false,
        error: null
    },
    mediaRelease: {
        data: [],
        loading: false,
        error: null
    },
    mediaReleaseCover: {
        data: null,
        loading: false,
        error: null
    },
    newsWorthy: {
        data: [],
        loading: false,
        error: null,
        pageNo: 1,
        hasMore: true
    },
    mediaSingle: {
        data: null,
        loading: false,
        error: null
    },
    trendingNow: {
        data: [],
        loading: false,
        error: null
    },
    socialMedia: {
        data: null,
        loading: false,
        error: null
    },
    search: {
        results: [],
        loading: false,
        error: null,
        pageNo: 1,
        hasMore: true
    }
};

const mediaReducer = (state = initialState, action) => {
    switch (action.type) {
        // Banner
        case types.FETCH_MEDIA_BANNER:
            return {
                ...state,
                banner: { ...state.banner, loading: true, error: null }
            };
        case types.FETCH_MEDIA_BANNER_SUCCESS:
            return {
                ...state,
                banner: { data: action.payload, loading: false, error: null }
            };
        case types.FETCH_MEDIA_BANNER_FAILURE:
            return {
                ...state,
                banner: { ...state.banner, loading: false, error: action.payload }
            };

        // Scroll
        case types.FETCH_MEDIA_SCROLL:
            return {
                ...state,
                scroll: { ...state.scroll, loading: true, error: null }
            };
        case types.FETCH_MEDIA_SCROLL_SUCCESS:
            return {
                ...state,
                scroll: { data: action.payload, loading: false, error: null }
            };
        case types.FETCH_MEDIA_SCROLL_FAILURE:
            return {
                ...state,
                scroll: { ...state.scroll, loading: false, error: action.payload }
            };

        // Media Release
        case types.FETCH_MEDIA_RELEASE:
            return {
                ...state,
                mediaRelease: { ...state.mediaRelease, loading: true, error: null }
            };
        case types.FETCH_MEDIA_RELEASE_SUCCESS:
            return {
                ...state,
                mediaRelease: { data: action.payload, loading: false, error: null }
            };
        case types.FETCH_MEDIA_RELEASE_FAILURE:
            return {
                ...state,
                mediaRelease: { ...state.mediaRelease, loading: false, error: action.payload }
            };

        // Media Release Cover
        case types.FETCH_MEDIA_RELEASE_COVER:
            return {
                ...state,
                mediaReleaseCover: { ...state.mediaReleaseCover, loading: true, error: null }
            };
        case types.FETCH_MEDIA_RELEASE_COVER_SUCCESS:
            return {
                ...state,
                mediaReleaseCover: { data: action.payload, loading: false, error: null }
            };
        case types.FETCH_MEDIA_RELEASE_COVER_FAILURE:
            return {
                ...state,
                mediaReleaseCover: { ...state.mediaReleaseCover, loading: false, error: action.payload }
            };

        // News Worthy
        case types.FETCH_NEWS_WORTHY:
            return {
                ...state,
                newsWorthy: { ...state.newsWorthy, loading: true, error: null }
            };
        case types.FETCH_NEWS_WORTHY_SUCCESS:
            return {
                ...state,
                newsWorthy: {
                    data: action.payload.pageNo === 1
                        ? action.payload.data
                        : [...state.newsWorthy.data, ...action.payload.data],
                    loading: false,
                    error: null,
                    pageNo: action.payload.pageNo,
                    hasMore: action.payload.hasMore
                }
            };
        case types.FETCH_NEWS_WORTHY_FAILURE:
            return {
                ...state,
                newsWorthy: { ...state.newsWorthy, loading: false, error: action.payload }
            };

        // Media Single
        case types.FETCH_MEDIA_SINGLE:
            return {
                ...state,
                mediaSingle: { ...state.mediaSingle, loading: true, error: null }
            };
        case types.FETCH_MEDIA_SINGLE_SUCCESS:
            return {
                ...state,
                mediaSingle: { data: action.payload, loading: false, error: null }
            };
        case types.FETCH_MEDIA_SINGLE_FAILURE:
            return {
                ...state,
                mediaSingle: { ...state.mediaSingle, loading: false, error: action.payload }
            };

        // Trending Now
        case types.FETCH_TRENDING_NOW:
            return {
                ...state,
                trendingNow: { ...state.trendingNow, loading: true, error: null }
            };
        case types.FETCH_TRENDING_NOW_SUCCESS:
            return {
                ...state,
                trendingNow: { data: action.payload, loading: false, error: null }
            };
        case types.FETCH_TRENDING_NOW_FAILURE:
            return {
                ...state,
                trendingNow: { ...state.trendingNow, loading: false, error: action.payload }
            };

        // Social Media
        case types.FETCH_SOCIAL_MEDIA:
            return {
                ...state,
                socialMedia: { ...state.socialMedia, loading: true, error: null }
            };
        case types.FETCH_SOCIAL_MEDIA_SUCCESS:
            return {
                ...state,
                socialMedia: { data: action.payload, loading: false, error: null }
            };
        case types.FETCH_SOCIAL_MEDIA_FAILURE:
            return {
                ...state,
                socialMedia: { ...state.socialMedia, loading: false, error: action.payload }
            };

        // Search
        case types.SEARCH_MEDIA:
            return {
                ...state,
                search: { ...state.search, loading: true, error: null }
            };
        case types.SEARCH_MEDIA_SUCCESS:
            return {
                ...state,
                search: {
                    results: action.payload.pageNo === 1
                        ? action.payload.data
                        : [...state.search.results, ...action.payload.data],
                    loading: false,
                    error: null,
                    pageNo: action.payload.pageNo,
                    hasMore: action.payload.hasMore
                }
            };
        case types.SEARCH_MEDIA_FAILURE:
            return {
                ...state,
                search: { ...state.search, loading: false, error: action.payload }
            };

        default:
            return state;
    }
};

export default mediaReducer; 