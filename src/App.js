import './App.css';

import React, { useEffect, useState } from "react";
import { Grid, Typography, Paper } from "@mui/material";
import { Route, Routes, useNavigate } from "react-router-dom";

import TopBar from "./components/TopBar";
import UserDetail from "./components/UserDetail";
import UserList from "./components/UserList";
import UserPhotos from "./components/UserPhotos";
import LoginRegister from "./components/LoginRegister"
import UploadPhoto from './components/UploadPhoto';
import Register from './components/Register';
import EditProfile from './components/EditProfile';

const App = (props) => {
  const [user, setUser] = useState(null);
  const [openUpload, setOpenUpload] = useState(false);
  const [photoReloadFlag, setPhotoReloadFlag] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    async function checkLogin(){
      try {
        const res = await fetch("http://localhost:8081/admin/checklogin", {
          credentials: "include"
        })
        if(!res.ok){
          throw new Error("Not logged in.");
        }
        const curUser = await res.json();
        setUser(curUser);
      } catch (e){
        setUser(null);
      }
    }
    checkLogin();
  }, [])
  if(!user){
    return <div>
      <LoginRegister onLogin={setUser}></LoginRegister>
    </div>
  }
  async function handleLogout() {
    try {
      const res = await fetch("http://localhost:8081/admin/logout", {
        method: "POST",
        credentials: "include"
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.error);
      }
      alert(data.message);
      setUser(null);
    } catch(e){
      alert("Logout failed");
    }
  }

  function showEdit(){
    navigate(`/users/${user._id}/edit`)
  }
  

  return (
    <>
      <Grid container spacing={2}>
        {/* <Grid item xs={12}>
          <TopBar
            user={user}
            onLogout={handleLogout}
            onAddPhoto={() => setOpenUpload(true)}
            onShowEdit={() => showEdit()}
          />
        </Grid> */}

        <UploadPhoto
          open={openUpload}
          onClose={() => setOpenUpload(false)}
          onUploaded={() => {
            setOpenUpload(false);
            setPhotoReloadFlag((v) => v + 1);
          }}
        />

        <div className="main-topbar-buffer" />

        <Routes>
          <Route
            path="/users/:userId/edit"
            element={
              <Grid item xs={12}>
                <Paper className="main-grid-item">
                  <EditProfile user={user} setUser={setUser}/>
                </Paper>
              </Grid>
            }
          />

          <Route
            path="/*"
            element={
              <>
                <Grid item xs={12}>
                  <TopBar
                    user={user}
                    onLogout={handleLogout}
                    onAddPhoto={() => setOpenUpload(true)}
                    onShowEdit={() => showEdit()}
                  />
                </Grid>
                <Grid item sm={3}>
                  <Paper className="main-grid-item">
                    <UserList />
                  </Paper>
                </Grid>

                <Grid item sm={9}>
                  <Paper className="main-grid-item">
                    <Routes>
                      <Route path="/users/:userId" element={<UserDetail />} />
                      <Route
                        path="/photos/:userId"
                        element={
                          <UserPhotos
                            currentUser={user}
                            reloadFlag={photoReloadFlag}
                          />
                        }
                      />
                      <Route path="/users" element={<UserList />} />
                    </Routes>
                  </Paper>
                </Grid>
              </>
            }
          />
        </Routes>
      </Grid>
    </>
  );
}

export default App;
