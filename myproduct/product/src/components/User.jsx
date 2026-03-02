import {
  Box,
  Button,
  Paper,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const User = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3000/view")
      .then(res => setProducts(res.data))
      .catch(err => console.log("Product fetch error:", err));
  }, []);

  const handleAddToCart = (productId) => {
    axios.post("http://localhost:3000/add-to-cart", {
      userId: user.userId,
      productId: productId,
      quantity: 1
    })
      .then(res => {
        alert(res.data.message);
        navigate("/cart");
      })
      .catch(err => {
        console.error("Add to cart error:", err);
        alert("Failed to add to cart");
      });
  };

  return (
    <div>
      <Box sx={{ padding: 4, marginTop: '80px' }}>
        <Typography variant='h4' gutterBottom align="center">
          Available Products
        </Typography>
        
        <Grid container spacing={3}>
          {products.map(product => (
            <Grid key={product._id} item xs={12} sm={6} md={4}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardMedia
                  component="img"
                  alt={product.Pname}
                  height="140"
                  image={product.Image || "https://via.placeholder.com/150"}
                />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography gutterBottom variant="h5">
                    <b>{product.Pname}</b>
                  </Typography>
                  <Typography variant="body2" color="text.secondary">{product.Desc}</Typography>
                  <Typography variant="body2" color="text.primary" sx={{ mt: 1 }}>
                    <b>₹{product.Price}</b>
                  </Typography>
                  <Button
                    variant="contained"
                    color="secondary"
                    onClick={() => handleAddToCart(product._id)}
                    sx={{ mt: 2 }}
                    fullWidth
                  >
                    Add to Cart
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </div>
  );
};

export default User;