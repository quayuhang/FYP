import React, { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";

import "./Login.css";

import CustomAlert from "../../alert/CustomAlert";
import axios from "../../api/axios";
import backend_url from "../../api/backend_URL";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [register, setRegister] = useState(false);
  const [adminDashboard, setAdminDashboard] = useState(false);
  const [userDashboard, setUserDashboard] = useState(false);

  const [alertMessage, setAlertMessage] = useState("");
  const [alertType, setAlertType] = useState("");

  const closeAlert = () => {
    setAlertMessage("");
  };

  const showAlert = (type, message) => {
    setAlertType(type);
    setAlertMessage(message);
  };

  const handleOnClick = () => {
    setRegister(true);
    console.log("register");
  };

  const fetchClientToken = async () => {
    const response = await axios.get("/New");
    sessionStorage.setItem("ClientToken", response.data.clientToken);
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent default form submission
    fetchClientToken();
  
    // Make the API call
    axios
      .post(
        backend_url.Login_URL,
        { name: username, password: password },
        { headers: { "Content-Type": "application/json" } }
      )
      .then((response) => {
        if (response.status === 200) {
          showAlert("success", "Login successful");
          sessionStorage.setItem("Role", response.data.role);
          sessionStorage.setItem("UserId", response.data.id);
  
          if (response.data.role === "admin") {
            setTimeout(() => {
              setAdminDashboard(true);
            }, 5000);
          } else {
            setTimeout(() => {
              setUserDashboard(true);
            }, 5000);
          }
        }
      })
      .catch((error) => {
        if (error.response) {
          if (error.response.status === 400) {
            console.log("Wrong password");
            showAlert("alert","Wrong password");
          } else if (error.response.status === 404) {
            console.log("Login failed: User not found");
            showAlert("alert","User not found");
          } else if (error.response.status === 410) {
            showAlert("alert","Login failed");
          } 
        } else {
          // Handle other types of errors here if needed
          showAlert("danger", "Login failed");
        }
      });
  };
  
  useEffect(() => {
    // Set body styles on component mount
    document.body.style.margin = "0";
    document.body.style.padding = "0";
    document.body.style.fontFamily = "sans-serif";
    document.body.style.background = "linear-gradient(#141e30, #243b55)";
    document.body.style.display = "flex";
    document.body.style.justifyContent = "center";
    document.body.style.alignItems = "center";
    document.body.style.minHeight = "100vh";

    // Reset body styles on component unmount
    return () => {
      document.body.style = "";
    };
  }, []);
  return (
    <div className="login-box">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div className="user-box">
          <input
            type="text"
            onChange={(e) => setUsername(e.target.value)}
          ></input>
          <label>Username</label>
        </div>
        <div className="user-box">
          <input
            type="password"
            onChange={(e) => setPassword(e.target.value)}
          ></input>
          <label>Password</label>
        </div>
        <button type="submit" id="btn">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          Submit
        </button>
      </form>
      <button onClick={handleOnClick} id="btn">
        Register
      </button>
      {adminDashboard ? <Navigate to="/adminDashboard" replace={true} /> : null}
      {userDashboard ? <Navigate to="/userDashboard" replace={true} /> : null}
      {register ? <Navigate to="/register" replace={true} /> : null}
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

export default Login;
