import { all, call, put, takeLatest } from "redux-saga/effects";
import {
  fetchCelebrateCulturesSuccess,
  fetchCelebrateCulturesFailure,
  fetchCelebrateCultureSuccess,
  fetchCelebrateCultureFailure,
} from "../../actions/celebrateculture";

import { FETCH_CELEBRATE_CULTURES_REQUEST, FETCH_CELEBRATE_CULTURE_REQUEST } from "../../actions/types";
import { fetchCelebrateCulturesData, fetchCelebrateCultureData } from "../../api"; // Assuming you have an API module to handle your requests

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
    const response = yield call(() => fetchNewData(action.payload));
    yield put(fetchCelebrateCultureSuccess(response));
  } catch (error) {
    yield put(fetchCelebrateCultureFailure(error.message));
  }
}

export function* culturesSaga() {
  yield takeLatest(FETCH_CELEBRATE_CULTURES_REQUEST, fetchCelebrateCultures);
  yield takeLatest(FETCH_CELEBRATE_CULTURE_REQUEST, fetchCelebrateCulture);
}
