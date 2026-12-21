import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';

interface RegisterForm {
  name: string;
  email: string;
  password: string;
}

function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterForm>();

  const onSubmit = async (data: RegisterForm) => {
    console.log(data);
  };

  return (
    <div>
      <h1>Register Form</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          type="text"
          placeholder="Name"
          {...register('name', {
            required: 'Name is required',
          })}
        />
        {errors.name && <p>{errors.name.message}</p>}

        <input
          type="text"
          placeholder="Email"
          {...register('email', {
            required: 'Email is required',
          })}
        />
        {errors.email && <p>{errors.email.message}</p>}

        <input
          type="password"
          placeholder="Password"
          {...register('password', {
            required: 'password is required',
          })}
        />
        {errors.password && <p>{errors.password.message}</p>}

        <button type="submit" disabled={isSubmitting}>
          Register
        </button>
      </form>
      <p>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}

export default Register;
