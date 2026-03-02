import { Button, TextField, Typography, Alert, CircularProgress } from '@mui/material'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

const Add = () => {
  const [input, setInput] = useState({
    Pname: "",
    Price: "",
    Desc: "",
    Image: ""
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    if (location.state?.val) {
      setInput({
        Pname: location.state.val.Pname || "",
        Price: location.state.val.Price || "",
        Desc: location.state.val.Desc || "",
        Image: location.state.val.Image || "",
      })
    }
  }, [location])

  const inputHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value })
    setError("")
  }

  const validateForm = () => {
    if (!input.Pname.trim()) {
      setError("Product name is required")
      return false
    }
    if (!input.Price) {
      setError("Price is required")
      return false
    }
    if (isNaN(input.Price) || parseFloat(input.Price) <= 0) {
      setError("Please enter a valid price")
      return false
    }
    if (!input.Desc.trim()) {
      setError("Description is required")
      return false
    }
    return true
  }

  const addproduct = async () => {
    if (!validateForm()) return

    setLoading(true)
    setError("")

    try {
      if (location.state?.val) {
        // Update existing product - REMOVED trailing slash
        const res = await axios.put(
          `http://localhost:3000/up/${location.state.val._id}`, 
          input,
          {
            headers: {
              'Content-Type': 'application/json'
            }
          }
        )
        alert(res.data.message)
        navigate("/view") // Navigate to view page after update
      } else {
        // Add new product - REMOVED trailing slash
        const res = await axios.post(
          "http://localhost:3000/add", 
          input,
          {
            headers: {
              'Content-Type': 'application/json'
            }
          }
        )
        alert(res.data.message)
        navigate("/view") // Navigate to view page after adding
      }
    } catch (err) {
      console.error("Operation error:", err)
      
      // More detailed error message
      if (err.code === 'ERR_NETWORK') {
        setError("Cannot connect to server. Please check if backend is running on port 3000")
      } else if (err.response) {
        setError(err.response.data.message || "Server error occurred")
      } else if (err.request) {
        setError("No response from server. Please try again")
      } else {
        setError("Failed to process request. Please try again")
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div align='center'>
      <br /><br /><br /><br /><br />
      <Typography variant='h4' color='primary'>
        {location.state?.val ? "Update Product" : "Add Product"}
      </Typography>
      <br /><br />
      
      {error && (
        <Alert severity="error" sx={{ width: '400px', mb: 2 }}>
          {error}
        </Alert>
      )}
      
      <TextField 
        variant='outlined' 
        label='Product Name' 
        name='Pname' 
        value={input.Pname} 
        onChange={inputHandler}
        sx={{ width: '400px' }}
        disabled={loading}
      /><br /><br />
      
      <TextField 
        variant='outlined' 
        label='Price (₹)' 
        name='Price' 
        type='number'
        value={input.Price} 
        onChange={inputHandler}
        sx={{ width: '400px' }}
        disabled={loading}
      /><br /><br />
      
      <TextField 
        variant='outlined' 
        label='Description' 
        name='Desc' 
        value={input.Desc} 
        onChange={inputHandler}
        sx={{ width: '400px' }}
        multiline
        rows={3}
        disabled={loading}
      /><br /><br />
      
      <TextField 
        variant='outlined' 
        label='Image URL' 
        name='Image' 
        value={input.Image} 
        onChange={inputHandler}
        sx={{ width: '400px' }}
        disabled={loading}
      /><br /><br />
      
      <Button 
        variant='contained' 
        onClick={addproduct}
        disabled={loading}
        sx={{ width: '400px', height: '50px' }}
      >
        {loading ? <CircularProgress size={24} /> : (location.state?.val ? "Update Product" : "Add Product")}
      </Button>
    </div>
  )
}

export default Add;