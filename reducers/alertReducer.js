// redux/reducers/alertReducer.js
import { SHOW_ALERT, HIDE_ALERT } from "@/actions/types";

const initialState = {
  alertType: null,
  message: null,
  visible: false,
};

const alertReducer = (state = initialState, action) => {
  switch (action.type) {
    case SHOW_ALERT:
      return {
        ...state,
        alertType: action.payload.alertType,
        message: action.payload.message,
        visible: true,
      };
    case HIDE_ALERT:
      return {
        ...state,
        visible: false,
        message: null,
        alertType: null,
      };
    default:
      return state;
  }
};

export default alertReducer;
