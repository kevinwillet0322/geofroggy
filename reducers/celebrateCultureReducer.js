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
} from "../actions/types";

const initialState = {
  loading: false,
  cultures: [],
  culture: {},
  comments: [],
};

const celebrateCultureReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_CELEBRATE_CULTURES_REQUEST:
      return {
        ...state,
        loading: true
      };
    case FETCH_CELEBRATE_CULTURES_SUCCESS:
      return {
        ...state,
        loading: false,
        cultures: action.payload
      };
    case FETCH_CELEBRATE_CULTURES_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload
      };
    case FETCH_CELEBRATE_CULTURE_REQUEST:
      return {
        ...state,
        loading: true
      };
    case FETCH_CELEBRATE_CULTURE_SUCCESS:
      return {
        ...state,
        loading: false,
        culture: action.payload
      };
    case FETCH_CELEBRATE_CULTURE_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload
      };
    case FETCH_CELEBRATE_COMMENTS_REQUEST:
      return {
        ...state,
        loading: true
      };
    case FETCH_CELEBRATE_COMMENTS_SUCCESS:
      return {
        ...state,
        loading: false,
        comments: action.payload
      };
    case FETCH_CELEBRATE_COMMENTS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload
      };
    case POST_COMMENT_REQUEST:
      return {
        ...state,
        loading: true
      };
    case POST_COMMENT_SUCCESS:
      return {
        ...state,
        loading: false
        // data: action.payload
      };
    case POST_COMMENT_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload
      };
    default:
      return state;
  }
};

export default celebrateCultureReducer;
