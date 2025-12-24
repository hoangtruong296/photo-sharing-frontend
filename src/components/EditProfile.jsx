import React, { useEffect, useState } from "react";
import { Button, Typography, Paper, TextField, Divider } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function EditProfile({user, setUser}){
    const navigate = useNavigate();
    const [profile, setProfile] = useState({
        first_name: "",
        last_name: "",
        location: "",
        description: "",
        occupation: "" 
    });
    
    useEffect(() => {
        setProfile({
            first_name: user.first_name,
            last_name: user.last_name,
            location: user.location,
            description: user.description,
            occupation: user.occupation 
        })
    }, [user]);
    async function handleEdit() {
        try {
            const res = await fetch(`http://localhost:8081/api/user/editprofile/${user._id}`, {
                method: "PUT",
                credentials: "include",
                headers: {
                    "Content-type": "application/json"
                },
                body: JSON.stringify(profile)
            });
            const data = await res.json();
            if(!res.ok){
                alert(data.error);
            }
            setUser(data);
            alert("Profile updated");
        } catch (e){
            alert("Server error");
        }
    }

    return (
        <Paper>
            <Typography>
                Edit your profile...
            </Typography>
            <TextField label="First Name" 
                value={profile.first_name}
                onChange={(e) => setProfile({...profile, first_name: e.target.value})}    
            />
            <TextField label="Last Name" 
                value={profile.last_name}
                onChange={(e) => setProfile({...profile, last_name: e.target.value})}    
            />
            <Divider/>
            <TextField label="Location" 
                value={profile.location}
                onChange={(e) => setProfile({...profile, location: e.target.value})}    
            />
            <Divider/>
            <TextField label="Description" 
                value={profile.description}
                onChange={(e) => setProfile({...profile, description: e.target.value})}    
            />
            <Divider/>
            <TextField label="Occupation" 
                value={profile.occupation}
                onChange={(e) => setProfile({...profile, occupation: e.target.value})}    
            />
            <Divider/>
            <Button onClick={() => handleEdit()}>Save</Button>
            <Button onClick={() => navigate("/")}>Back</Button>
        </Paper>
    )
}