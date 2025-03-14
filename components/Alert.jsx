import React from "react";
import { useDispatch } from "react-redux";
import { hideAlert } from "@/actions/alert";
import { IoClose } from "react-icons/io5";

const Alert = ({ type, message }) => {
  const dispatch = useDispatch();

  if (!message) return null;

  const alertStyles = {
    success: "bg-green-500 text-white",
    error: "bg-red-500 text-white",
    warning: "bg-yellow-500 text-black",
    info: "bg-blue-500 text-white",
  };

  return (
    <div className={`fixed top-5 right-5 px-4 py-3 rounded-md shadow-lg flex items-center ${alertStyles[type]}`}>
      <span className="flex-1">{message}</span>
      <button onClick={() => dispatch(hideAlert())} className="ml-3">
        <IoClose size={20} />
      </button>
    </div>
  );
};

export default Alert;
