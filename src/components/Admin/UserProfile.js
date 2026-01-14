import React, { useState, useEffect } from "react";
import axios from "../../api/axios";
import backend_url from "../../api/backend_URL";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Collapse,
} from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import "./UserProfile.css";

const UserProfile = () => {
  const [data, setData] = useState([]);
  const [openRows, setOpenRows] = useState({});
  const itemsPerPage = 5;
  const [currentPage, setCurrentPage] = useState(1);

  const GetAllUsersWithVehicles = async () => {
    const response = await axios
      .get(backend_url.GetAllUsersWithVehicles_URL)
      .then((res) => {
        setData(res.data);
        console.log(res.data);
      });
  };

  useEffect(() => {
    GetAllUsersWithVehicles();
  }, []);

  const totalPages = Math.ceil(data.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = data.slice(startIndex, endIndex);

  const handleExpand = (userId) => {
    setOpenRows((prevState) => ({
      ...prevState,
      [userId]: !prevState[userId],
    }));
  };

  return (
    <div className="user-profile">
      <TableContainer component={Paper} className="table-container">
        <Table aria-label="User and Vehicle Data">
          <TableHead className="table-head">
            <TableRow>
              <TableCell>User ID</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>phoneNumber</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {currentData.map((user) => (
              <React.Fragment key={user.id}>
                <TableRow>
                  <TableCell>{user.id}</TableCell>
                  <TableCell>{user.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.phoneNumber}</TableCell>
                  <TableCell>
                    {user.vehicles.length > 0 ? (
                      <Button
                        onClick={() => handleExpand(user.id)}
                        variant="outlined"
                        className="button"
                        size="small"
                        style={{
                          backgroundColor: "#008CBA",
                          color: "white",
                          padding: "5px 10px",
                          margin: "5px 0",
                          border: "none",
                          borderRadius: "4px",
                          cursor: "pointer",
                        }}
                      >
                        {openRows[user.id] ? (
                          <KeyboardArrowUpIcon />
                        ) : (
                          <KeyboardArrowDownIcon />
                        )}
                        Show Vehicles
                      </Button>
                    ) : (
                      <Button disabled size="small">
                        No Vehicles
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
                <TableRow
                  style={{ display: openRows[user.id] ? "table-row" : "none" }}
                >
                  <TableCell colSpan={5}>
                    <TableContainer
                      component={Paper}
                    >
                      <Table>
                        <TableHead className="table-head">
                          <TableRow>
                            <TableCell>Vehicle ID</TableCell>
                            <TableCell>Plate Number</TableCell>
                            <TableCell>Model</TableCell>
                            <TableCell>Color</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {user.vehicles.map((vehicle) => (
                            <TableRow key={vehicle.id}>
                              <TableCell>{vehicle.id}</TableCell>
                              <TableCell>{vehicle.vehiclePlateNumber}</TableCell>
                              <TableCell>{vehicle.vehicleModel}</TableCell>
                              <TableCell>{vehicle.vehicleColor}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </TableCell>
                </TableRow>
              </React.Fragment>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <div className="pagination">

        <button
          onClick={() => setCurrentPage(currentPage === 1 ? 1 : currentPage - 1)}
          disabled={currentPage === 1}
          style={{
            backgroundColor: "#008CBA",
            color: "white",
            padding: "5px 10px",
            margin: "5px 0",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Previous
        </button>
        <button
          onClick={() =>
            setCurrentPage(currentPage === totalPages ? totalPages : currentPage + 1)
          }
          disabled={currentPage === totalPages}
          style={{
            backgroundColor: "#008CBA",
            color: "white",
            padding: "5px 10px",
            margin: "5px 0",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            marginLeft: "10px",
          }}
        >
          Next
        </button>
        <p style={{display: "inline-block", float: "right"}}>
          Page {currentPage} of {totalPages}
        </p>
      </div>
    </div>
  );
};

export default UserProfile;
