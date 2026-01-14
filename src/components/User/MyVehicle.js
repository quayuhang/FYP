import React, { useState } from "react";
import CustomAlert from "../../alert/CustomAlert";
import axios from "../../api/axios";
import backend_url from "../../api/backend_URL";
import { Navigate } from "react-router-dom";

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

import "./MyVehicle.css";

const StyledGridOverlay = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  height: "100%",
  "& .ant-empty-img-1": {
    fill: theme.palette.mode === "light" ? "#aeb8c2" : "#262626",
  },
  "& .ant-empty-img-2": {
    fill: theme.palette.mode === "light" ? "#f5f5f7" : "#595959",
  },
  "& .ant-empty-img-3": {
    fill: theme.palette.mode === "light" ? "#dce0e6" : "#434343",
  },
  "& .ant-empty-img-4": {
    fill: theme.palette.mode === "light" ? "#fff" : "#1c1c1c",
  },
  "& .ant-empty-img-5": {
    fillOpacity: theme.palette.mode === "light" ? "0.8" : "0.08",
    fill: theme.palette.mode === "light" ? "#f5f5f5" : "#fff",
  },
}));

function CustomNoRowsOverlay() {
  return (
    <StyledGridOverlay>
      <svg
        style={{ flexShrink: 0 }}
        width="240"
        height="200"
        viewBox="0 0 184 152"
        aria-hidden
        focusable="false"
      >
        <g fill="none" fillRule="evenodd">
          <g transform="translate(24 31.67)">
            <ellipse
              className="ant-empty-img-5"
              cx="67.797"
              cy="106.89"
              rx="67.797"
              ry="12.668"
            />
            <path
              className="ant-empty-img-1"
              d="M122.034 69.674L98.109 40.229c-1.148-1.386-2.826-2.225-4.593-2.225h-51.44c-1.766 0-3.444.839-4.592 2.225L13.56 69.674v15.383h108.475V69.674z"
            />
            <path
              className="ant-empty-img-2"
              d="M33.83 0h67.933a4 4 0 0 1 4 4v93.344a4 4 0 0 1-4 4H33.83a4 4 0 0 1-4-4V4a4 4 0 0 1 4-4z"
            />
            <path
              className="ant-empty-img-3"
              d="M42.678 9.953h50.237a2 2 0 0 1 2 2V36.91a2 2 0 0 1-2 2H42.678a2 2 0 0 1-2-2V11.953a2 2 0 0 1 2-2zM42.94 49.767h49.713a2.262 2.262 0 1 1 0 4.524H42.94a2.262 2.262 0 0 1 0-4.524zM42.94 61.53h49.713a2.262 2.262 0 1 1 0 4.525H42.94a2.262 2.262 0 0 1 0-4.525zM121.813 105.032c-.775 3.071-3.497 5.36-6.735 5.36H20.515c-3.238 0-5.96-2.29-6.734-5.36a7.309 7.309 0 0 1-.222-1.79V69.675h26.318c2.907 0 5.25 2.448 5.25 5.42v.04c0 2.971 2.37 5.37 5.277 5.37h34.785c2.907 0 5.277-2.421 5.277-5.393V75.1c0-2.972 2.343-5.426 5.25-5.426h26.318v33.569c0 .617-.077 1.216-.221 1.789z"
            />
          </g>
          <path
            className="ant-empty-img-3"
            d="M149.121 33.292l-6.83 2.65a1 1 0 0 1-1.317-1.23l1.937-6.207c-2.589-2.944-4.109-6.534-4.109-10.408C138.802 8.102 148.92 0 161.402 0 173.881 0 184 8.102 184 18.097c0 9.995-10.118 18.097-22.599 18.097-4.528 0-8.744-1.066-12.28-2.902z"
          />
          <g className="ant-empty-img-4" transform="translate(149.65 15.383)">
            <ellipse cx="20.654" cy="3.167" rx="2.849" ry="2.815" />
            <path d="M5.698 5.63H0L2.898.704zM9.259.704h4.985V5.63H9.259z" />
          </g>
        </g>
      </svg>
      <Box sx={{ mt: 1 }}>No Rows</Box>
    </StyledGridOverlay>
  );
}

