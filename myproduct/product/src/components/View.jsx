import React, { useState, useEffect } from 'react';
import { Card, CardActions, CardContent, CardMedia, Button, Typography, Grid, Paper, Box } from '@mui/material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const View = () => {
  const [product, setProduct] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:3000/view")
      .then((res) => {
        setProduct(res.data);
      })
      .catch((err) => {
        console.error("View fetch error:", err.message);
      });
  }, []);

  const deleteProduct = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      axios.delete(`http://localhost:3000/del/${id}`)
        .then((res) => {
          alert(res.data.message);
          window.location.reload();
        })
        .catch((err) => {
          console.error("Delete error:", err.message);
        });
    }
  };

  const updateProduct = (val) => {
  navigate("/add", { state: { val } });
}

  return (
    <div align='center' style={{ padding: '65px' }}>
      <br></br><br></br>
      
      {/*  Welcome Message */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" color="primary" gutterBottom>
          🛍️ Welcome Guys...
        </Typography>
        <Typography variant="h6" color="textSecondary" paragraph>
          Elegance in every weave!
        </Typography>
      </Box>

      <Grid container spacing={3} justifyContent="center">
        {product.map((val) => (
          <Grid key={val._id} item xs={12} sm={6} md={4}>
            <Card sx={{ maxWidth: 345, height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardMedia
                component="img"
                alt={val.Pname}
                height="140"
                image={val.Image || "https://via.placeholder.com/150"}
              />
              <CardContent>
                <Typography gutterBottom variant="h5">
                  <b>{val.Pname}</b>
                </Typography>
                <Typography variant="body2" color="text.secondary">{val.Desc}</Typography>
                <Typography variant="body2" color="text.secondary"><b>₹{val.Price}</b></Typography>
              </CardContent>
              <CardActions>
                <Button size="small" variant="contained" color="success" onClick={() => updateProduct(val)}>
                  Update
                </Button>
                <Button size="small" variant="contained" color="error" onClick={() => deleteProduct(val._id)}>
                  Delete
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
};

export default View;