import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
} from "react-router-dom";
import { Container, Button, Typography, Box, Stack } from "@mui/material";
import UserForm from "./collections/UserForm";

function Home() {
  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
      textAlign="center"
    >
      <Box>
        <Typography variant="h4" gutterBottom>
          Welcome to HyperLink
        </Typography>

        <Button
          variant="contained"
          component={Link}
          to="/contact"
        >
          New Registration
        </Button>
      </Box>
    </Box>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<UserForm />} />
      </Routes>
    </Router>
  );
}

export default App;