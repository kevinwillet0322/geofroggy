import { takeLatest, put, call } from 'redux-saga/effects';
import * as types from '@/actions/types';
import { mediaService } from '@/api/mediaService';

function* fetchMediaBanner() {
  try {
    const response = yield call(mediaService.getBanner);
    yield put({ type: types.FETCH_MEDIA_BANNER_SUCCESS, payload: response.data });
  } catch (error) {
    yield put({ type: types.FETCH_MEDIA_BANNER_FAILURE, payload: error.message });
  }
}

function* fetchMediaScroll() {
  try {
    const response = yield call(mediaService.getScroll);
    yield put({ type: types.FETCH_MEDIA_SCROLL_SUCCESS, payload: response.data });
  } catch (error) {
    yield put({ type: types.FETCH_MEDIA_SCROLL_FAILURE, payload: error.message });
  }
}

function* fetchMediaRelease({ payload }) {
  try {
    const response = yield call(mediaService.getMediaRelease, payload.perPage);
    yield put({ type: types.FETCH_MEDIA_RELEASE_SUCCESS, payload: response.data });
  } catch (error) {
    yield put({ type: types.FETCH_MEDIA_RELEASE_FAILURE, payload: error.message });
  }
}

function* fetchMediaReleaseCover() {
  try {
    const response = yield call(mediaService.getMediaReleaseCover);
    yield put({ type: types.FETCH_MEDIA_RELEASE_COVER_SUCCESS, payload: response.data });
  } catch (error) {
    yield put({ type: types.FETCH_MEDIA_RELEASE_COVER_FAILURE, payload: error.message });
  }
}

function* fetchNewsWorthy({ payload }) {
  try {
    const response = yield call(mediaService.getNewsWorthy, payload.perPage, payload.pageNo);
    yield put({
      type: types.FETCH_NEWS_WORTHY_SUCCESS,
      payload: {
        data: response.data,
        pageNo: payload.pageNo,
        hasMore: response.data.length === payload.perPage
      }
    });
  } catch (error) {
    yield put({ type: types.FETCH_NEWS_WORTHY_FAILURE, payload: error.message });
  }
}

function* fetchMediaSingle({ payload }) {
  try {
    const response = yield call(mediaService.getMediaSingle, payload.slug);
    yield put({ type: types.FETCH_MEDIA_SINGLE_SUCCESS, payload: response.data });
  } catch (error) {
    yield put({ type: types.FETCH_MEDIA_SINGLE_FAILURE, payload: error.message });
  }
}

function* fetchTrendingNow() {
  try {
    const response = yield call(mediaService.getTrendingNow);
    yield put({ type: types.FETCH_TRENDING_NOW_SUCCESS, payload: response.data });
  } catch (error) {
    yield put({ type: types.FETCH_TRENDING_NOW_FAILURE, payload: error.message });
  }
}

function* fetchSocialMedia() {
  try {
    const response = yield call(mediaService.getSocialMedia);
    yield put({ type: types.FETCH_SOCIAL_MEDIA_SUCCESS, payload: response.data });
  } catch (error) {
    yield put({ type: types.FETCH_SOCIAL_MEDIA_FAILURE, payload: error.message });
  }
}

function* searchMedia({ payload }) {
  try {
    const response = yield call(
      mediaService.searchMedia,
      payload.keyword,
      payload.perPage,
      payload.pageNo
    );
    yield put({
      type: types.SEARCH_MEDIA_SUCCESS,
      payload: {
        data: response.data,
        pageNo: payload.pageNo,
        hasMore: response.data.length === payload.perPage
      }
    });
  } catch (error) {
    yield put({ type: types.SEARCH_MEDIA_FAILURE, payload: error.message });
  }
}

export function* mediaSaga() {
  yield takeLatest(types.FETCH_MEDIA_BANNER, fetchMediaBanner);
  yield takeLatest(types.FETCH_MEDIA_SCROLL, fetchMediaScroll);
  yield takeLatest(types.FETCH_MEDIA_RELEASE, fetchMediaRelease);
  yield takeLatest(types.FETCH_MEDIA_RELEASE_COVER, fetchMediaReleaseCover);
  yield takeLatest(types.FETCH_NEWS_WORTHY, fetchNewsWorthy);
  yield takeLatest(types.FETCH_MEDIA_SINGLE, fetchMediaSingle);
  yield takeLatest(types.FETCH_TRENDING_NOW, fetchTrendingNow);
  yield takeLatest(types.FETCH_SOCIAL_MEDIA, fetchSocialMedia);
  yield takeLatest(types.SEARCH_MEDIA, searchMedia);
} 