import React from 'react';
import { Typography, Paper, Box, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const Admin = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate("/log");
  };

  return (
    <Box sx={{ padding: 3, marginTop: '80px' }}>
      <Paper elevation={3} sx={{ padding: 4, maxWidth: 600, margin: 'auto' }}>
        <Typography variant="h4" gutterBottom align="center">
          Admin Dashboard
        </Typography>

        {user ? (
          <>
            <Typography variant="h6" gutterBottom>
              <strong>Name:</strong> {user.name || 'Not available'}
            </Typography>
            <Typography variant="h6" gutterBottom>
              <strong>Email:</strong> {user.email || 'Not available'}
            </Typography>
            <Typography variant="h6" gutterBottom>
              <strong>Account Type:</strong> Administrator
            </Typography>
            
            <Box sx={{ mt: 4, display: 'flex', gap: 2, justifyContent: 'center' }}>
              <Button variant="contained" color="secondary" onClick={() => navigate('/add')}>
                Add Product
              </Button>
              <Button variant="contained" color="primary" onClick={() => navigate('/')}>
                View Products
              </Button>
              <Button variant="contained" color="error" onClick={handleLogout}>
                Logout
              </Button>
            </Box>
          </>
        ) : (
          <Typography variant="h6" align="center">
            No user data found. Please login again.
          </Typography>
        )}
      </Paper>
    </Box>
  );
};

export default Admin;