import React, { useEffect, useState } from "react";
import {
  Typography,
  Card,
  CardContent,
  CardMedia,
  Divider,
  Box,
  TextField,
  Button
} from "@mui/material";
import { useParams, Link } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData"; 
import "./styles.css";

function UserPhotos({currentUser, reloadFlag}) {
  const { userId } = useParams();
  const [photos, setPhotos] = useState(null);
  const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState({});
  useEffect(() => {
    async function loadPhotos() {
      try {
        const data = await fetchModel(`http://localhost:8081/api/photo/photosOfUser/${userId}`);
        setPhotos(data);
      } catch (error) {
        console.error("Failed to load photos:", error);
        setPhotos([]);
      } finally {
        setLoading(false);
      }
    }
    loadPhotos();
  }, [userId, currentUser, reloadFlag]);

  async function handleComment(photoId) {
    const text = commentText[photoId];
    const res = await fetch(`http://localhost:8081/api/photo/commentsOfPhoto/${photoId}`, {
      method: "POST",
      headers: {
        "Content-type": "application/json"
      },
      credentials: "include",
      body: JSON.stringify({comment: text})
    });
    if(!res.ok){
      alert(await res.json());
      return;
    }
    setCommentText({
      ...commentText, [photoId]: ""
    });

    const updated = await fetchModel(`http://localhost:8081/api/photo/photosOfUser/${userId}`);
    setPhotos(updated);
  }

  if (loading) {
    return <Typography>Loading photos...</Typography>;
  }

  if (!photos || photos.length === 0) {
    return <Typography>No photos found for this user.</Typography>;
  }

  async function handleDeletePhoto(photoId) {
    const res = await fetch(`http://localhost:8081/api/photo/${photoId}`, {
      method: "DELETE",
      credentials: "include"
    });
    const msg = await res.json();
    if(!res.ok){
      alert(msg.error);
      return;
    }
    alert(msg.message);
    const updated = await fetchModel(`http://localhost:8081/api/photo/photosOfUser/${userId}`);
    setPhotos(updated);
  }

  async function handleDeleteComment(photoId, commentId){
    try {
      const res = await fetch(`http://localhost:8081/api/photo/${photoId}/comment/${commentId}`,
        {
          method: "DELETE",
          credentials: "include"
        }
      );
      const msg = await res.json();
      if(!res.ok){
        alert(msg.error);
        return;
      }
      alert(msg.message); 
      const updated = await fetchModel(`http://localhost:8081/api/photo/photosOfUser/${userId}`);
      setPhotos(updated); 
    } catch (e){
      console.log("error");
      alert("Server error.");
    }
  }

  return (
    <div className="user-photos-container">
      {photos.map((photo) => (
        <Card key={photo._id} sx={{ mb: 3, p: 2 }}>
          <CardMedia
            component="img"
            image={`http://localhost:8081/images/${photo.file_name}`}
            alt="User photo"
            sx={{
              width: "100%",
              maxWidth: 600,
            }}
          />
          {photo.user_id === currentUser._id && (
            <Button onClick={() => handleDeletePhoto(photo._id)}>Delete</Button>
          )}
          <CardContent>
            <Typography variant="body2">
              Uploaded: {new Date(photo.date_time).toLocaleString()}
            </Typography>
            
            <Typography style={{}} variant="subtitle1">Write a comment:</Typography>
            <TextField fullWidth onChange={(e) => 
              setCommentText({...commentText, [photo._id]: e.target.value})
            }></TextField>
            <Button onClick={() => handleComment(photo._id)}>Post comment</Button>

            {photo.comments && photo.comments.length > 0 && (
              <Box sx={{ mt: 2 }}>
                <Divider sx={{ mb: 1 }} />
                <Typography variant="subtitle1">Comments:</Typography>
                {photo.comments.map((comment) => (
                  <Box key={comment._id} sx={{ mt: 1, mb: 1 }}>
                    <Typography variant="body2">
                      <strong>
                        <Link to={`/users/${comment.user._id}`}>
                          {comment.user.first_name} {comment.user.last_name}
                        </Link>
                      </strong>{" "}
                      ({new Date(comment.date_time).toLocaleString()}):
                    </Typography>
                    
                    <Typography variant="body2">{comment.comment}</Typography>
                    {comment.user._id === currentUser._id && (
                      <Button onClick={() => handleDeleteComment(photo._id, comment._id)}>Delete</Button>
                    )}
                  </Box>
                ))}
              </Box>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default UserPhotos;
