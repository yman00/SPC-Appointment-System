import { useState } from 'react';
import {Alert, Box, Button, Paper, Stack, TextField, Typography} from '@mui/material';
import logo from '../assets/seal.png';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/ui/Footer';
import ClientHeader from '../components/ui/ClientHeader';
import {users} from '../utils/constant'

const Login = () => {
    const navigate = useNavigate();
    const [isVisible, setIsVisible] = useState(false); // initially visible
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isDisabled, setIsDisabled] = useState(false);


    const handleClickOpen = () => {
        setIsVisible(prev => !prev);
        setIsDisabled(true);
    };

    const handleLogin = (e) => {
    e.preventDefault();

    if (!username || !password) {
        setError('Please fill in all fields');
        return;
    }

    // Simulate login using email
    const foundUser = users.find(user => user.username === username);

    if (!foundUser) {
        setError('User not found');
        return;
    }

    // Simulate password check (you can skip this or hardcode passwords in sample data)
    // For now, we skip password checking

    setError('');
    // Navigate based on role
    if (foundUser.role === 'admin') {
        navigate('/calendar');
    } else {
        navigate('/setAppointment');
    }
    };

  return (
    <>
        <ClientHeader
        action={
            <Button 
            disabled={isDisabled}
            variant='contained' 
            color='success' 
            onClick={handleClickOpen}
            sx={{
                height: 50
            }}> 
                Get Started
            </Button>
        }
        />

        <Box sx={{
                display: isVisible ? 'grid' : 'none',
                placeItems: 'center',
                py: 3,
                bgcolor: '#dcefdcff'
            }}>
            <Paper 
                elevation={5}
                sx={{
                    display: 'grid',
                    placeItems: 'center',
                    width: {xs: '95%', md: 500},
                    mx: {xs: 1, md: 'none'},
                    py: 5,
                    borderRadius: 5
                }}
            >
                <Box sx={{display: 'flex', justifyContent: 'center' }}>
                <img src={logo} alt="Your Company Logo" style={{ height: 90, marginBottom: 8 }} />
                </Box>
                <br />
                <Typography variant='h6'>SPC APPOINTMENT SYSTEM</Typography>
                <Typography variant='body2'>Book and manage your appointments with ease</Typography>
                <br />
                <Stack
                    component="form"
                    gap={1}
                    sx={{ width: { xs: '90%', md: '80%' } }}
                    onSubmit={handleLogin}
                    >
                        {error && <Alert severity="error">{error}</Alert>}
                        <TextField
                            fullWidth
                            autoFocus
                            id="username"
                            label="Username"
                            variant="outlined"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                        <TextField
                            fullWidth
                            id="password"
                            type="password"
                            label="Password"
                            variant="outlined"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <Button
                            fullWidth
                            variant="contained"
                            color="success"
                            type="submit" // ✅ must be "submit" when inside a form
                        >
                            Login
                        </Button>
                </Stack>
            </Paper>
        </Box>
        <Footer/>
    </>
  )
}

export default Login