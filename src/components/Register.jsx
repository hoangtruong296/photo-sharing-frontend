import React, { useState } from "react";
import {
  Divider,
  Typography,
  TextField,
  Button,
  Paper
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import LoginRegister from "./LoginRegister";

export default function Register(onRegister){
    const [register, setRegister] = useState({
        first_name: "",
        last_name: "",
        login_name: "",
        password: "",
        location: "",
        description: "",
        occupation: ""
    });
    const [confirmPass, setConfirmPass] = useState("");
    async function handleRegister() {
        const res = await fetch("http://localhost:8081/api/user/newuser", {
        method: "POST", headers: {
            "Content-type": "application/json"
            }, 
        credentials: "include",
        body: JSON.stringify({
            first_name: register.first_name,
            last_name: register.last_name,
            login_name: register.login_name, 
            password: register.password,
            location: register.location,
            description: register.description,
            occupation: register.occupation
        })
        })

        if(!res){
        const msg = await res.json();
        alert(msg);
        return;
        }
        if(register.password !== confirmPass){
        alert("Confirm password is wrong.");
        return;
        }
        const newUser = await res.json();
        alert(`User ${newUser.first_name} ${newUser.last_name} created.`);

        setRegister({
            login_name: "",
            password: "",
            password2: "",
            first_name: "",
            last_name: "",
            location: "",
            description: "",
            occupation: "",
        });
        setConfirmPass("");
    }

    return (
        <Paper>
            <Typography variant="h6">
                Create an account...
            </Typography>
            <TextField label="First Name" value={register.first_name}
            onChange={(e) => setRegister({...register, first_name: e.target.value})}></TextField>
            <TextField label="Last Name" value={register.last_name}
            onChange={(e) => setRegister({...register, last_name: e.target.value})}></TextField>
            <Divider/>
            <TextField label="Location" value={register.location}
            onChange={(e) => setRegister({...register, location: e.target.value})}></TextField>
            <Divider/>
            <TextField label="Description" value={register.description}
            onChange={(e) => setRegister({...register, description: e.target.value})}></TextField>
            <Divider/>
            <TextField label="Occupation" value={register.occupation}
            onChange={(e) => setRegister({...register, occupation: e.target.value})}></TextField>
            <Divider/>
            <TextField label="Login Name" value={register.login_name}
            onChange={(e) => setRegister({...register, login_name: e.target.value})}></TextField>
            <Divider/>
            <TextField label="Password" type="password" value={register.password}
            onChange={(e) => setRegister({...register, password: e.target.value})}></TextField>
            <Divider/>
            <TextField label="Confirm Password" type="password" value={confirmPass}
            onChange={(e) => setConfirmPass(e.target.value)}></TextField>
            <Divider/>
            <Button onClick={handleRegister}>Create new account</Button>
        </Paper>
    )
}