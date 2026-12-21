import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { apiClient } from '../api/axios';
import type { LoginResponse } from '../features/auth/auth.types';
import { loginSucess } from '../features/auth/authSlice';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { useAppDispatch } from '../hooks/redux';

interface LoginForm {
  email: string;
  password: string;
}

function Loign() {
  const [serverError, setServerError] = useState('');
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>();

  const onSubmit = async (data: LoginForm) => {
    console.log(data);
    try {
      setServerError('');
      //  1 Call login Api
      const response = await apiClient.post<LoginResponse>('/auth/login', data);
      const { accessToken } = response.data;

      console.log({ accessToken });

      // Store Token in LocalStorage
      localStorage.setItem('accessToken', accessToken);

      try {
        // fetch Authenticated user
        const userResponse = await apiClient.get('/auth/me');
        dispatch(
          loginSucess({
            token: accessToken,
            user: userResponse.data,
          }),
        );

        // navigate to dashboard

        navigate('/dashboard', { replace: true });
      } catch (error) {
        localStorage.removeItem('accessToken');
        throw error;
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setServerError(
          error.response?.data?.message ||
            'Logi n failed, please try again later',
        );
      } else {
        setServerError('Something went wrong');
      }
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          {...register('email', { required: 'Email is required' })}
          placeholder="Email"
        />
        {errors.email && <p>{errors.email.message}</p>}

        <input
          {...register('password', {
            required: 'Password is required',
            minLength: {
              value: 6,
              message: 'Password msust be at least 6 characters',
            },
          })}
          placeholder="password"
          type="password"
        />
        {errors.password && <p>{errors.password.message}</p>}

        {serverError && <p>{serverError}</p>}
        <button type="submit">Login</button>
      </form>

      <p>
        Don't have an account? <Link to="/register">Resgister</Link>
      </p>
    </div>
  );
}

export default Loign;
