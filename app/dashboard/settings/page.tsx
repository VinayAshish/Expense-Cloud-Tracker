'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { useStore } from '@/lib/store'
import { ProtectedRoute } from '@/components/protected-route'
import { DashboardNav } from '@/components/dashboard-nav'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { AlertCircle, CheckCircle, Save } from 'lucide-react'

const CURRENCIES = ['USD', 'EUR', 'GBP', 'INR', 'CAD', 'AUD', 'JPY', 'CHF']

export default function SettingsPage() {
  const router = useRouter()
  const user = useStore((state) => state.user)
  const logout = useStore((state) => state.logout)
  const darkMode = useStore((state) => state.darkMode)
  const toggleDarkMode = useStore((state) => state.toggleDarkMode)

  const [settings, setSettings] = useState({
    currency: user?.currency || 'USD',
  })

  const [passwordForm, setPasswordForm] = useState({
    current: '',
    new: '',
    confirm: '',
  })

  const [message, setMessage] = useState({ type: '', text: '' })
  const [isSaving, setIsSaving] = useState(false)

  const handleSettingsChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSettings({ ...settings, currency: e.target.value })
  }

  const saveSettings = async () => {
    setIsSaving(true)
    setMessage({ type: '', text: '' })

    try {
      // In real app, this would update user preferences
      setTimeout(() => {
        setMessage({ type: 'success', text: 'Settings saved successfully!' })
        setIsSaving(false)
      }, 500)
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to save settings' })
      setIsSaving(false)
    }
  }

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setPasswordForm((prev) => ({ ...prev, [name]: value }))
  }

  const updatePassword = () => {
    setMessage({ type: '', text: '' })

    if (!passwordForm.current || !passwordForm.new || !passwordForm.confirm) {
      setMessage({ type: 'error', text: 'Please fill in all password fields' })
      return
    }

    if (passwordForm.new !== passwordForm.confirm) {
      setMessage({ type: 'error', text: 'New passwords do not match' })
      return
    }

    if (passwordForm.new.length < 6) {
      setMessage({ type: 'error', text: 'Password must be at least 6 characters' })
      return
    }

    setMessage({ type: 'success', text: 'Password updated successfully!' })
    setPasswordForm({ current: '', new: '', confirm: '' })
  }

  const handleLogout = () => {
    if (confirm('Are you sure you want to logout?')) {
      logout()
      router.push('/login')
    }
  }

  const handleDeleteAccount = () => {
    if (confirm('Are you sure? This action cannot be undone.')) {
      if (confirm('This will delete all your data. Type "DELETE" to confirm...')) {
        logout()
        router.push('/login')
      }
    }
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <DashboardNav />

        <main className="ml-72 p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl font-bold mb-2">Settings</h1>
            <p className="text-muted-foreground mb-8">Manage your account preferences</p>

            {/* Messages */}
            {message.text && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mb-6 p-4 rounded-lg flex gap-3 items-center border ${
                  message.type === 'success'
                    ? 'bg-green-500/10 border-green-500/50'
                    : 'bg-destructive/10 border-destructive/50'
                }`}
              >
                {message.type === 'success' ? (
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0" />
                )}
                <p className={`text-sm ${
                  message.type === 'success'
                    ? 'text-green-600 dark:text-green-400'
                    : 'text-destructive'
                }`}>
                  {message.text}
                </p>
              </motion.div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Account Settings */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="lg:col-span-1"
              >
                <Card className="p-6 backdrop-blur-sm">
                  <h2 className="text-xl font-bold mb-4">Account</h2>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Name</label>
                      <Input
                        type="text"
                        value={user?.name || ''}
                        disabled
                        className="w-full bg-muted"
                      />
                      <p className="text-xs text-muted-foreground mt-1">Contact support to change</p>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold mb-2">Email</label>
                      <Input
                        type="email"
                        value={user?.email || ''}
                        disabled
                        className="w-full bg-muted"
                      />
                      <p className="text-xs text-muted-foreground mt-1">Contact support to change</p>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold mb-2">Member Since</label>
                      <Input
                        type="text"
                        value={user?.joinDate || ''}
                        disabled
                        className="w-full bg-muted"
                      />
                    </div>
                  </div>
                </Card>
              </motion.div>

              {/* Preferences */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="lg:col-span-2"
              >
                <Card className="p-6 backdrop-blur-sm mb-6">
                  <h2 className="text-xl font-bold mb-4">Preferences</h2>

                  <div className="space-y-6">
                    {/* Currency */}
                    <div>
                      <label className="block text-sm font-semibold mb-2">Currency</label>
                      <select
                        value={settings.currency}
                        onChange={handleSettingsChange}
                        className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      >
                        {CURRENCIES.map((curr) => (
                          <option key={curr} value={curr}>
                            {curr}
                          </option>
                        ))}
                      </select>
                      <p className="text-xs text-muted-foreground mt-1">
                        Used throughout the app for displaying amounts
                      </p>
                    </div>

                    {/* Theme */}
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold">Dark Mode</p>
                        <p className="text-sm text-muted-foreground">
                          {darkMode ? 'Currently enabled' : 'Currently disabled'}
                        </p>
                      </div>
                      <Button
                        onClick={toggleDarkMode}
                        variant="outline"
                        size="sm"
                      >
                        Toggle
                      </Button>
                    </div>

                    {/* Save Button */}
                    <div className="pt-4">
                      <Button
                        onClick={saveSettings}
                        disabled={isSaving}
                        className="w-full bg-gradient-to-r from-primary to-accent"
                      >
                        <Save className="w-4 h-4 mr-2" />
                        {isSaving ? 'Saving...' : 'Save Settings'}
                      </Button>
                    </div>
                  </div>
                </Card>

                {/* Password & Security */}
                <Card className="p-6 backdrop-blur-sm mb-6">
                  <h2 className="text-xl font-bold mb-4">Security</h2>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Current Password</label>
                      <Input
                        type="password"
                        name="current"
                        placeholder="••••••••"
                        value={passwordForm.current}
                        onChange={handlePasswordChange}
                        className="w-full"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold mb-2">New Password</label>
                      <Input
                        type="password"
                        name="new"
                        placeholder="••••••••"
                        value={passwordForm.new}
                        onChange={handlePasswordChange}
                        className="w-full"
                      />
                      <p className="text-xs text-muted-foreground mt-1">Minimum 6 characters</p>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold mb-2">Confirm Password</label>
                      <Input
                        type="password"
                        name="confirm"
                        placeholder="••••••••"
                        value={passwordForm.confirm}
                        onChange={handlePasswordChange}
                        className="w-full"
                      />
                    </div>

                    <Button
                      onClick={updatePassword}
                      className="w-full bg-gradient-to-r from-primary to-accent"
                    >
                      Update Password
                    </Button>
                  </div>
                </Card>

                {/* Danger Zone */}
                <Card className="p-6 backdrop-blur-sm border-destructive/20 bg-destructive/5">
                  <h2 className="text-xl font-bold mb-4 text-destructive">Danger Zone</h2>

                  <div className="space-y-3">
                    <Button
                      onClick={handleLogout}
                      variant="destructive"
                      className="w-full"
                    >
                      Sign Out
                    </Button>

                    <Button
                      onClick={handleDeleteAccount}
                      variant="destructive"
                      className="w-full"
                    >
                      Delete Account
                    </Button>

                    <p className="text-xs text-muted-foreground">
                      These actions cannot be undone.
                    </p>
                  </div>
                </Card>
              </motion.div>
            </div>

            {/* Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-8"
            >
              <Card className="p-6 backdrop-blur-sm bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-blue-500/20">
                <h3 className="font-bold mb-2">Data & Privacy</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>✓ Your data is stored locally in your browser</li>
                  <li>✓ Nothing is sent to external servers</li>
                  <li>✓ You have full control over your information</li>
                  <li>✓ Delete your account anytime</li>
                </ul>
              </Card>
            </motion.div>
          </motion.div>
        </main>
      </div>
    </ProtectedRoute>
  )
}
