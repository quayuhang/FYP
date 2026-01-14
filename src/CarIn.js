import React, { useState, useEffect } from "react";
import BraintreeDropIn from "./BraintreeDropIn";
import { useLocation } from "react-router-dom";
import axios from "./api/axios";
import backend_URL from "./api/backend_URL";

const CarIn = () => {
  const location = useLocation();
  const vehiclePlateNumber = location.search.split("=")[1];
  const [parkingLot, setParkingLot] = useState("");
  const [err, setErr] = useState(true);
  const [error, setError] = useState("");
  const CarIn = async () => {
    const response = await axios
      .post(backend_URL.CarIn_URL + "?vehicleplateNumber=" + vehiclePlateNumber)
      .then((res) => {
        if (res.status === 200) {
          setParkingLot(JSON.stringify(res.data.parkingLot.parkingLotNumber));
        }
      })
      .catch((err) => {
        if (err.response) {
          if (err.response.status === 400) {
            setErr(false);
            setError(err.response.data);
          }
        }
      });
  };

  useEffect(() => {
    CarIn();
  }, []);
  return (
    <div>
      <h1>CarIn</h1>
      {err ? (
        <div>
          <h1>Your Vehicle is {vehiclePlateNumber}</h1>
          <h1>Your Parking Place is {parkingLot}</h1>
        </div>
      ) : (
        <div>
          <h1>{error}</h1>
        </div>
      )}
    </div>
  );
};

export default CarIn;
