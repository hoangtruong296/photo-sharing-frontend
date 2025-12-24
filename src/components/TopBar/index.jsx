import React from "react";
import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { useLocation } from "react-router-dom";
import "./styles.css";

function TopBar({ user, onLogout, onAddPhoto, onShowEdit }) {
  const location = useLocation();

  let rightText = "";

  if (user) {
    if (location.pathname === "/users") {
      rightText = "User List";
    } else if (location.pathname.startsWith("/photos/")) {
      rightText = "Photos";
    } else if (location.pathname.startsWith("/users/") || location.pathname.startsWith("/")) {
      rightText = "Hi " + user.first_name;
    }
  }

  return (
    <AppBar className="topbar-appBar" position="absolute">
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* Left */}
        <Typography variant="h6" color="inherit"> 
          Hoàng's Website
        </Typography>

        {/* Center */}
        <Typography variant="h6" color="inherit">
          {user ? rightText : "Please Login"}
        </Typography>

        {/* Right */}
        {user && (
          <>
            <Button color="inherit" onClick={onAddPhoto}>
              Upload Photo
            </Button>

            <Button color="inherit" onClick={onShowEdit}>
              Profile
            </Button>

            <Button color="inherit" onClick={onLogout}>
              Logout
            </Button>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;
