import React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom'
const NavBar = () =>  {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar>
        <Toolbar>

          <Typography >
            Student_App
          </Typography>&nbsp; &nbsp;&nbsp;&nbsp;
           <Link to="/Add">
          <Button color="error">Add</Button>
          </Link>
          <Link to="/View">
          <Button color="error">View</Button>
          </Link>
        </Toolbar>
      </AppBar>
      <br /><br /><br /><br />
    </Box>
  );
}
export default NavBar