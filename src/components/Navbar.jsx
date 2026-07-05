import React from "react";
import { Stack } from "@mui/material";
import { Link } from "react-router-dom";
// Ensure logo is correctly imported if it's a local file
import logo from "../assets/logo.png";  // Change path if necessary
import SearchBar from "./SearchBar";

const Navbar = () => (
  <Stack
    direction="row"
    alignItems="center"
    p={2}
    sx={{
      position: "sticky",
      background: "#000",
      top: "0",
      justifyContent: "space-between",
    }}
  >
    <Link to="/" style={{ display: "flex", alignItems: "center" }}>
      {/* Ensure the image path is correct */}
      <img src={logo} alt="logo" height={45} />
    </Link>
    <SearchBar />
  </Stack>
);

export default Navbar;
