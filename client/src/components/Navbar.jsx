import {
  AppBar,
  Toolbar,
  Typography,
  InputBase,
  Box,
  IconButton,
  Avatar,
  Tooltip,
  Modal,
  TextField,
  Button,
  Menu,
  MenuItem,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import PersonIcon from '@mui/icons-material/Person';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Navbar = ({
  setSearchItem,
  isLoggedIn,
  setIsLoggedIn,
  modalOpen,
  setModalOpen,
  redirectToProduct,
  setRedirectToProduct
}) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [initials, setInitials] = useState('');
  const navigate = useNavigate();

  // Form state
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [nameInput, setNameInput] = useState('');
  const [isRegister, setIsRegister] = useState(false);

  // OTP state
  const [step, setStep] = useState('form'); // 'form' or 'otp'
  const [userOtp, setUserOtp] = useState('');
  const [isResendEnabled, setIsResendEnabled] = useState(false);
  const [resendTimer, setResendTimer] = useState(180);

  useEffect(() => {
    let timer;
    if (!isResendEnabled && step === 'otp') {
      timer = setInterval(() => {
        setResendTimer((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            setIsResendEnabled(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isResendEnabled, step]);

  const handleLogin = async () => {
    if (!emailInput.trim() || !passwordInput.trim()) return;

    try {
      const res = await axios.post('http://localhost:3005/api/login', {
        email: emailInput,
        password: passwordInput,
      });

      if (res.data) {
        const userInitial = emailInput[0].toUpperCase();
        setInitials(userInitial);
        setIsLoggedIn(true);
        setModalOpen(false);
        setEmailInput('');
        setPasswordInput('');

        if (redirectToProduct) {
          navigate(`/product/${redirectToProduct}`);
          setRedirectToProduct(null);
        }
      }
    } catch (err) {
      alert('Login failed. Please check your credentials.');
    }
  };

  const handleRegister = async () => {
    if (!nameInput.trim() || !emailInput.trim() || !passwordInput.trim()) return;

    try {
      const res = await axios.post('http://localhost:3005/api/register', {
        name: nameInput,
        email: emailInput,
        password: passwordInput,
      });

      if (res.data) {
        alert("Registration successful! Please verify your email using the OTP.");
        setStep('otp');
        setResendTimer(60);
        setIsResendEnabled(false);
      }
    } catch (err) {
      alert('Registration failed. Try a different email.');
    }
  };

  const handleVerifyOtp = async () => {
    if (!userOtp.trim()) return;

    try {
      const res = await axios.post('http://localhost:3005/api/verify/email', {
        email: emailInput,
        otp: userOtp,
      });

      if (res.data.status === true) {
        alert('OTP verified successfully!');
        setInitials(emailInput[0].toUpperCase());
        setIsLoggedIn(true);
        setModalOpen(false);
        setStep('form');
        setIsRegister(false);

        setNameInput('');
        setEmailInput('');
        setPasswordInput('');
        setUserOtp('');
      } else {
        alert(res.data.message || 'Invalid OTP. Try again.');
      }
    } catch (err) {
      alert('Verification failed. Please try again.');
    }
  };

  const handleResendOtp = async () => {
    try {
      await axios.post('http://localhost:3005/api/resend-otp', {
        email: emailInput,
        otp: 'invalid',
      });

      alert('New OTP sent to your email.');
      setResendTimer(180);
      setIsResendEnabled(false);
    } catch (err) {
      alert('Failed to resend OTP.');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setInitials('');
    setAnchorEl(null);
    alert("logout successfull");
    navigate('/');
  };

  return (
    <>
      <AppBar position="static" sx={{ backgroundColor: '#36454F', color: 'white' }}>
        <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography
            variant="h6"
            sx={{ cursor: 'pointer' }}
            onClick={() => navigate('/')}
          >
            Product Store
          </Typography>


          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: 'white',
              borderRadius: 2,
              paddingX: 1,
              width: '300px',
            }}
          >
            <SearchIcon sx={{ color: '#36454F', marginRight: 1 }} />
            <InputBase
              placeholder="Search…"
              onChange={(e) => setSearchItem(e.target.value)}
              sx={{ width: '100%', color: 'black' }}
            />
          </Box>

          {isLoggedIn ? (
            <>
              <Button
                variant="contained"
                sx={{ backgroundColor: 'white', color: '#36454F', marginRight: 2 }}
                onClick={() => navigate('/add-product')}
              >
                Add Product
              </Button>
              <Tooltip title="Account">
                <IconButton onClick={(e) => setAnchorEl(e.currentTarget)}>
                  <Avatar sx={{ bgcolor: '#fff', color: '#36454F' }}>{initials}</Avatar>
                </IconButton>
              </Tooltip>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={() => setAnchorEl(null)}
              >
                <MenuItem onClick={handleLogout}>Logout</MenuItem>
              </Menu>
            </>
          ) : (
            <Tooltip title="Login">
              <IconButton onClick={() => setModalOpen(true)}>
                <Avatar sx={{ bgcolor: '#fff', color: '#36454F' }}>
                  <PersonIcon />
                </Avatar>
              </IconButton>
            </Tooltip>
          )}
        </Toolbar>
      </AppBar>

      {/* Modal */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)}>
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            bgcolor: 'white',
            p: 4,
            borderRadius: 2,
            boxShadow: 24,
            width: 300,
          }}
        >
          {step === 'form' ? (
            <>
              <Typography variant="h6" gutterBottom>
                {isRegister ? 'Register' : 'Login'}
              </Typography>

              {isRegister && (
                <TextField
                  fullWidth
                  label="Enter your name"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  sx={{ marginBottom: 2 }}
                />
              )}

              <TextField
                fullWidth
                type="email"
                label="Enter your email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                sx={{ marginBottom: 2 }}
              />

              <TextField
                fullWidth
                type="password"
                label="Enter your password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                sx={{ marginBottom: 2 }}
              />

              <Button
                variant="contained"
                fullWidth
                onClick={isRegister ? handleRegister : handleLogin}
                sx={{ backgroundColor: '#36454F' }}
              >
                {isRegister ? 'Register' : 'Login'}
              </Button>

              <Typography variant="body2" sx={{ mt: 2, textAlign: 'center' }}>
                {isRegister ? 'Already have an account?' : 'New User?'}{' '}
                <span
                  style={{ color: '#36454F', fontWeight: 'bold', cursor: 'pointer' }}
                  onClick={() => setIsRegister(!isRegister)}
                >
                  {isRegister ? 'Login here' : 'Register here'}
                </span>
              </Typography>
            </>
          ) : (
            <>
              <Typography variant="h6" gutterBottom>Verify OTP</Typography>

              <TextField
                fullWidth
                label="Email"
                value={emailInput}
                disabled
                sx={{ marginBottom: 2 }}
              />

              <TextField
                fullWidth
                label="Enter OTP"
                value={userOtp}
                onChange={(e) => setUserOtp(e.target.value)}
                sx={{ marginBottom: 2 }}
              />

              <Button
                variant="contained"
                fullWidth
                onClick={handleVerifyOtp}
                sx={{ backgroundColor: '#36454F' }}
              >
                Submit OTP
              </Button>

              <Box sx={{ textAlign: 'center', mt: 2 }}>
                <Button
                  disabled={!isResendEnabled}
                  onClick={handleResendOtp}
                  variant="text"
                  sx={{ color: '#36454F' }}
                >
                  Resend OTP {isResendEnabled ? '' : `in ${resendTimer}s`}
                </Button>
              </Box>
            </>
          )}
        </Box>
      </Modal>
    </>
  );
};

export default Navbar;
