import React, { useState,useEffect } from "react";
import { Navigate } from "react-router-dom";

import "./Register.css";
import CustomAlert from "../../alert/CustomAlert";
import axios from "../../api/axios";
import backend_url from "../../api/backend_URL";

const Register = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [alertType, setAlertType] = useState("");

  const [login, setLogin] = useState(false);

  const [alertMessage, setAlertMessage] = useState("");

  const closeAlert = () => {
    setAlertMessage("");
  };

  const handleOnClick = () => {
    setLogin(true);
  };

  const showAlert = (type, message) => {
    setAlertType(type);
    setAlertMessage(message);
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent default form submission
      // Make the API call
      const response = await axios.post(
        backend_url.CreateUser_URL,
        { username: username, password: password },
        { headers: { "Content-Type": "application/json" } }
      ).then(response => {
        if (response.status === 200) {
          showAlert("success", "Registration successful");
          setTimeout(() => {
            setLogin(true);
          }, 5000);
          
      }}).catch(error => {if (error.response) {
        if (error.response.status === 409) {
          showAlert("alert","Username Conflict");
        } else if (error.response.status === 400) {
          showAlert("alert","Registration failed");
        } else if (error.response.status === 410){
          showAlert("alert","Username Or Password cannot be empty");
        }
      } else {
        showAlert("alert", "Registration failed");
      }})
  };
  useEffect(() => {
    // Set body styles on component mount
    document.body.style.margin = '0';
    document.body.style.padding = '0';
    document.body.style.fontFamily = 'sans-serif';
    document.body.style.background = 'linear-gradient(#141e30, #243b55)';
    document.body.style.display = 'flex';
    document.body.style.justifyContent = 'center';
    document.body.style.alignItems = 'center';
    document.body.style.minHeight = '100vh';

    // Reset body styles on component unmount
    return () => {
      document.body.style = '';
    };
  }, []);
  return (
    <div className="register-box">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <div className="user-box">
          <input
            type="text"
            onChange={(e) => setUsername(e.target.value)}
          ></input>
          <label>Your Username</label>
        </div>
        <div className="user-box">
          <input
            type="password"
            onChange={(e) => setPassword(e.target.value)}
          ></input>
          <label>Your Password</label>
        </div>
        <button type="submit">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          Submit
        </button>
      </form>
      <button onClick={handleOnClick}>Login</button>
      {login ? <Navigate to="/" replace={true} /> : null}
      {alertMessage && (
        <CustomAlert
          message={alertMessage}
          type={alertType}
          onClose={closeAlert}
        />
      )}
    </div>
  );
};

export default Register;
