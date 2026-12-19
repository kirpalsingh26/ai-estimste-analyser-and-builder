import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import {
  User,
  Lock,
  Building,
  Bell,
  Sun,
  Shield,
  CheckCircle,
  Eye,
  Menu,
  Moon
} from 'lucide-react'
import { AppLayout } from '@/layouts/AppLayout'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { UserAvatar } from '@/components/ui/UserAvatar'
import { useAuthStore } from '@/store/authStore'
import { useThemeStore } from '@/store/themeStore'
import { userService } from '@/services/user.service'
import { toast } from '@/store/toastStore'
import { cn } from '@/utils/cn'

// Zod schemas for forms
const profileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  company: z.string().min(2, 'Company name must be at least 2 characters.'),
  email: z.string().email('Please enter a valid email address.')
})

const securitySchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required.'),
  newPassword: z.string().min(6, 'New password must be at least 6 characters.'),
  confirmNewPassword: z.string().min(6, 'Please confirm your new password.')
}).refine((data) => data.newPassword === data.confirmNewPassword, {
  message: "Passwords do not match.",
  path: ["confirmNewPassword"]
})

type ProfileForm = z.infer<typeof profileSchema>
type SecurityForm = z.infer<typeof securitySchema>

export const Settings: React.FC = () => {
  const navigate = useNavigate()
  const { tab = 'profile' } = useParams()
  const { user } = useAuthStore()
  const { theme, setTheme } = useThemeStore()

  const [isSavingProfile, setIsSavingProfile] = useState(false)
  const [isSavingSecurity, setIsSavingSecurity] = useState(false)

  // React hook forms
  const { register: registerProfile, handleSubmit: handleProfileSubmit, formState: { errors: profileErrors } } = useForm<ProfileForm>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name || '',
      company: user?.company || '',
      email: user?.email || ''
    }
  })

  const { register: registerSecurity, handleSubmit: handleSecuritySubmit, reset: resetSecurity, formState: { errors: securityErrors } } = useForm<SecurityForm>({
    resolver: zodResolver(securitySchema)
  })

  const onProfileSubmit = async (data: ProfileForm) => {
    setIsSavingProfile(true)
    try {
      const res = await userService.updateProfile(data)
      if (res.success) {
        toast.success('Profile details updated successfully.', 'Profile Saved')
      }
    } catch {
      toast.error('Failed to update profile.')
    } finally {
      setIsSavingProfile(false)
    }
  }

  const onSecuritySubmit = async (data: SecurityForm) => {
    setIsSavingSecurity(true)
    try {
      const res = await userService.changePassword(data.currentPassword, data.newPassword)
      if (res.success) {
        toast.success('Your security password has been changed.', 'Password Saved')
        resetSecurity()
      } else {
        toast.error(res.error || 'Password update failed.')
      }
    } catch {
      toast.error('Failed to change password.')
    } finally {
      setIsSavingSecurity(false)
    }
  }

  const settingsTabs = [
    { id: 'profile', label: 'User Profile', icon: <User className="h-4 w-4" /> },
    { id: 'security', label: 'Security', icon: <Lock className="h-4 w-4" /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell className="h-4 w-4" /> },
    { id: 'appearance', label: 'Appearance', icon: <Sun className="h-4 w-4" /> },
  ]

  return (
    <AppLayout>
      <div className="space-y-8 text-left">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-display font-extrabold text-gray-900 dark:text-white tracking-tight">
            Settings
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Configure your personal configurations and visual preferences.
          </p>
        </div>

        {/* Sidebar settings layout grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Vertical Menu Tabs (Left Pane) */}
          <div className="md:col-span-3 flex flex-col space-y-1">
            {settingsTabs.map((t) => {
              const isActive = tab === t.id
              return (
                <button
                  key={t.id}
                  onClick={() => navigate(`/settings/${t.id}`)}
                  className={cn(
                    "flex items-center space-x-3 px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-all text-left cursor-pointer",
                    isActive
                      ? "bg-indigo-50/50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 border-l-2 border-indigo-600 dark:border-indigo-400 rounded-l-none"
                      : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-250 hover:bg-gray-50 dark:hover:bg-gray-800/30"
                  )}
                >
                  <span className={cn(isActive ? "text-indigo-600 dark:text-indigo-400" : "text-gray-400")}>
                    {t.icon}
                  </span>
                  <span>{t.label}</span>
                </button>
              )
            })}
          </div>

          {/* Active Card Pane (Right Pane) */}
          <div className="md:col-span-9">
            {tab === 'profile' && (
              /* PROFILE SUBPAGE */
              <Card className="p-5 border-gray-150 dark:border-brand-border-dark space-y-6">
                <CardHeader className="p-0">
                  <CardTitle>User Profile</CardTitle>
                  <CardDescription>Manage your primary workspace name and email parameters.</CardDescription>
                </CardHeader>
                
                <div className="flex items-center space-x-4 p-4 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/30">
                  <UserAvatar name={user?.name || 'User'} avatar={user?.avatar} size="xl" showStatus={true} />
                  <div className="space-y-1 text-left">
                    <h4 className="text-base font-extrabold text-gray-900 dark:text-white">
                      {user?.name || 'Kirpal Singh'}
                    </h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                      {user?.company || 'EstimateAI Workspace'} &bull; <span className="font-bold text-indigo-600 dark:text-indigo-400 uppercase">{user?.plan || 'PRO'} Plan</span>
                    </p>
                    <span className="text-[10px] text-gray-400 block pt-0.5">
                      {user?.credits || 50} Credits Remaining
                    </span>
                  </div>
                </div>

                <form onSubmit={handleProfileSubmit(onProfileSubmit)} className="space-y-4 max-w-lg">
                  <Input
                    {...registerProfile('name')}
                    label="Full Name"
                    placeholder="Kirpal Singh"
                    error={profileErrors.name?.message}
                    icon={<User className="h-4 w-4" />}
                    disabled={isSavingProfile}
                  />
                  <Input
                    {...registerProfile('company')}
                    label="Company Workspace"
                    placeholder="Acme Developments"
                    error={profileErrors.company?.message}
                    icon={<Building className="h-4 w-4" />}
                    disabled={isSavingProfile}
                  />
                  <Input
                    {...registerProfile('email')}
                    label="Email Address"
                    type="email"
                    placeholder="kirpal@company.com"
                    error={profileErrors.email?.message}
                    icon={<User className="h-4 w-4" />}
                    disabled={isSavingProfile}
                  />
                  <Button
                    type="submit"
                    isLoading={isSavingProfile}
                    variant="ai"
                    className="font-bold text-xs pt-2 shadow-md rounded-xl"
                  >
                    Save Profile Changes
                  </Button>
                </form>
              </Card>
            )}

            {tab === 'security' && (
              /* SECURITY SUBPAGE */
              <Card className="p-5 border-gray-150 dark:border-brand-border-dark space-y-6">
                <CardHeader className="p-0">
                  <CardTitle>Change Password</CardTitle>
                  <CardDescription>Protect your dashboard sessions with high complexity passwords.</CardDescription>
                </CardHeader>

                <form onSubmit={handleSecuritySubmit(onSecuritySubmit)} className="space-y-4 max-w-lg">
                  <Input
                    {...registerSecurity('currentPassword')}
                    label="Current Password"
                    type="password"
                    placeholder="••••••••"
                    error={securityErrors.currentPassword?.message}
                    icon={<Lock className="h-4 w-4" />}
                    disabled={isSavingSecurity}
                  />
                  <Input
                    {...registerSecurity('newPassword')}
                    label="New Password"
                    type="password"
                    placeholder="••••••••"
                    error={securityErrors.newPassword?.message}
                    icon={<Lock className="h-4 w-4" />}
                    disabled={isSavingSecurity}
                  />
                  <Input
                    {...registerSecurity('confirmNewPassword')}
                    label="Confirm New Password"
                    type="password"
                    placeholder="••••••••"
                    error={securityErrors.confirmNewPassword?.message}
                    icon={<Lock className="h-4 w-4" />}
                    disabled={isSavingSecurity}
                  />
                  <Button
                    type="submit"
                    isLoading={isSavingSecurity}
                    variant="ai"
                    className="font-bold text-xs pt-2"
                  >
                    Change Password
                  </Button>
                </form>
              </Card>
            )}

            {tab === 'notifications' && (
              /* NOTIFICATIONS SUBPAGE */
              <Card className="p-5 border-gray-150 dark:border-brand-border-dark space-y-6">
                <CardHeader className="p-0">
                  <CardTitle>Email Notifications</CardTitle>
                  <CardDescription>Toggle which automated scans updates get sent to your mailbox.</CardDescription>
                </CardHeader>

                <div className="space-y-4 text-xs font-semibold text-gray-700 dark:text-gray-300">
                  <label className="flex items-start space-x-3 p-3 rounded-lg border border-gray-100 dark:border-brand-border-dark hover:bg-gray-50/30 cursor-pointer">
                    <input type="checkbox" defaultChecked className="rounded border-gray-350 text-indigo-600 h-4.5 w-4.5 mt-0.5" />
                    <div className="text-left">
                      <span className="text-xs font-bold text-gray-900 dark:text-white block">AI Extraction Complete alerts</span>
                      <span className="text-[10px] text-gray-400 font-medium">Get mailed immediately when a document levels up.</span>
                    </div>
                  </label>
                  <label className="flex items-start space-x-3 p-3 rounded-lg border border-gray-100 dark:border-brand-border-dark hover:bg-gray-50/30 cursor-pointer">
                    <input type="checkbox" defaultChecked className="rounded border-gray-350 text-indigo-600 h-4.5 w-4.5 mt-0.5" />
                    <div className="text-left">
                      <span className="text-xs font-bold text-gray-900 dark:text-white block">Credits Exhaustion Alerts</span>
                      <span className="text-[10px] text-gray-400 font-medium">Get notified when credit counts drop below 5 balance.</span>
                    </div>
                  </label>
                </div>
              </Card>
            )}

            {tab === 'appearance' && (
              /* APPEARANCE SUBPAGE */
              <Card className="p-5 border-gray-150 dark:border-brand-border-dark space-y-6">
                <CardHeader className="p-0">
                  <CardTitle>Theme Selector</CardTitle>
                  <CardDescription>Adjust your dashboard styling parameters for better readability.</CardDescription>
                </CardHeader>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Light Theme Option */}
                  <Card
                    onClick={() => setTheme('light')}
                    className={cn(
                      "p-4 flex flex-col items-center justify-center cursor-pointer border hover:border-indigo-500/50 transition-all",
                      theme === 'light' ? "border-indigo-600 bg-indigo-500/2 shadow-xs" : "border-gray-200 dark:border-brand-border-dark"
                    )}
                  >
                    <Sun className="h-6 w-6 text-gray-400 mb-2" />
                    <span className="text-xs font-bold text-gray-900 dark:text-white">Light Mode</span>
                  </Card>

                  {/* Dark Theme Option */}
                  <Card
                    onClick={() => setTheme('dark')}
                    className={cn(
                      "p-4 flex flex-col items-center justify-center cursor-pointer border hover:border-indigo-500/50 transition-all",
                      theme === 'dark' ? "border-indigo-600 bg-indigo-500/2 shadow-xs" : "border-gray-200 dark:border-brand-border-dark"
                    )}
                  >
                    <Moon className="h-6 w-6 text-indigo-500 mb-2" />
                    <span className="text-xs font-bold text-gray-900 dark:text-white">Dark Mode</span>
                  </Card>
                </div>
              </Card>
            )}
          </div>

        </div>
      </div>
    </AppLayout>
  )
}

export default Settings;
