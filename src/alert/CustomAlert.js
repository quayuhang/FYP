import React, { useEffect } from 'react';
import './CustomAlert.css';

const CustomAlert = ({ message, type, onClose }) => {

  useEffect(() => {
    // Set a timer to run the onClose function after 5 seconds (5000 milliseconds)
    const timer = setTimeout(() => {
      onClose();
    }, 5000);

    // Clear the timer if the component unmounts
    return () => clearTimeout(timer);
  }, [onClose]);

  const alertStyle = type === 'success' ? 'custom-alert-success' : 'custom-alert-error';

  return (
    <div className={`custom-alert ${alertStyle}`}>
      <div className="custom-alert-content">
        <p>{message}</p>
      </div>
    </div>
  );
};

export default CustomAlert;
