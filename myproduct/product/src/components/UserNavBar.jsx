import { AppBar, Button, Toolbar, Typography } from '@mui/material';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import './UserNavBar.css';

const UserNavBar = ({ user }) => {
  const navigate = useNavigate();
  const location = useLocation(); // Add this to track current page

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/log');
  };

  // Function to check if link is active
  const isActive = (path) => location.pathname === path;

  return (
    <AppBar className="luxe-navbar" sx={{ background: 'radial-gradient(circle, rgba(51, 33, 41) 0%, rgba(51, 33, 41) 100%)' }}>
      <Toolbar className="luxe-toolbar">
        <Typography 
          variant='h4' 
          component="div" 
          sx={{ flexGrow: 1 }}
          className="luxe-brand"
        >
          Luxe Loom
        </Typography>
        
        <Link to='/' className="luxe-link">
          <Button 
            variant='contained' 
            sx={{ mr: 1 }}
            className={`luxe-button ${isActive('/') ? 'active' : ''}`}
          >
            Home
          </Button>
        </Link>
        
        <Link to='/cart' className="luxe-link">
          <Button 
            variant='contained' 
            sx={{ mr: 1 }}
            className={`luxe-button ${isActive('/cart') ? 'active' : ''}`}
          >
            Cart
          </Button>
        </Link>
        
        <Link to='/userprofile' className="luxe-link">
          <Button 
            variant='contained' 
            sx={{ mr: 1 }}
            className={`luxe-button ${isActive('/userprofile') ? 'active' : ''}`}
          >
            Profile
          </Button>
        </Link>
        
        <Button 
          variant='contained' 
          onClick={handleLogout}
          className="luxe-button logout"
        >
          Logout
        </Button>
      </Toolbar>
    </AppBar>
  );
};

export default UserNavBar;