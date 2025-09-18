import * as React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import Button from "@mui/material/Button";
import List from "@mui/material/List";
import Divider from "@mui/material/Divider";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";

import HomePage from "../HomePage/HomePage";
import Tournaments from "../Tournaments/Tournaments";
import LearningResources from "../LearningResources/LearningResources";

import Header from "../Header/Header"

export default function App() {
  const [open, setOpen] = React.useState(false);

  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };

  // Your nav items
  const navItems = [
    { text: "Home", path: "/" },
    { text: "Tournaments", path: "/tournaments" },
    { text: "Learning Resources", path: "/learningResources" },
    { text: "About", path: "/about" },
  ];

  const drawerList = (
    <Box
      sx={{ width: 250 }}
      role="presentation"
      onClick={toggleDrawer(false)}
      onKeyDown={toggleDrawer(false)}
    >
      <List>
        {navItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton component={Link} to={item.path}>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider />
      <List>
        <ListItem disablePadding>
          <ListItemButton component={Link} to="/about">
            <ListItemText primary="About" />
          </ListItemButton>
        </ListItem>
      </List>
    </Box>
  );

  return (
    <>
    <Header />
      {/* Drawer toggle button */}
      <Button onClick={toggleDrawer(true)}>Menu</Button>

      {/* Drawer itself */}
      <Drawer anchor="left" open={open} onClose={toggleDrawer(false)}>
        {drawerList}
      </Drawer>

      {/* Main content */}
      <main style={{ padding: "16px" }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tournaments" element={<Tournaments />} />
          <Route path="/learningResources" element={<LearningResources />} />
          <Route
            path="/about"
            element={
              <>
                <h2>About Page</h2>
                <p>Come play some chess y'all!</p>
              </>
            }
          />
          <Route path="*" element={<h2>404 Page</h2>} />
        </Routes>

      </main>
        <footer style={{ marginTop: "2rem" }}>
          <p>Copyright © {new Date().getFullYear()}</p>
        </footer>
    </>
  );
}
