import { all, call, put, takeLatest } from "redux-saga/effects";
import {
  fetchCelebrateCulturesSuccess,
  fetchCelebrateCulturesFailure,
  fetchCelebrateCultureSuccess,
  fetchCelebrateCultureFailure,
  fetchCelebrateCommentsSuccess,
  fetchCelebrateCommentsFailure,
  postCommentSuccess,
  postCommentFailure
} from "../../actions/celebrateculture";
import { showAlert } from "@/actions/alert";

import { FETCH_CELEBRATE_CULTURES_REQUEST, FETCH_CELEBRATE_CULTURE_REQUEST, FETCH_CELEBRATE_COMMENTS_REQUEST, POST_COMMENT_REQUEST } from "../../actions/types";
import { fetchCelebrateCulturesData, fetchCelebrateCultureData, fetchCelebrateCommentsData, postCommentData } from "../../api"; // Assuming you have an API module to handle your requests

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
    yield put(showAlert("success", "Comment posted successfully!"));
  } catch (error) {
    yield put(postCommentFailure(error.message));
    yield put(showAlert("error", "Failed to post comment"));
  }
}

function* fetchCelebrateComments(action) {
  try {
    const response = yield call(() => fetchCelebrateCommentsData(action.payload));
    yield put(fetchCelebrateCommentsSuccess(response));
  } catch (error) {
    yield put(fetchCelebrateCommentsFailure(error.message));
  }
}

export function* culturesSaga() {
  yield takeLatest(FETCH_CELEBRATE_CULTURES_REQUEST, fetchCelebrateCultures);
  yield takeLatest(FETCH_CELEBRATE_CULTURE_REQUEST, fetchCelebrateCulture);
  yield takeLatest(FETCH_CELEBRATE_COMMENTS_REQUEST, fetchCelebrateComments);
  yield takeLatest(POST_COMMENT_REQUEST, postComment);
}
