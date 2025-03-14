import {
  FETCH_CELEBRATE_CULTURES_REQUEST,
  FETCH_CELEBRATE_CULTURES_SUCCESS,
  FETCH_CELEBRATE_CULTURES_FAILURE,
  FETCH_CELEBRATE_CULTURE_REQUEST,
  FETCH_CELEBRATE_CULTURE_SUCCESS,
  FETCH_CELEBRATE_CULTURE_FAILURE,
  FETCH_CELEBRATE_COMMENTS_REQUEST,
  FETCH_CELEBRATE_COMMENTS_SUCCESS,
  FETCH_CELEBRATE_COMMENTS_FAILURE,
  POST_COMMENT_REQUEST,
  POST_COMMENT_SUCCESS,
  POST_COMMENT_FAILURE
} from "../types";

export const fetchCelebrateCulturesRequest = (page) => ({
  type: FETCH_CELEBRATE_CULTURES_REQUEST,
  payload: page
});

export const fetchCelebrateCulturesSuccess = (data) => ({
  type: FETCH_CELEBRATE_CULTURES_SUCCESS,
  payload: data
});

export const fetchCelebrateCulturesFailure = (error) => ({
  type: FETCH_CELEBRATE_CULTURES_FAILURE,
  payload: error
});
export const fetchCelebrateCultureRequest = (slug) => ({
  type: FETCH_CELEBRATE_CULTURE_REQUEST,
  payload: slug
});

export const fetchCelebrateCultureSuccess = (data) => ({
  type: FETCH_CELEBRATE_CULTURE_SUCCESS,
  payload: data
});

export const fetchCelebrateCultureFailure = (error) => ({
  type: FETCH_CELEBRATE_CULTURE_FAILURE,
  payload: error
});
export const fetchCelebrateCommentsRequest = (slug) => ({
  type: FETCH_CELEBRATE_COMMENTS_REQUEST,
  payload: slug
});

export const fetchCelebrateCommentsSuccess = (data) => ({
  type: FETCH_CELEBRATE_COMMENTS_SUCCESS,
  payload: data
});

export const fetchCelebrateCommentsFailure = (error) => ({
  type: FETCH_CELEBRATE_COMMENTS_FAILURE,
  payload: error
});
export const postCommentRequest = (data) => ({
  type: POST_COMMENT_REQUEST,
  payload: data
});

export const postCommentSuccess = (data) => ({
  type: POST_COMMENT_SUCCESS,
  payload: data
});

export const postCommentFailure = (error) => ({
  type: POST_COMMENT_FAILURE,
  payload: error
});
