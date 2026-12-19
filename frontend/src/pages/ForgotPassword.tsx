import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { AuthLayout } from '@/layouts/AuthLayout'
import { authService } from '@/services/auth.service'
import { toast } from '@/store/toastStore'

const forgotSchema = z.object({
  email: z.string().email('Please enter a valid email address.'),
})

type ForgotForm = z.infer<typeof forgotSchema>

export const ForgotPassword: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [isSent, setIsSent] = useState(false)
  const [apiError, setApiError] = useState<string | null>(null)

  const { register, handleSubmit, formState: { errors } } = useForm<ForgotForm>({
    resolver: zodResolver(forgotSchema)
  })

  const onSubmit = async (data: ForgotForm) => {
    setIsLoading(true)
    setApiError(null)
    try {
      const res = await authService.requestPasswordReset(data.email)
      if (res.success) {
        setIsSent(true)
        toast.success('Reset link dispatched!', 'Check your inbox')
      } else {
        setApiError(res.error || 'Failed to dispatch reset email.')
        toast.error('Failed to request reset.')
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
        {/* Back navigation */}
        <Link
          to="/login"
          className="inline-flex items-center text-xs font-semibold text-gray-500 hover:text-gray-900 dark:hover:text-gray-200 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5 mr-1.5" /> Back to sign in
        </Link>

        {/* Header */}
        <div className="text-left space-y-1.5">
          <h2 className="text-2xl font-bold font-display text-gray-900 dark:text-gray-50 tracking-tight">
            Forgot password?
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            No worries. Enter your email and we'll dispatch a link to reset it.
          </p>
        </div>

        {isSent ? (
          /* Success Screen */
          <div className="p-5 border border-emerald-150 dark:border-emerald-900/30 bg-emerald-500/5 rounded-xl text-left space-y-3">
            <CheckCircle className="h-6 w-6 text-emerald-500" />
            <h3 className="text-sm font-bold text-gray-900 dark:text-white">Check your email</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              We've dispatched a password reset link to your email address. It should arrive in a few minutes.
            </p>
            <Button
              onClick={() => setIsSent(false)}
              variant="outline"
              size="sm"
              className="font-bold text-xs"
            >
              Resend email
            </Button>
          </div>
        ) : (
          /* Form Screen */
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 text-left">
            {apiError && (
              <div className="p-3.5 bg-rose-50 dark:bg-rose-950/20 border border-rose-150 dark:border-rose-900/30 text-rose-600 dark:text-rose-400 text-xs font-semibold rounded-lg">
                {apiError}
              </div>
            )}

            <Input
              {...register('email')}
              type="email"
              label="Email Address"
              placeholder="name@company.com"
              error={errors.email?.message}
              icon={<Mail className="h-4.5 w-4.5" />}
              disabled={isLoading}
            />

            <Button
              type="submit"
              isLoading={isLoading}
              variant="ai"
              className="w-full font-bold pt-2.5"
            >
              Send Reset Link
            </Button>
          </form>
        )}
      </div>
    </AuthLayout>
  )
}

export default ForgotPassword;
