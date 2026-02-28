import { useState } from "react";
import {
  Container,
  Typography,
  TextField,
  Button,
  Box,
  Paper,
} from "@mui/material";

function UserForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    requirement: "",
    latitude: "",
    longitude: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const getLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setFormData((prev) => ({
          ...prev,
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        }));
      },
      () => {
        alert("Unable to retrieve location");
      }
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(formData);
    const res = await fetch("/api/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    const data = await res.json();
    alert(data.message);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 2,
      }}
    >
      <Container maxWidth="sm">
        <Paper elevation={4} sx={{ p: 4 }}>
          <Typography
            variant="h5"
            align="center"
            gutterBottom
            sx={{ fontWeight: "bold" }}
          >
            Contact Us
          </Typography>

          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{ display: "flex", flexDirection: "column", gap: 2 }}
          >
            <TextField
              name="fullName"
              label="Full Name"
              required
              onChange={handleChange}
            />

            <TextField
              type="email"
              name="email"
              label="Email"
              required
              onChange={handleChange}
            />

            <TextField
              name="requirement"
              label="Requirement"
              multiline
              rows={4}
              required
              onChange={handleChange}
            />

            <Box sx={{ display: "flex", gap: 2 }}>
              <TextField
                label="Latitude"
                value={formData.latitude}
                InputProps={{ readOnly: true }}
              />
              <TextField
                label="Longitude"
                value={formData.longitude}
                InputProps={{ readOnly: true }}
              />
            </Box>

            <Button variant="contained" onClick={getLocation}>
              Get Location
            </Button>

            <Button type="submit" variant="contained" color="success">
              Submit
            </Button>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}

export default UserForm;