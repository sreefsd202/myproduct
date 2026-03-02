import { AppBar, Button, Toolbar, Typography } from '@mui/material';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import './UserNavBar.css'; // Same CSS file!

const AdminNavBar = ({ user }) => {
  const navigate = useNavigate();
  const location = useLocation(); // Add for active page tracking

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/log');
  };

  // Function to check if link is active
  const isActive = (path) => location.pathname === path;

  return (
    <AppBar 
      className="luxe-navbar admin-navbar" 
      sx={{ background: 'radial-gradient(circle, rgb(51, 33, 41) 0%, rgba(51, 33, 41) 100%)' }}
    >
      <Toolbar className="luxe-toolbar">
        <Typography 
          variant='h4' 
          component="div" 
          sx={{ flexGrow: 1 }}
          className="luxe-brand admin-brand" // Added admin-brand class
        >
          Admin Panel
        </Typography>
        
        <Link to='/' className="luxe-link">
          <Button 
            variant='contained' 
            sx={{ mr: 1 }}
            className={`luxe-button ${isActive('/') ? 'active' : ''}`}
          >
            View Products
          </Button>
        </Link>
        
        <Link to='/add' className="luxe-link">
          <Button 
            variant='contained' 
            sx={{ mr: 1 }}
            className={`luxe-button ${isActive('/add') ? 'active' : ''}`}
          >
            Add Product
          </Button>
        </Link>
        
        {/* <Link to='/adminprofile' className="luxe-link">
          <Button 
            variant='contained' 
            sx={{ mr: 1 }}
            className={`luxe-button ${isActive('/adminprofile') ? 'active' : ''}`}
          >
            Profile
          </Button>
        </Link> */}
        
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

export default AdminNavBar;