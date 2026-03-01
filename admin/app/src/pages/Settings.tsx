import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  User,
  Lock,
  Percent,
  Settings2,
  Bell,
  Camera,
  Save,
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Avatar } from '@/components/common/Avatar';
import { useAuth } from '@/context/AuthContext';
import { useApp } from '@/context/AppContext';
import { cn } from '@/lib/utils';
import { COMMISSION_RATES } from '@/lib/constants';

export function Settings() {
  const { user } = useAuth();
  const { addNotification } = useApp();

  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '+1 (555) 123-4567',
  });

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [commissionForm, setCommissionForm] = useState({
    standard: COMMISSION_RATES.standard,
    premium: COMMISSION_RATES.premium,
    featured: COMMISSION_RATES.featured,
  });

  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    newVendorAlerts: true,
    withdrawalAlerts: true,
    bookingAlerts: true,
    reportAlerts: true,
    marketingEmails: false,
  });

  const [platformSettings, setPlatformSettings] = useState({
    maintenanceMode: false,
    newRegistrations: true,
    autoApproveVendors: false,
    requireVerification: true,
  });

  const handleSaveProfile = () => {
    addNotification({
      title: 'Profile Updated',
      message: 'Your profile has been updated successfully.',
      type: 'success',
    });
  };

  const handleSavePassword = () => {
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      addNotification({
        title: 'Error',
        message: 'New passwords do not match.',
        type: 'error',
      });
      return;
    }

    addNotification({
      title: 'Password Changed',
      message: 'Your password has been changed successfully.',
      type: 'success',
    });

    setPasswordForm({
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    });
  };

  const handleSaveCommission = () => {
    addNotification({
      title: 'Commission Settings Saved',
      message: 'Commission rates have been updated.',
      type: 'success',
    });
  };

  const handleSaveNotifications = () => {
    addNotification({
      title: 'Notification Preferences Saved',
      message: 'Your notification preferences have been updated.',
      type: 'success',
    });
  };

  const handleSavePlatform = () => {
    addNotification({
      title: 'Platform Settings Saved',
      message: 'Platform settings have been updated.',
      type: 'success',
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-xl font-semibold text-white">Settings</h2>
        <p className="text-[#94A3B8] text-sm mt-1">
          Manage your account and platform settings
        </p>
      </motion.div>

      {/* Settings Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="bg-[#1A1D26] border border-[#374151] mb-6 flex-wrap h-auto gap-2 p-2">
            <TabsTrigger
              value="profile"
              className="data-[state=active]:bg-violet-500 data-[state=active]:text-white"
            >
              <User className="w-4 h-4 mr-2" />
              Profile
            </TabsTrigger>
            <TabsTrigger
              value="password"
              className="data-[state=active]:bg-violet-500 data-[state=active]:text-white"
            >
              <Lock className="w-4 h-4 mr-2" />
              Password
            </TabsTrigger>
            <TabsTrigger
              value="commission"
              className="data-[state=active]:bg-violet-500 data-[state=active]:text-white"
            >
              <Percent className="w-4 h-4 mr-2" />
              Commission
            </TabsTrigger>
            <TabsTrigger
              value="notifications"
              className="data-[state=active]:bg-violet-500 data-[state=active]:text-white"
            >
              <Bell className="w-4 h-4 mr-2" />
              Notifications
            </TabsTrigger>
            <TabsTrigger
              value="platform"
              className="data-[state=active]:bg-violet-500 data-[state=active]:text-white"
            >
              <Settings2 className="w-4 h-4 mr-2" />
              Platform
            </TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <div
              className={cn(
                'rounded-xl p-6',
                'bg-gradient-to-br from-[#1A1D26] to-[#0F1117]',
                'border border-[#374151]/50'
              )}
            >
              <div className="flex items-center gap-6 mb-8">
                <div className="relative">
                  <Avatar name={user?.name || 'A'} size="lg" />
                  <button
                    className={cn(
                      'absolute -bottom-1 -right-1 w-8 h-8 rounded-full',
                      'bg-violet-500 hover:bg-violet-600',
                      'flex items-center justify-center',
                      'transition-colors'
                    )}
                  >
                    <Camera className="w-4 h-4 text-white" />
                  </button>
                </div>
                <div>
                  <h3 className="text-white font-semibold text-lg">{user?.name}</h3>
                  <p className="text-[#94A3B8]">{user?.email}</p>
                  <span className="inline-block mt-1 px-2 py-0.5 bg-violet-500/20 text-violet-400 text-xs rounded-full">
                    {user?.role === 'super_admin' ? 'Super Admin' : 'Admin'}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="name" className="text-[#94A3B8]">
                    Full Name
                  </Label>
                  <Input
                    id="name"
                    value={profileForm.name}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, name: e.target.value })
                    }
                    className="mt-1 bg-[#252A3A] border-[#374151] text-white"
                  />
                </div>
                <div>
                  <Label htmlFor="email" className="text-[#94A3B8]">
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={profileForm.email}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, email: e.target.value })
                    }
                    className="mt-1 bg-[#252A3A] border-[#374151] text-white"
                  />
                </div>
                <div>
                  <Label htmlFor="phone" className="text-[#94A3B8]">
                    Phone Number
                  </Label>
                  <Input
                    id="phone"
                    value={profileForm.phone}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, phone: e.target.value })
                    }
                    className="mt-1 bg-[#252A3A] border-[#374151] text-white"
                  />
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <Button
                  onClick={handleSaveProfile}
                  className="bg-violet-500 hover:bg-violet-600 text-white"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </Button>
              </div>
            </div>
          </TabsContent>

          {/* Password Tab */}
          <TabsContent value="password">
            <div
              className={cn(
                'rounded-xl p-6 max-w-lg',
                'bg-gradient-to-br from-[#1A1D26] to-[#0F1117]',
                'border border-[#374151]/50'
              )}
            >
              <h3 className="text-white font-semibold mb-6">Change Password</h3>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="currentPassword" className="text-[#94A3B8]">
                    Current Password
                  </Label>
                  <Input
                    id="currentPassword"
                    type="password"
                    value={passwordForm.currentPassword}
                    onChange={(e) =>
                      setPasswordForm({
                        ...passwordForm,
                        currentPassword: e.target.value,
                      })
                    }
                    className="mt-1 bg-[#252A3A] border-[#374151] text-white"
                  />
                </div>
                <div>
                  <Label htmlFor="newPassword" className="text-[#94A3B8]">
                    New Password
                  </Label>
                  <Input
                    id="newPassword"
                    type="password"
                    value={passwordForm.newPassword}
                    onChange={(e) =>
                      setPasswordForm({
                        ...passwordForm,
                        newPassword: e.target.value,
                      })
                    }
                    className="mt-1 bg-[#252A3A] border-[#374151] text-white"
                  />
                </div>
                <div>
                  <Label htmlFor="confirmPassword" className="text-[#94A3B8]">
                    Confirm New Password
                  </Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    value={passwordForm.confirmPassword}
                    onChange={(e) =>
                      setPasswordForm({
                        ...passwordForm,
                        confirmPassword: e.target.value,
                      })
                    }
                    className="mt-1 bg-[#252A3A] border-[#374151] text-white"
                  />
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <Button
                  onClick={handleSavePassword}
                  className="bg-violet-500 hover:bg-violet-600 text-white"
                >
                  <Lock className="w-4 h-4 mr-2" />
                  Change Password
                </Button>
              </div>
            </div>
          </TabsContent>

          {/* Commission Tab */}
          <TabsContent value="commission">
            <div
              className={cn(
                'rounded-xl p-6 max-w-lg',
                'bg-gradient-to-br from-[#1A1D26] to-[#0F1117]',
                'border border-[#374151]/50'
              )}
            >
              <h3 className="text-white font-semibold mb-2">Commission Settings</h3>
              <p className="text-[#94A3B8] text-sm mb-6">
                Set commission rates for different vendor tiers
              </p>

              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <Label htmlFor="standard" className="text-[#94A3B8]">
                      Standard Commission
                    </Label>
                    <span className="text-violet-400 font-medium">
                      {commissionForm.standard}%
                    </span>
                  </div>
                  <Input
                    id="standard"
                    type="number"
                    min={0}
                    max={100}
                    value={commissionForm.standard}
                    onChange={(e) =>
                      setCommissionForm({
                        ...commissionForm,
                        standard: parseInt(e.target.value) || 0,
                      })
                    }
                    className="bg-[#252A3A] border-[#374151] text-white"
                  />
                  <p className="text-[#64748B] text-xs mt-1">
                    Applied to standard vendor accounts
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <Label htmlFor="premium" className="text-[#94A3B8]">
                      Premium Commission
                    </Label>
                    <span className="text-violet-400 font-medium">
                      {commissionForm.premium}%
                    </span>
                  </div>
                  <Input
                    id="premium"
                    type="number"
                    min={0}
                    max={100}
                    value={commissionForm.premium}
                    onChange={(e) =>
                      setCommissionForm({
                        ...commissionForm,
                        premium: parseInt(e.target.value) || 0,
                      })
                    }
                    className="bg-[#252A3A] border-[#374151] text-white"
                  />
                  <p className="text-[#64748B] text-xs mt-1">
                    Applied to premium vendor accounts
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <Label htmlFor="featured" className="text-[#94A3B8]">
                      Featured Listing Commission
                    </Label>
                    <span className="text-violet-400 font-medium">
                      {commissionForm.featured}%
                    </span>
                  </div>
                  <Input
                    id="featured"
                    type="number"
                    min={0}
                    max={100}
                    value={commissionForm.featured}
                    onChange={(e) =>
                      setCommissionForm({
                        ...commissionForm,
                        featured: parseInt(e.target.value) || 0,
                      })
                    }
                    className="bg-[#252A3A] border-[#374151] text-white"
                  />
                  <p className="text-[#64748B] text-xs mt-1">
                    Applied to featured listings
                  </p>
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <Button
                  onClick={handleSaveCommission}
                  className="bg-violet-500 hover:bg-violet-600 text-white"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save Commission Rates
                </Button>
              </div>
            </div>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications">
            <div
              className={cn(
                'rounded-xl p-6 max-w-lg',
                'bg-gradient-to-br from-[#1A1D26] to-[#0F1117]',
                'border border-[#374151]/50'
              )}
            >
              <h3 className="text-white font-semibold mb-2">
                Notification Preferences
              </h3>
              <p className="text-[#94A3B8] text-sm mb-6">
                Choose which notifications you want to receive
              </p>

              <div className="space-y-4">
                {Object.entries(notificationSettings).map(([key, value]) => (
                  <div
                    key={key}
                    className="flex items-center justify-between py-3 border-b border-[#374151]/50 last:border-0"
                  >
                    <div>
                      <p className="text-white font-medium">
                        {key
                          .replace(/([A-Z])/g, ' $1')
                          .replace(/^./, (str) => str.toUpperCase())}
                      </p>
                      <p className="text-[#64748B] text-xs">
                        {key === 'emailNotifications' &&
                          'Receive notifications via email'}
                        {key === 'pushNotifications' &&
                          'Receive push notifications'}
                        {key === 'newVendorAlerts' &&
                          'Get notified when new vendors register'}
                        {key === 'withdrawalAlerts' &&
                          'Get notified about withdrawal requests'}
                        {key === 'bookingAlerts' &&
                          'Get notified about new bookings'}
                        {key === 'reportAlerts' &&
                          'Get notified about new reports'}
                        {key === 'marketingEmails' &&
                          'Receive marketing and promotional emails'}
                      </p>
                    </div>
                    <Switch
                      checked={value}
                      onCheckedChange={(checked) =>
                        setNotificationSettings({
                          ...notificationSettings,
                          [key]: checked,
                        })
                      }
                      className="data-[state=checked]:bg-violet-500"
                    />
                  </div>
                ))}
              </div>

              <div className="mt-6 flex justify-end">
                <Button
                  onClick={handleSaveNotifications}
                  className="bg-violet-500 hover:bg-violet-600 text-white"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save Preferences
                </Button>
              </div>
            </div>
          </TabsContent>

          {/* Platform Tab */}
          <TabsContent value="platform">
            <div
              className={cn(
                'rounded-xl p-6 max-w-lg',
                'bg-gradient-to-br from-[#1A1D26] to-[#0F1117]',
                'border border-[#374151]/50'
              )}
            >
              <h3 className="text-white font-semibold mb-2">Platform Settings</h3>
              <p className="text-[#94A3B8] text-sm mb-6">
                Configure global platform settings
              </p>

              <div className="space-y-4">
                {Object.entries(platformSettings).map(([key, value]) => (
                  <div
                    key={key}
                    className="flex items-center justify-between py-3 border-b border-[#374151]/50 last:border-0"
                  >
                    <div>
                      <p className="text-white font-medium">
                        {key
                          .replace(/([A-Z])/g, ' $1')
                          .replace(/^./, (str) => str.toUpperCase())}
                      </p>
                      <p className="text-[#64748B] text-xs">
                        {key === 'maintenanceMode' &&
                          'Put the platform in maintenance mode'}
                        {key === 'newRegistrations' &&
                          'Allow new user registrations'}
                        {key === 'autoApproveVendors' &&
                          'Automatically approve new vendor applications'}
                        {key === 'requireVerification' &&
                          'Require email verification for new accounts'}
                      </p>
                    </div>
                    <Switch
                      checked={value}
                      onCheckedChange={(checked) =>
                        setPlatformSettings({
                          ...platformSettings,
                          [key]: checked,
                        })
                      }
                      className="data-[state=checked]:bg-violet-500"
                    />
                  </div>
                ))}
              </div>

              <div className="mt-6 flex justify-end">
                <Button
                  onClick={handleSavePlatform}
                  className="bg-violet-500 hover:bg-violet-600 text-white"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save Settings
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  );
}
