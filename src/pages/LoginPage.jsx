import { Button, Container, Typography } from '@mui/material';
import { useDispatch } from 'react-redux';
import { login } from '../features/auth/authSlice';
import { useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = () => {
    const User = { id: 'u1', name: 'Demo User' };
    dispatch(login(User));
    navigate('/projects');
  };

  return (
    <Container maxWidth="sm" sx={{ textAlign: 'center', mt: 10 }}>
      <Typography variant="h4" gutterBottom>
        Login
      </Typography>

      <Button variant="contained" onClick={handleLogin}>
        Continue as Demo User
      </Button>
    </Container>
  );
}
