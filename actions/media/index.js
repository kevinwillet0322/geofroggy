import * as types from '../types';

// Media Banner Actions
export const fetchMediaBanner = () => ({
    type: types.FETCH_MEDIA_BANNER
});

export const fetchMediaScroll = () => ({
    type: types.FETCH_MEDIA_SCROLL
});

export const fetchMediaRelease = (perPage) => ({
    type: types.FETCH_MEDIA_RELEASE,
    payload: { perPage }
});

export const fetchMediaReleaseCover = () => ({
    type: types.FETCH_MEDIA_RELEASE_COVER
});

export const fetchNewsWorthy = (perPage, pageNo) => ({
    type: types.FETCH_NEWS_WORTHY,
    payload: { perPage, pageNo }
});

export const fetchMediaSingle = (slug) => ({
    type: types.FETCH_MEDIA_SINGLE,
    payload: { slug }
});

export const fetchTrendingNow = () => ({
    type: types.FETCH_TRENDING_NOW
});

export const fetchSocialMedia = () => ({
    type: types.FETCH_SOCIAL_MEDIA
});

export const searchMedia = (keyword, perPage, pageNo) => ({
    type: types.SEARCH_MEDIA,
    payload: { keyword, perPage, pageNo }
}); 