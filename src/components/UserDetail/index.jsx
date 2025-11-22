import React, { useEffect, useState } from "react";
import { Typography, Link as MuiLink } from "@mui/material";
import { useParams, Link } from "react-router-dom";
import "./styles.css";
import  fetchModel  from "../../lib/fetchModelData";

function UserDetail() {
  const { userId } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const data = await fetchModel(`http://localhost:8081/api/User/${userId}`);
        setUser(data);
      } catch (err) {
        console.error("Error fetching user detail:", err);
      }
    };

    loadUser();
  }, [userId]);

  if (!user) {
    return <Typography variant="body1">Loading...</Typography>;
  }

  return (
    <div className="user-detail-container">
      <Typography variant="h5">
        {user.first_name} {user.last_name}
      </Typography>
      <Typography variant="body1">
        <strong>Occupation:</strong> {user.occupation}
      </Typography>
      <Typography variant="body1">
        <strong>Location:</strong> {user.location}
      </Typography>
      <Typography variant="body1">
        <strong>Description:</strong> {user.description}
      </Typography>
      <Typography variant="body1" sx={{ mt: 2 }}>
        <MuiLink component={Link} to={`/photos/${userId}`}>
          View Photos
        </MuiLink>
      </Typography>
    </div>
  );
}

export default UserDetail;
