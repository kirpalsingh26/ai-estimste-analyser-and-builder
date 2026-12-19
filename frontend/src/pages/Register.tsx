import React, { useState, useEffect } from 'react'
import { useNavigate, Link, useSearchParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Mail, Lock, User, Eye, EyeOff } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { AuthLayout } from '@/layouts/AuthLayout'
import { authService } from '@/services/auth.service'
import { useAuthStore } from '@/store/authStore'
import { toast } from '@/store/toastStore'

const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Please enter a valid email address.'),
  password: z.string().min(6, 'Password must be at least 6 characters.'),
  confirmPassword: z.string().min(6, 'Password confirmation is required.')
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match.",
  path: ["confirmPassword"]
})

type RegisterForm = z.infer<typeof registerSchema>

export const Register: React.FC = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { initializeAuth } = useAuthStore()

  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [apiError, setApiError] = useState<string | null>(null)

  useEffect(() => {
    const token = searchParams.get('token')
    const err = searchParams.get('error')
    
    if (token) {
      localStorage.setItem('estimate_ai_token', token)
      initializeAuth().then(() => {
        toast.success('Signed in with OAuth successfully!', 'Welcome to EstimateAI')
        navigate('/dashboard')
      })
    } else if (err) {
      setApiError(err)
      toast.error(err)
    }
  }, [searchParams, navigate, initializeAuth])

  const { register, handleSubmit, formState: { errors } } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema)
  })

  const onSubmit = async (data: RegisterForm) => {
    setIsLoading(true)
    setApiError(null)
    try {
      const res = await authService.register(data.email, data.name, data.password)
      if (res.success) {
        toast.success('Account created successfully!', 'Welcome to EstimateAI')
        navigate('/dashboard')
      } else {
        setApiError(res.error || 'Registration failed.')
        toast.error(res.error || 'Failed to create account.')
      }
    } catch (err) {
      setApiError('An unexpected network error occurred.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AuthLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="text-left space-y-1.5">
          <h2 className="text-2xl font-bold font-display text-gray-900 dark:text-gray-50 tracking-tight">
            Create your account
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Start comparing quotations with AI estimate intelligence.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 text-left">
          {apiError && (
            <div className="p-3.5 bg-rose-50 dark:bg-rose-950/20 border border-rose-150 dark:border-rose-900/30 text-rose-600 dark:text-rose-400 text-xs font-semibold rounded-lg">
              {apiError}
            </div>
          )}

          {/* Full Name */}
          <Input
            {...register('name')}
            type="text"
            label="Full Name"
            placeholder="John Doe"
            error={errors.name?.message}
            disabled={isLoading}
          />

          {/* Email */}
          <Input
            {...register('email')}
            type="email"
            label="Email Address"
            placeholder="name@company.com"
            error={errors.email?.message}
            disabled={isLoading}
          />

          {/* Password */}
          <div className="relative">
            <Input
              {...register('password')}
              type={showPassword ? 'text' : 'password'}
              label="Password"
              placeholder="••••••••"
              error={errors.password?.message}
              disabled={isLoading}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-[37px] text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 cursor-pointer"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>

          {/* Confirm Password */}
          <Input
            {...register('confirmPassword')}
            type={showPassword ? 'text' : 'password'}
            label="Confirm Password"
            placeholder="••••••••"
            error={errors.confirmPassword?.message}
            disabled={isLoading}
          />

          {/* Accept terms */}
          <label className="flex items-start space-x-2 pt-1 cursor-pointer select-none">
            <input
              type="checkbox"
              required
              className="rounded border-gray-300 dark:border-gray-700 text-indigo-600 focus:ring-indigo-500/30 bg-gray-50 dark:bg-brand-card-dark h-4 w-4 mt-0.5"
            />
            <span className="text-xs text-gray-500 dark:text-gray-400 font-medium leading-relaxed">
              I agree to the{' '}
              <a href="#" className="text-indigo-600 dark:text-indigo-400 hover:underline">
                Terms of Service
              </a>{' '}
              and{' '}
              <a href="#" className="text-indigo-600 dark:text-indigo-400 hover:underline">
                Privacy Policy
              </a>.
            </span>
          </label>

          {/* Submit */}
          <Button
            type="submit"
            isLoading={isLoading}
            variant="ai"
            className="w-full font-bold pt-2.5"
          >
            Create Account
          </Button>

          {/* Divider */}
          <div className="relative my-4 flex py-1 items-center">
            <div className="flex-grow border-t border-gray-200 dark:border-gray-800"></div>
            <span className="flex-shrink mx-4 text-gray-400 text-[10px] font-bold tracking-wider uppercase">Or sign up with</span>
            <div className="flex-grow border-t border-gray-200 dark:border-gray-800"></div>
          </div>

          {/* Social OAuth Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <a
              href="/api/auth/google"
              className="flex items-center justify-center gap-2 py-2.5 px-3 border border-gray-200 dark:border-gray-800 hover:bg-gray-55 dark:hover:bg-brand-card-dark rounded-lg text-xs font-semibold text-gray-750 dark:text-gray-300 transition duration-150 cursor-pointer"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24">
                <path fill="#EA4335" d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.136 4.114A5.94 5.94 0 0 1 8.05 12.58a5.94 5.94 0 0 1 5.94-5.94 5.86 5.86 0 0 1 4.048 1.625l3.056-3.056A9.97 9.97 0 0 0 13.99 2.7A9.99 9.99 0 0 0 4 12.69a9.99 9.99 0 0 0 9.99 9.99 9.61 9.61 0 0 0 9.77-9.92c0-.685-.06-1.343-.17-1.975h-11.35Z"/>
              </svg>
              Google
            </a>
            <a
              href="/api/auth/apple"
              className="flex items-center justify-center gap-2 py-2.5 px-3 border border-gray-200 dark:border-gray-800 hover:bg-gray-55 dark:hover:bg-brand-card-dark rounded-lg text-xs font-semibold text-gray-750 dark:text-gray-300 transition duration-150 cursor-pointer"
            >
              <svg className="h-4 w-4 fill-current text-gray-900 dark:text-gray-100" viewBox="0 0 24 24">
                <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.05-2.033.03-3.893 1.184-4.94 3.01-2.11 3.678-.54 9.115 1.513 12.072 1.004 1.446 2.18 3.064 3.754 3.004 1.517-.06 2.09-.98 3.923-.98 1.83 0 2.353.98 3.945.95 1.62-.03 2.65-1.464 3.648-2.91 1.15-1.68 1.623-3.308 1.652-3.393-.036-.015-3.178-1.22-3.21-4.803-.027-2.997 2.447-4.436 2.56-4.502-1.4-2.05-3.553-2.285-4.316-2.338-2.007-.16-3.83 1.05-4.808 1.05zM15.932 3.68c.84-.962 1.4-2.3 1.246-3.64-1.15.047-2.54.767-3.366 1.73-.715.827-1.34 2.183-1.173 3.504 1.278.1 2.593-.687 3.293-1.594z"/>
              </svg>
              Apple
            </a>
          </div>
        </form>

        {/* Footer */}
        <p className="text-xs text-center text-gray-500 dark:text-gray-400">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            Sign in instead
          </Link>
        </p>
      </div>
    </AuthLayout>
  )
}

export default Register;
