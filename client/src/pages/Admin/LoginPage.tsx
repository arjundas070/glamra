import { Navigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Lock } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Logo from '../../components/common/Logo';
import { AdminField, AdminInput } from '../../components/admin/AdminFormField';

interface LoginForm {
  email: string;
  password: string;
}

export default function AdminLoginPage() {
  const { login, isAuthenticated, isLoading } = useAuth();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>();

  if (isLoading) return <LoadingSpinner fullScreen />;
  if (isAuthenticated) return <Navigate to="/admin" replace />;

  const onSubmit = async (data: LoginForm) => {
    try {
      await login(data.email, data.password);
    } catch {
      setError('root', { message: 'Invalid email or password. Please try again.' });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="bg-white rounded-2xl p-8 md:p-10 border border-gray-100 shadow-lg w-full max-w-md">
        <div className="text-center mb-8">
          <Logo size="md" className="mx-auto mb-5" />
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-4">
            <Lock size={22} />
          </div>
          <h1 className="font-heading text-2xl text-text">Admin Dashboard</h1>
          <p className="text-text-light text-sm mt-2">Sign in to manage your Glamra store</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <AdminField label="Email">
            <AdminInput
              {...register('email', { required: 'Email is required' })}
              type="email"
              placeholder="admin@glamra.com"
              autoComplete="email"
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
            )}
          </AdminField>

          <AdminField label="Password">
            <AdminInput
              {...register('password', { required: 'Password is required' })}
              type="password"
              autoComplete="current-password"
            />
            {errors.password && (
              <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>
            )}
          </AdminField>

          {errors.root && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm text-center">
              {errors.root.message}
            </div>
          )}

          <Button type="submit" loading={isSubmitting} className="w-full">
            Sign In
          </Button>
        </form>
      </div>
    </div>
  );
}
