import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Alert from "./Alert";
import { hideAlert } from "@/actions/alert";

const AlertContainer = () => {
  const alert = useSelector((state) => state.alert);
  const dispatch = useDispatch();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (alert.visible) {
      setVisible(true);
      setTimeout(() => {
        setVisible(false);
        dispatch(hideAlert()); // Automatically hide alert after timeout
      }, 5000);
    }
  }, [alert, dispatch]);

  return (
    console.log(alert),
    <div className="fixed top-5 right-5 z-50 flex flex-col gap-3">
      {visible && <Alert type={alert.alertType} message={alert.message} />}
    </div>
  );
};

export default AlertContainer;
