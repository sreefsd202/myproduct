import { AppBar, Button, Toolbar, Typography } from '@mui/material';
import { Link, useLocation } from 'react-router-dom';
import './UserNavBar.css'; // Same CSS file!

const Navbar = () => {
  const location = useLocation(); // Add for active page tracking

  // Function to check if link is active
  const isActive = (path) => location.pathname === path;

  return (
    <div>
      <AppBar 
        className="luxe-navbar" 
        sx={{ background: 'radial-gradient(circle, rgb(51, 33, 41) 0%, rgb(51, 33, 41) 100%)' }}
      >
        <Toolbar className="luxe-toolbar">
          <Typography 
            variant='h4' 
            component="div" 
            sx={{ flexGrow: 1 }}
            className="luxe-brand" // Using the same brand styling
          >
            Luxe Loom
          </Typography>
          
          <Link to='/log' className="luxe-link">
            <Button 
              variant='contained' 
              sx={{ mr: 1 }}
              className={`luxe-button ${isActive('/log') ? 'active' : ''}`}
            >
              Login
            </Button>
          </Link>
          
          <Link to='/sign' className="luxe-link">
            <Button 
              variant='contained' 
              className={`luxe-button ${isActive('/sign') ? 'active' : ''}`}
            >
              SignUp
            </Button>
          </Link>
        </Toolbar>
      </AppBar>
    </div>
  );
};

export default Navbar;