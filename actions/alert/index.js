import {
  SHOW_ALERT,
  HIDE_ALERT
} from "../types";

export const showAlert = (alertType, message) => ({
  type: SHOW_ALERT,
  payload: { alertType, message },
});

// ✅ Action to hide the alert
export const hideAlert = () => ({
  type: HIDE_ALERT,
});