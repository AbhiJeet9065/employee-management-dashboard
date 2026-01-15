import React from "react";
import "./styles.css";
import { FaTimes } from "react-icons/fa";

const ConfirmPopup = ({ show, title, message, onConfirm, onClose }) => {
  if (!show) return null;

  return (
    <div className="confirm-overlay">
      <div className="confirm-box">
        <div className="confirm-header">
          <h3>{title}</h3>
          <button className="close-btn" onClick={onClose}>
            <FaTimes />
          </button>
        </div>

        <p className="confirm-message">{message}</p>

        <div className="confirm-actions">
          <button className="confirm-btn" onClick={onConfirm}>
            Yes
          </button>
          <button className="cancel-btn" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmPopup;
