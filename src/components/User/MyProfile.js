import React, { useEffect, useState } from "react";
import CustomAlert from "../../alert/CustomAlert";
import axios from "../../api/axios";
import backend_url from "../../api/backend_URL";

import Box from "@mui/material/Box";
import Grid from "@mui/material/Unstable_Grid2";
import TextField from "@mui/material/TextField";
import FormControl from "@mui/material/FormControl";
import FormHelperText from "@mui/material/FormHelperText";
import InputLabel from "@mui/material/InputLabel";
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import { DataGrid } from "@mui/x-data-grid";
import { styled } from "@mui/material/styles";

import "./MyProfile.css";

const MyProfile = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phonenumber, setphonenumber] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [passwordError, setPasswordError] = useState(true);
  const [show, setShow] = useState(true);

  const response = async () => {
    try {
      const response = await axios.post(
        backend_url.GetUserByUserId_URL +
          "?id=" +
          sessionStorage.getItem("UserId")
      );
      if (response.status === 200) {
        setName(response.data.name);
        setEmail(response.data.email);
        setPassword(response.data.password);
        setphonenumber(response.data.phoneNumber);
        console.log(response.data);
        console.log(response.data.name);
      }
    } catch (error) {}
  };



  useEffect(() => {
    response();
    console.log("phonenumber:" + phonenumber);
  }, []);

  const handleOnClick= async () => {
      const response = await axios.post(
        backend_url.UpdateUser_URL,
        {
          email: email,
          password: password,
          phonenumber: phonenumber,
          id: sessionStorage.getItem("UserId"),
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      ).then(response =>{
      if (response.status === 200) {
        console.log(response)
        alert("Update successfully");
        window.location.reload();
      }}).catch(error => {if (error.response) {
        if (error.response.status === 410) {
          alert("Wrong Email Format");
        } else if (error.response.status === 411) {
          alert("Wrong Phone Format");
        }
      } else {
        alert("Update failed");
      }})
  };

  const handleOnAdd = async () => {
    setShow(true);
  };

  const handleOnShow = async () => {
    setShow(false);
  };

  const handleConfirmPasswordChange = (e) => {
    setConfirmPassword(e.target.value);

    if (e.target.value!== password) {
      setPasswordError(true);
    } else {
      setPasswordError(false);
    }
  };
  return (
    <div>
      <div className="Record">
        <Box>

        <Button
            onClick={handleOnAdd}
            variant="contained"
            sx={{ float: "left", marginLeft: "20%" }}
            disabled={show}
          >
            Show My Profile
          </Button>
          <Button
            onClick={handleOnShow}
            variant="contained"
            sx={{ float: "right", marginRight: "20%" }}
            disabled={!show}
          >
            Change Password
          </Button>

          <br/>
          <br/>
          <br/>
          <br/>
          <br/>

          <Grid container spacing={5} height={'auto'} display={show ? null : "none"}>
            <Grid
              item
              xs={6}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <FormControl>
                <FormHelperText style={{ fontSize: "15px" }}>
                  Username
                </FormHelperText>
                <TextField
                  style={{ width: "250px", height: "auto" }} // Add color: black to change text color
                  value={name}
                  disabled
                />
              </FormControl>
            </Grid>

            <Grid
              item
              xs={6}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <FormControl>
                <FormHelperText style={{ fontSize: "15px" }}>
                  Email
                </FormHelperText>
                <TextField
                
                  style={{ width: "250px", height: "auto" }} // Add color: black to change text color
                  type="email"
                  value={email}
                  variant="standard"
                  onChange={(event) => setEmail(event.target.value)}
                />
              </FormControl>
            </Grid>

            <Grid
              item
              xs={6}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <FormControl>
                <FormHelperText style={{ fontSize: "15px" }}>
                  Phone Number
                </FormHelperText>
                <TextField
                
                  style={{ width: "250px", height: "auto" }} // Add color: black to change text color
                  type="text"
                  value= {phonenumber}
                  variant="standard"
                  onChange={(event) => setphonenumber(event.target.value)}
                />
              </FormControl>
            </Grid>

            <Grid
              xs={6}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginTop: "15px",
              }}
              container
            >
              <Button
                variant="contained"
                onClick={handleOnClick}
              >
                Update
              </Button>
            </Grid>

          </Grid>

          <Grid container spacing={5} height={'auto'} display={show ?  "none" : null}>


            <Grid
              item
              xs={6}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <FormControl required sx={{ height: 20 }}>
                <TextField
                  required
                  label="Password"
                  onChange={(event) => setPassword(event.target.value)}
                  style={{ width: "250px", height: "auto" }}
                />
                <FormHelperText>
                </FormHelperText>
              </FormControl>
            </Grid>

            <Grid
              item
              xs={6}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <FormControl required sx={{ height: 20 }}>
                <TextField
                  required
                  label="Confirm Password"
                  onChange={handleConfirmPasswordChange}
                  style={{ width: "250px", height: "auto" }}
                  error={passwordError}
                />
                <FormHelperText>
                  {passwordError? "Passwords do not match" : ""}
                </FormHelperText>
              </FormControl>
            </Grid>

            <Grid
              xs={6}
              style={{
                display: "flex",
                alignItems: "right",
                justifyContent: "right",
                marginTop: "50px",
              }}
              container
            >
              <Button
                variant="contained"
                sx={{ float: "right" }}
                onClick={handleOnClick}
                disabled={passwordError}
              >
                Change
              </Button>
            </Grid>

          </Grid>
          
        </Box>
      </div>
    </div>
  );
};

export default MyProfile;
