import React, { useState, useEffect } from 'react';
import BraintreeDropIn from './BraintreeDropIn';
import { useLocation } from "react-router-dom";
import axios from "./api/axios";
import backend_URL from "./api/backend_URL";

const CarOut = () => {
  ///carOut?vehicleplatenumber=PJG8899
  const location = useLocation();
  const vehiclePlateNumber = location.search.split("=")[1];
  const [data, setData] = useState("");
  const CarOut = async () => {
    const response = await axios.post(
      backend_URL.CarOut_URL +
        "?vehiclePlateNumber=" +
        vehiclePlateNumber,
    ).then(response => {
      if (response.status === 200) {
        setData(JSON.stringify(response.data))
      };
    })
  };
  useEffect(() => {
    CarOut();
  }, []);
  return (
    <div>
      <h1>CarOut</h1>
      <h1>{data}</h1>
    </div>
  );
};

export default CarOut;
