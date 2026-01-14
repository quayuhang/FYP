import React, { useState, useEffect } from "react";
import CustomAlert from "../../alert/CustomAlert";
import axios from "../../api/axios";
import backend_url from "../../api/backend_URL";
import { Navigate } from "react-router-dom";

import dayjs from "dayjs";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Unstable_Grid2";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import InputLabel from "@mui/material/InputLabel";
import FormHelperText from "@mui/material/FormHelperText";
import FormControl from "@mui/material/FormControl";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import BraintreeDropIn from "../../BraintreeDropIn";
import dropin from "braintree-web-drop-in";

import "./UserDashboard.css";

const UserDashboard = () => {
  const clientToken = sessionStorage.getItem("ClientToken");
  const [amount, setAmount] = useState("");
  const [instance, setInstance] = useState(null);
  const [priceFetched, setPriceFetched] = useState(false);

  const [vehicle, setVehicle] = useState([]);
  const [parkingLot, setParkingLot] = useState("");
  const userId = sessionStorage.getItem("UserId");

  const [selectVehicle, setSelectVehicle] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [parkingMinutes, setParkingMinutes] = useState("");

  const [alertMessage, setAlertMessage] = useState("");
  const [alertType, setAlertType] = useState("");

  const closeAlert = () => {
    setAlertMessage("");
  };

  const showAlert = (type, message) => {
    setAlertType(type);
    setAlertMessage(message);
  };

  useEffect(() => {
    const fetchVehicle = async () => {
      try {
        const response = await axios.post(
          backend_url.Vehicle_URL + "?userId=" + userId
        );
        setVehicle(response.data);
      } catch (err) {
        showAlert("warning", "You have no vehicle yet ");
      }
    };

    const fetchParkingLot = async () => {
      try {
        if (selectVehicle && selectedDate && parkingMinutes) {
          const response = await axios.post(
            backend_url.ParkingLotAvailable_URL +
              "?time=" +
              selectedDate.format("YYYY-MM-DD HH:mm") +
              "&duration=" +
              parkingMinutes
          );
          setParkingLot(response.data.parkingLotNumber);
        }
      } catch (err) {
        showAlert("warning", "You have no parking lot yet ");
      }
    };

    if (vehicle.length === 0) {
      fetchVehicle();
    }

    if (parkingMinutes) {
      fetchPrice();
    }

    fetchParkingLot();
  }, [selectVehicle, selectedDate, parkingMinutes]);

  const handleVehicleChange = (event) => {
    setSelectVehicle(event.target.value);
  };

  const handleDateTimeChange = (date) => {
    setSelectedDate(dayjs(date));
  };

  const handleParkingMinutesChange = (event) => {
    setParkingMinutes(event.target.value);
  };

  const fetchPrice = async () => {
    try {
      const response = await axios.get(
        backend_url.GetPriceByTime_URL + "?parkingTime=" + parkingMinutes
      );
      setAmount(response.data);
      setPriceFetched(true);
    } catch (error) {
      alert.name = "error";
    }
  };

  const handleBookAndPay = async () => {
    const { nonce } = await instance.requestPaymentMethod();
    const response = await axios.post(
      backend_url.Reservation_URL,
      {
        userId: userId,
        vehicle: selectVehicle,
        parkingLot: parkingLot,
        reservationTime: selectedDate.format("YYYY-MM-DD HH:mm"),
        parkingMinutes: parkingMinutes,
        payment_method_nonce: nonce,
        amount: amount,
      },
      { headers: { "Content-Type": "application/json" } }
    ).then(response => {
      if (response.status === 200) {
        showAlert("success", "Parking space booked successfully");
        setTimeout(() => {
          window.location.reload();
        }, 5000);
      };
    }).catch(error =>{if(error.response){
      showAlert("alert","Payment Failed. Please Check your Card Detail!")
    }})
  };

  useEffect(() => {
    if (!clientToken) return;

    const setupDropIn = async () => {
      try {
        const dropInContainer = document.getElementById("dropin-container");

        if (dropInContainer) {
          dropInContainer.innerHTML = ""; // Clear any existing content
              const dropInInstance = await dropin.create({
                authorization: clientToken,
                container: dropInContainer,
              });
              setInstance(dropInInstance);
              dropInInstance.on("paymentMethodRequestable", (event) => {
                // Enable your submit button or handle other UI changes
              });
            
        } else {
          console.error("Drop-in container not found!");
        }
      } catch (error) {
        console.error("Error initializing drop-in:", error);
      }
    };

    setupDropIn();
  }, [clientToken, amount]);

  return (
    <div>
      <div className="Book">
        <Box>
          <p>Book a parking space</p>
          <br />
          <Grid container spacing={10} height={"100px"}>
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
                <InputLabel>Vehicle</InputLabel>
                <Select
                  style={{ width: "150px", height: "50px" }}
                  label="Vehicle *"
                  onChange={handleVehicleChange}
                >
                  {vehicle.map((vehicle) => (
                    <MenuItem
                      key={vehicle.id}
                      value={vehicle.vehiclePlateNumber}
                    >
                      {vehicle.vehiclePlateNumber}
                    </MenuItem>
                  ))}
                </Select>

                <FormHelperText>Required</FormHelperText>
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
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DateTimePicker
                    label="Date Time *"
                    onChange={handleDateTimeChange}
                    minDateTime={dayjs()} // Set minDateTime to the current date and time
                    maxDate={dayjs().add(7, "day")} // Set maxDate to one week in the future
                    minutesStep={60}
                    ampm={false} // Set to 24-hour format
                    format="DD/MM/YYYY HH:mm" // Specify the desired format
                    value={selectedDate}
                  />
                </LocalizationProvider>

                <FormHelperText>Required</FormHelperText>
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
              <FormControl required sx={{ height: 20, marginLeft: "150px" }}>
                <InputLabel>Parking Minutes</InputLabel>
                <Select
                  style={{ width: "300px", height: "50px" }}
                  label="Parking Minutes *"
                  onChange={handleParkingMinutesChange}
                >
                  <MenuItem value={"60"}>1 Hour</MenuItem>
                  <MenuItem value={"120"}>2 Hour</MenuItem>
                  <MenuItem value={"180"}>3 Hour</MenuItem>
                  <MenuItem value={"240"}>4 Hour</MenuItem>
                  <MenuItem value={"300"}>5 Hour</MenuItem>
                  <MenuItem value={"360"}>6 Hour</MenuItem>
                </Select>

                <FormHelperText>Required</FormHelperText>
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
              {amount ? (
                <TextField
                  style={{ height: 20, width: "60%" }}
                  value={"Your Amount is " + amount}
                  readOnly
                />
              ) : (
                <TextField
                  style={{ height: 20, width: "60%" }}
                  value={"Your Amount will be auto generated"}
                  disabled
                />
              )}
            </Grid>
            <Grid
          item
          xs={12}
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: "10px",
            width: "100%",
          }}
        >
          {parkingLot ? (
            <TextField
              style={{ width: "50%" }}
              value={"Your Parking Lot at " + parkingLot}
              readOnly
            />
          ) : (
            <TextField
              style={{ width: "50%" }}
              value={"Your Parking Lot will be auto generated"}
              disabled
            />
          )}
        </Grid>

        <Grid
          item
          xs={12}
          style={{
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div id="dropin-container"></div>
        </Grid>

        <Grid
          container
          justifyContent="flex-end"
          alignItems="flex-end"
          style={{ marginLeft: "1000px" }}
        >
          <Button
            color="primary"
            size="medium"
            variant="filled"
            onClick={handleBookAndPay}
            disabled={
              selectVehicle === "" || !selectedDate || parkingMinutes === ""
            }
          >
            Book and Pay
          </Button>
        </Grid>
        </Grid>
      </Box>
        {alertMessage && (
          <CustomAlert
            message={alertMessage}
            type={alertType}
            onClose={closeAlert}
          />
        )}
      </div>
    </div>
  );
};

export default UserDashboard;