const MyVehicle = () => {
  const [vehicle, setVehicle] = useState("");
  const [vehicleColor, setVehicleColor] = useState("");
  const [vehicleModel, setVehicleModel] = useState("");

  const [vehicleValidation, setVehicleValidation] = useState(false);
  const [vehicleColorValidation, setVehicleColorValidation] = useState(false);
  const [show, setShow] = useState(true);

  const [alertMessage, setAlertMessage] = useState("");
  const [alertType, setAlertType] = useState("");

  const [data, setData] = useState([]);
  const [columns, setColumns] = useState([]);

  const color = [
    "Red",
    "Blue",
    "Green",
    "Yellow",
    "Purple",
    "Orange",
    "Pink",
    "Brown",
    "Gray",
    "Gold",
    "Silver",
  ];

  const carModels = [
    "Audi A3",
    "Audi A4",
    "BMW 3 Series",
    "BMW 5 Series",
    "Fiat 500",
    "Ford EcoSport",
    "Ford Everest",
    "Ford Mustang",
    "Ford Ranger",
    "Honda Accord",
    "Honda City",
    "Honda Civic",
    "Honda CR-V",
    "Honda HR-V",
    "Honda Jazz",
    "Hyundai Elantra",
    "Hyundai Kona",
    "Hyundai Santa Fe",
    "Hyundai Sonata",
    "Hyundai Tucson",
    "Jaguar F-PACE",
    "Jaguar XE",
    "Jeep Renegade",
    "Jeep Wrangler",
    "Kia Carnival",
    "Kia Cerato",
    "Kia Picanto",
    "Kia Seltos",
    "Kia Sportage",
    "Lexus ES",
    "Lexus NX",
    "Lexus RX",
    "Lexus UX",
    "Mazda CX-30",
    "Mazda CX-5",
    "Mazda CX-8",
    "Mazda CX-9",
    "Mazda MX-5",
    "Mercedes-Benz A-Class",
    "Mercedes-Benz C-Class",
    "Mercedes-Benz GLA",
    "Mercedes-Benz GLC",
    "Mini Cooper",
    "Mini Countryman",
    "Mitsubishi ASX",
    "Mitsubishi Triton",
    "MG ZS",
    "Nissan Almera",
    "Nissan Leaf",
    "Nissan Navara",
    "Nissan Serena",
    "Nissan X-Trail",
    "Peugeot 2008",
    "Peugeot 208",
    "Peugeot 3008",
    "Peugeot 5008",
    "Porsche Cayenne",
    "Porsche Macan",
    "Proton Alza",
    "Proton Persona",
    "Proton Saga",
    "Renault Captur",
    "Renault Koleos",
    "Renault Megane",
    "Subaru Forester",
    "Subaru Outback",
    "Subaru XV",
    "Suzuki Jimny",
    "Suzuki Swift",
    "Suzuki Vitara",
    "Toyota C-HR",
    "Toyota Camry",
    "Toyota Corolla Altis",
    "Toyota Fortuner",
    "Toyota Hilux",
    "Toyota Rush",
    "Toyota Vios",
    "Volkswagen Golf",
    "Volkswagen Passat",
    "Volkswagen Polo",
    "Volkswagen Tiguan",
    "Volkswagen Vento",
    "Volvo S60",
    "Volvo XC40",
    "Volvo XC60",
    "Volvo XC90",
  ];

  const showAlert = (type, message) => {
    setAlertType(type);
    setAlertMessage(message);
  };

  const handleVehicleChange = (e) => {
    const newVehicleValue = e.target.value.toUpperCase();

    // 此处进行车辆值的验证
    const validVehiclePattern = /^[A-Z]{3}\d{4}$/; // AAA0000 类似的规则

    if (validVehiclePattern.test(newVehicleValue)) {
      setVehicle(newVehicleValue);
      setVehicleValidation(false); // 清除验证错误
    } else {
      setVehicle(""); // 清除车辆值
      setVehicleValidation(true); // 显示验证错误
    }
  };

  const handleVehicleColorChange = (e) => {
    setVehicleColor(e.target.value);
  };

  const handleVehicleModelChange = (e) => {
    setVehicleModel(e.target.value);
  };

  const handleOnClick = async () => {
    const userId = sessionStorage.getItem("UserId");

    const response = await axios.post(
      backend_url.AddVehicle_URL,
      {
        userId: userId,
        vehiclePlateNumber: vehicle,
        vehicleColor: vehicleColor,
        vehicleModel: vehicleModel,
      },
      { headers: { "Content-Type": "application/json" } }
    ).
    then(response => {
      if (response.status === 200) {
        showAlert("success", "Vehicle Add successfully");
        setTimeout(() => {
          window.location.reload();
        }, 5000);
    }}).catch(error =>{if(error.response){
      if(error.response.status === 409){
        showAlert("error", "Vehicle Plate Number Have Been Used");
      }
      else{
        showAlert("alert","Payment Failed. Please Check your Card Detail!")
      }

    }})
  };

  const handleOnShow = async () => {
    setShow(false);
    fetchData();
  };

const fetchData = async () => {
  try {
    const userId = sessionStorage.getItem("UserId");
    const response = await axios.post(
      backend_url.GetVehicleByUserId_URL + "?userId=" + userId
    );
    if (response.status === 200) {
      fetchColumns(response.data);
    } else {
      showAlert("error", "Failed to fetch data");
    }
  } catch (error) {
    showAlert("error", "An error occurred while fetching data");
  }
};

const fetchColumns = (responseData) => {
  if (responseData.length > 0) {
    const firstRow = responseData[0];
    const columnNames = Object.keys(firstRow);
    const dynamicColumns = columnNames.map((name) => ({
      field: name,
      headerName: name,
      width: 200,
      editable: true,
    }));

    dynamicColumns.push({
      field: "delete",
      headerName: "Delete",
      width: 100,
      sortable: false,
      renderCell: (params) => (
        <Button
          variant="outlined"
          color="secondary"
          onClick={() => handleDelete(params.row.id)} // Replace 'id' with the actual unique identifier in your data
        >
          Delete
        </Button>
      ),
    });
    setColumns(dynamicColumns);
    setData(responseData);
  }
};

const handleDelete = (id) => {
  const response = axios
    .delete(backend_url.DeleteVehicle_URL + "?vehicleId=" + id)
    .then((res) => {
      if (res.status === 200) {
        alert("Vehicle Deleted Successfully");
        setTimeout(() => {
          window.location.reload();
        }, 1000);
      }
    })
    .catch((err) => {
      if (err.response) {
        if (err.response.status === 410) {
          alert("Vehicle Still in use. Cant Delete");
        }
      }
    });
};

  const handleOnAdd = async () => {
    setShow(true);
  };

  return (
    <div>
      <div className="Vehicle">
        <Box>
          <Button
            onClick={handleOnAdd}
            variant="contained"
            sx={{ float: "left", marginLeft: "20%" }}
            disabled={show}
          >
            Add New Vehicle
          </Button>
          <Button
            onClick={handleOnShow}
            variant="contained"
            sx={{ float: "right", marginRight: "20%" }}
            disabled={!show}
          >
            Show My Vehicle
          </Button>
          <br/>
          <br/>
          <br/>
          <br/>
          <br/>
          <Grid
            container
            spacing={10}
            height={350}
            display={show ? null : "none"}
          >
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
                  label="Vehicle Plate Number"
                  onChange={handleVehicleChange}
                  error={vehicleValidation}
                  style={{ width: "250px", height: "auto" }}
                />
                <FormHelperText>
                  {vehicleValidation
                    ? "Invalid vehicle format (e.g., AAA0000)"
                    : "Required"}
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
                <InputLabel>Vehicle Color</InputLabel>
                <Select
                  style={{ width: "150px", height: "auto" }}
                  label="Vehicle Color *"
                  onChange={handleVehicleColorChange}
                  required
                >
                  {color.map((color) => (
                    <MenuItem value={color}>{color}</MenuItem>
                  ))}
                </Select>
                <FormHelperText>
                  {vehicleColorValidation ? "Invalid color format" : "Required"}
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
                <InputLabel>Vehicle Model</InputLabel>
                <Select
                  style={{ width: "250px", height: "auto" }}
                  label="Vehicle Model *"
                  onChange={handleVehicleModelChange}
                  required
                >
                  {carModels.map((carModels) => (
                    <MenuItem value={carModels}>{carModels}</MenuItem>
                  ))}
                </Select>
                <FormHelperText>Required</FormHelperText>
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
                sx={{ float: "right" }}
                onClick={handleOnClick}
                disabled={
                  vehicle === "" || vehicleColor === "" || vehicleModel === ""
                }
              >
                Add
              </Button>
            </Grid>
          </Grid>

          <Grid display={show ? "none" : null}>
            <DataGrid
            
              autoHeight
              columns={columns}
              rows={data}
              slots={{ noRowsOverlay: CustomNoRowsOverlay }}
              sx={{ "--DataGrid-overlayHeight": "300px" }}
            />
          </Grid>
        </Box>

        {alertMessage && (
          <CustomAlert message={alertMessage} type={alertType} />
        )}
      </div>
    </div>
  );
};

export default MyVehicle;
