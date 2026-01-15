import React from "react";
import { FaTimes } from "react-icons/fa";
import "./styles.css";

const SlideModal = ({ show, title, children, onClose }) => {
  if (!show) return null;

  return (
    <div className="slide-overlay" onClick={onClose}>
      <div className="slide-modal" onClick={(e) => e.stopPropagation()}>
        <div className="slide-header">
          <h3>{title}</h3>
          <button className="close-btn" onClick={onClose}>
            <FaTimes />
          </button>
        </div>

        <div className="slide-body">{children}</div>
      </div>
    </div>
  );
};

export default SlideModal;
