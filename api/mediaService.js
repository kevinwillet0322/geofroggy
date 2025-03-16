import axios from 'axios';

const BASE_URL = 'https://geofroggy.com/wp-json/gfrog/v1';

export const mediaService = {
    getBanner: () => axios.get(`${BASE_URL}/media/banner`),

    getScroll: () => axios.get(`${BASE_URL}/media/scroll`),

    getMediaRelease: (perPage = 2) =>
        axios.get(`${BASE_URL}/media/release/?per_page=${perPage}`),

    getMediaReleaseCover: () =>
        axios.get(`${BASE_URL}/media/release-cover`),

    getNewsWorthy: (perPage = 5, pageNo = 1) =>
        axios.get(`${BASE_URL}/media/news-worthy/?per_page=${perPage}&page_no=${pageNo}`),

    getMediaSingle: (slug) =>
        axios.get(`${BASE_URL}/media-post/${slug}`),

    getTrendingNow: () =>
        axios.get(`${BASE_URL}/media/trending-now`),

    getSocialMedia: () =>
        axios.get(`${BASE_URL}/media/social-media`),

    searchMedia: (keyword, perPage = 10, pageNo = 1) =>
        axios.get(`${BASE_URL}/media/query`, {
            params: {
                keyword,
                per_page: perPage,
                page_no: pageNo
            }
        })
}; 