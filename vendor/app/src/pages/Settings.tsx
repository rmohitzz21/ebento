import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  User,
  Building2,
  CreditCard,
  Bell,
  Camera,
  Lock,
  Mail,
  Phone,
  MapPin,
  Globe,
  Check,
  Loader2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { currentUser, businessDetails, bankDetails } from '@/data/user';
import { cn } from '@/lib/utils';
import { ToastContainer, type ToastType } from '@/components/ui-custom/Toast';

type TabType = 'profile' | 'business' | 'bank' | 'notifications';

export function Settings() {
  const [activeTab, setActiveTab] = useState<TabType>('profile');
  const [isSaving, setIsSaving] = useState(false);
  const [toasts, setToasts] = useState<Array<{ id: string; type: ToastType; title: string; message?: string }>>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [profileData, setProfileData] = useState({
    name: currentUser.name,
    email: currentUser.email,
    phone: currentUser.phone,
    avatar: currentUser.avatar
  });

  const [businessData, setBusinessData] = useState(businessDetails);
  const [bankData, setBankData] = useState(bankDetails);
  const [notifications, setNotifications] = useState({
    emailBookings: true,
    emailMessages: true,
    emailReviews: true,
    pushBookings: true,
    pushMessages: false,
    smsBookings: false
  });

  const addToast = (type: ToastType, title: string, message?: string) => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts(prev => [...prev, { id, type, title, message }]);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSaving(false);
    addToast('success', 'Settings saved successfully');
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setProfileData(prev => ({ ...prev, avatar: event.target!.result as string }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const tabs = [
    { id: 'profile' as TabType, label: 'Profile', icon: User },
    { id: 'business' as TabType, label: 'Business', icon: Building2 },
    { id: 'bank' as TabType, label: 'Bank', icon: CreditCard },
    { id: 'notifications' as TabType, label: 'Notifications', icon: Bell },
  ];

  const inputClassName = "rounded-xl border-[#E7E7EF] focus:border-[#6E56F8] focus:ring-[#6E56F8]/20 transition-all duration-200";

  return (
    <div className="space-y-6">
      <ToastContainer toasts={toasts} onClose={removeToast} />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-2xl font-semibold text-[#1B1B2F]">Settings</h1>
        <p className="text-[#6B6B82] mt-1">Manage your account and preferences</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar Tabs */}
        <motion.div
          initial={{ opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-1"
        >
          <div className="bg-white rounded-[28px] p-4 shadow-[0_18px_40px_rgba(27,27,47,0.10)]">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-colors",
                    activeTab === tab.id
                      ? "bg-[#F3F0FF] text-[#6E56F8]"
                      : "text-[#6B6B82] hover:bg-[#F8F8FC]"
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:col-span-3"
        >
          <div className="bg-white rounded-[28px] p-6 shadow-[0_18px_40px_rgba(27,27,47,0.10)]">
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <h3 className="font-semibold text-[#1B1B2F]">Profile Information</h3>
                
                {/* Avatar */}
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img
                      src={profileData.avatar}
                      alt={profileData.name}
                      className="w-20 h-20 rounded-2xl object-cover"
                    />
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="absolute -bottom-2 -right-2 w-8 h-8 rounded-lg bg-[#6E56F8] text-white flex items-center justify-center hover:bg-[#5a45e0] transition-colors"
                    >
                      <Camera className="w-4 h-4" />
                    </button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </div>
                  <div>
                    <p className="font-medium text-[#1B1B2F]">Profile Photo</p>
                    <p className="text-sm text-[#6B6B82]">Recommended: 400x400px</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      value={profileData.name}
                      onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                      className={inputClassName}
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B6B82]" />
                      <Input
                        id="email"
                        type="email"
                        value={profileData.email}
                        onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                        className={cn(inputClassName, "pl-10")}
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B6B82]" />
                      <Input
                        id="phone"
                        value={profileData.phone}
                        onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                        className={cn(inputClassName, "pl-10")}
                      />
                    </div>
                  </div>
                </div>

                <div className="border-t border-[#E7E7EF] pt-6">
                  <h4 className="font-medium text-[#1B1B2F] mb-4">Change Password</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="currentPassword">Current Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B6B82]" />
                        <Input
                          id="currentPassword"
                          type="password"
                          placeholder="••••••••"
                          className={cn(inputClassName, "pl-10")}
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="newPassword">New Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B6B82]" />
                        <Input
                          id="newPassword"
                          type="password"
                          placeholder="••••••••"
                          className={cn(inputClassName, "pl-10")}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Business Tab */}
            {activeTab === 'business' && (
              <div className="space-y-6">
                <h3 className="font-semibold text-[#1B1B2F]">Business Details</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <Label htmlFor="businessName">Business Name</Label>
                    <div className="relative">
                      <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B6B82]" />
                      <Input
                        id="businessName"
                        value={businessData.businessName}
                        onChange={(e) => setBusinessData({ ...businessData, businessName: e.target.value })}
                        className={cn(inputClassName, "pl-10")}
                      />
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="description">Business Description</Label>
                    <textarea
                      id="description"
                      value={businessData.description}
                      onChange={(e) => setBusinessData({ ...businessData, description: e.target.value })}
                      rows={4}
                      className={cn(
                        "w-full px-4 py-3 rounded-xl border bg-white text-sm resize-none transition-all duration-200",
                        "border-[#E7E7EF] focus:border-[#6E56F8] focus:outline-none focus:ring-2 focus:ring-[#6E56F8]/20"
                      )}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="address">Address</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B6B82]" />
                      <Input
                        id="address"
                        value={businessData.address}
                        onChange={(e) => setBusinessData({ ...businessData, address: e.target.value })}
                        className={cn(inputClassName, "pl-10")}
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      value={businessData.city}
                      onChange={(e) => setBusinessData({ ...businessData, city: e.target.value })}
                      className={inputClassName}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="state">State</Label>
                      <Input
                        id="state"
                        value={businessData.state}
                        onChange={(e) => setBusinessData({ ...businessData, state: e.target.value })}
                        className={inputClassName}
                      />
                    </div>
                    <div>
                      <Label htmlFor="zipCode">ZIP</Label>
                      <Input
                        id="zipCode"
                        value={businessData.zipCode}
                        onChange={(e) => setBusinessData({ ...businessData, zipCode: e.target.value })}
                        className={inputClassName}
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="taxId">Tax ID</Label>
                    <Input
                      id="taxId"
                      value={businessData.taxId}
                      onChange={(e) => setBusinessData({ ...businessData, taxId: e.target.value })}
                      className={inputClassName}
                    />
                  </div>
                  <div>
                    <Label htmlFor="website">Website</Label>
                    <div className="relative">
                      <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B6B82]" />
                      <Input
                        id="website"
                        value={businessData.website}
                        onChange={(e) => setBusinessData({ ...businessData, website: e.target.value })}
                        className={cn(inputClassName, "pl-10")}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Bank Tab */}
            {activeTab === 'bank' && (
              <div className="space-y-6">
                <h3 className="font-semibold text-[#1B1B2F]">Bank Details</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="accountHolder">Account Holder Name</Label>
                    <Input
                      id="accountHolder"
                      value={bankData.accountHolder}
                      onChange={(e) => setBankData({ ...bankData, accountHolder: e.target.value })}
                      className={inputClassName}
                    />
                  </div>
                  <div>
                    <Label htmlFor="bankName">Bank Name</Label>
                    <div className="relative">
                      <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B6B82]" />
                      <Input
                        id="bankName"
                        value={bankData.bankName}
                        onChange={(e) => setBankData({ ...bankData, bankName: e.target.value })}
                        className={cn(inputClassName, "pl-10")}
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="accountNumber">Account Number</Label>
                    <div className="relative">
                      <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B6B82]" />
                      <Input
                        id="accountNumber"
                        value={bankData.accountNumber}
                        onChange={(e) => setBankData({ ...bankData, accountNumber: e.target.value })}
                        className={cn(inputClassName, "pl-10")}
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="routingNumber">Routing Number</Label>
                    <Input
                      id="routingNumber"
                      value={bankData.routingNumber}
                      onChange={(e) => setBankData({ ...bankData, routingNumber: e.target.value })}
                      className={inputClassName}
                    />
                  </div>
                  <div>
                    <Label htmlFor="accountType">Account Type</Label>
                    <select
                      id="accountType"
                      value={bankData.accountType}
                      onChange={(e) => setBankData({ ...bankData, accountType: e.target.value })}
                      className={cn(
                        "w-full h-10 px-4 rounded-xl border bg-white text-sm transition-all duration-200",
                        "border-[#E7E7EF] focus:border-[#6E56F8] focus:outline-none focus:ring-2 focus:ring-[#6E56F8]/20"
                      )}
                    >
                      <option value="Checking">Checking</option>
                      <option value="Savings">Savings</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="currency">Currency</Label>
                    <Input
                      id="currency"
                      value={bankData.currency}
                      disabled
                      className={cn(inputClassName, "bg-[#F8F8FC]")}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Notifications Tab */}
            {activeTab === 'notifications' && (
              <div className="space-y-6">
                <h3 className="font-semibold text-[#1B1B2F]">Notification Preferences</h3>
                
                <div className="space-y-6">
                  <div>
                    <h4 className="text-sm font-medium text-[#6B6B82] mb-4">Email Notifications</h4>
                    <div className="space-y-4">
                      {[
                        { key: 'emailBookings', label: 'New booking requests', description: 'Get notified when someone books your service' },
                        { key: 'emailMessages', label: 'New messages', description: 'Get notified when you receive a new message' },
                        { key: 'emailReviews', label: 'New reviews', description: 'Get notified when someone leaves a review' },
                      ].map(({ key, label, description }) => (
                        <div key={key} className="flex items-center justify-between p-4 rounded-xl bg-[#F8F8FC]">
                          <div>
                            <p className="font-medium text-[#1B1B2F]">{label}</p>
                            <p className="text-sm text-[#6B6B82]">{description}</p>
                          </div>
                          <Switch
                            checked={notifications[key as keyof typeof notifications]}
                            onCheckedChange={(checked) => 
                              setNotifications(prev => ({ ...prev, [key]: checked }))
                            }
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-[#E7E7EF] pt-6">
                    <h4 className="text-sm font-medium text-[#6B6B82] mb-4">Push Notifications</h4>
                    <div className="space-y-4">
                      {[
                        { key: 'pushBookings', label: 'Booking updates', description: 'Receive push notifications for booking changes' },
                        { key: 'pushMessages', label: 'Message alerts', description: 'Receive push notifications for new messages' },
                      ].map(({ key, label, description }) => (
                        <div key={key} className="flex items-center justify-between p-4 rounded-xl bg-[#F8F8FC]">
                          <div>
                            <p className="font-medium text-[#1B1B2F]">{label}</p>
                            <p className="text-sm text-[#6B6B82]">{description}</p>
                          </div>
                          <Switch
                            checked={notifications[key as keyof typeof notifications]}
                            onCheckedChange={(checked) => 
                              setNotifications(prev => ({ ...prev, [key]: checked }))
                            }
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Save Button */}
            <div className="mt-8 pt-6 border-t border-[#E7E7EF] flex justify-end">
              <Button
                onClick={handleSave}
                disabled={isSaving}
                className="bg-[#6E56F8] hover:bg-[#5a45e0] text-white rounded-xl min-w-[140px]"
              >
                {isSaving ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Check className="w-4 h-4 mr-2" />
                    Save Changes
                  </>
                )}
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
