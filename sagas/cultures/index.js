import { all, call, put, takeLatest } from "redux-saga/effects";
import {
  fetchCelebrateCulturesSuccess,
  fetchCelebrateCulturesFailure,
  fetchCelebrateCultureSuccess,
  fetchCelebrateCultureFailure,
  postCommentSuccess,
  postCommentFailure
} from "../../actions/celebrateculture";

import { FETCH_CELEBRATE_CULTURES_REQUEST, FETCH_CELEBRATE_CULTURE_REQUEST, POST_COMMENT_REQUEST } from "../../actions/types";
import { fetchCelebrateCulturesData, fetchCelebrateCultureData, postCommentData } from "../../api"; // Assuming you have an API module to handle your requests

function* fetchCelebrateCultures(action) {
  try {
    const response = yield call(() => fetchCelebrateCulturesData(action.payload));
    yield put(fetchCelebrateCulturesSuccess(response));
  } catch (error) {
    yield put(fetchCelebrateCulturesFailure(error.message));
  }
}

function* fetchCelebrateCulture(action) {
  try {
    const response = yield call(() => fetchCelebrateCultureData(action.payload));
    yield put(fetchCelebrateCultureSuccess(response));
  } catch (error) {
    yield put(fetchCelebrateCultureFailure(error.message));
  }
}

function* postComment(action) {
  try {
    const response = yield call(() => postCommentData(action.payload));
    yield put(postCommentSuccess(response));
  } catch (error) {
    yield put(postCommentFailure(error.message));
  }
}
export function* culturesSaga() {
  yield takeLatest(FETCH_CELEBRATE_CULTURES_REQUEST, fetchCelebrateCultures);
  yield takeLatest(FETCH_CELEBRATE_CULTURE_REQUEST, fetchCelebrateCulture);
  yield takeLatest(POST_COMMENT_REQUEST, postComment);
}
