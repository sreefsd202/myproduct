import { useState, useEffect } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import UserNavBar from './components/UserNavBar';
import AdminNavBar from './components/AdminNavBar';
import Add from './components/Add';
import View from './components/View';
import { Route, Routes, useLocation } from 'react-router-dom';
import Login from './components/Login';
import Signup from './components/Signup';
import User from './components/User';
import Admin from './components/Admin';
import AdminProfile from './components/AdminProfile';
import UserProfile from './components/UserProfile';
import Cart from './components/Cart';

function App() {
  const location = useLocation();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
  }, [location]);

  // Don't show navbar on login/signup pages
  const hideNavbar = location.pathname === '/log' || location.pathname === '/sign';

  return (
    <>
      {!hideNavbar && (
        user ? (
          user.userType === "admin" ? (
            <AdminNavBar user={user} />
          ) : (
            <UserNavBar user={user} />
          )
        ) : (
          <Navbar />
        )
      )}
      
      <Routes>
        <Route path='/' element={<View />} />
        <Route path='/add' element={<Add />} />
        <Route path='/log' element={<Login />} />
        <Route path='/sign' element={<Signup />} />
        <Route path='/user' element={<User />} />
        <Route path='/admin' element={<Admin />} /> 
        <Route path="/userprofile" element={<UserProfile />} />
        <Route path='/adminprofile' element={<AdminProfile />} />
        <Route path='/cart' element={<Cart />} />
      </Routes>
    </>
  );
}

export default App;