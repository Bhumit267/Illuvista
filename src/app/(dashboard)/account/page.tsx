'use client';

import { useAuth } from '@/context/AuthContext';
import { ShoppingBag, CreditCard, Heart, Edit, Lock, Bell, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function AccountPage() {
    const { user } = useAuth();
    const [isEditingProfile, setIsEditingProfile] = useState(false);
    const [isChangingPassword, setIsChangingPassword] = useState(false);
    const [profileData, setProfileData] = useState({
        name: user?.name || '',
        email: user?.email || '',
    });
    const [passwordData, setPasswordData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
    });
    const [notifications, setNotifications] = useState({
        emailNotifications: true,
        orderUpdates: true,
        promotions: false,
    });
    const [message, setMessage] = useState({ type: '', text: '' });

    if (!user) return null;

    const handleProfileUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage({ type: '', text: '' });

        try {
            const res = await fetch('/api/user/profile', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(profileData),
            });

            const data = await res.json();

            if (res.ok) {
                setMessage({ type: 'success', text: 'Profile updated successfully!' });
                setIsEditingProfile(false);
                // Refresh user data
                window.location.reload();
            } else {
                setMessage({ type: 'error', text: data.error || 'Failed to update profile' });
            }
        } catch (error) {
            setMessage({ type: 'error', text: 'An error occurred. Please try again.' });
        }
    };

    const handlePasswordChange = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage({ type: '', text: '' });

        if (passwordData.newPassword !== passwordData.confirmPassword) {
            setMessage({ type: 'error', text: 'New passwords do not match' });
            return;
        }

        if (passwordData.newPassword.length < 6) {
            setMessage({ type: 'error', text: 'Password must be at least 6 characters' });
            return;
        }

        try {
            const res = await fetch('/api/user/password', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    currentPassword: passwordData.currentPassword,
                    newPassword: passwordData.newPassword,
                }),
            });

            const data = await res.json();

            if (res.ok) {
                setMessage({ type: 'success', text: 'Password changed successfully!' });
                setIsChangingPassword(false);
                setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
            } else {
                setMessage({ type: 'error', text: data.error || 'Failed to change password' });
            }
        } catch (error) {
            setMessage({ type: 'error', text: 'An error occurred. Please try again.' });
        }
    };

    const handleNotificationToggle = (key: keyof typeof notifications) => {
        setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
        setMessage({ type: 'success', text: 'Notification preferences updated' });
    };

    const handleDeleteAccount = async () => {
        if (!confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
            return;
        }

        try {
            const res = await fetch('/api/user/account', {
                method: 'DELETE',
            });

            if (res.ok) {
                alert('Account deleted successfully');
                window.location.href = '/';
            } else {
                const data = await res.json();
                setMessage({ type: 'error', text: data.error || 'Failed to delete account' });
            }
        } catch (error) {
            setMessage({ type: 'error', text: 'An error occurred. Please try again.' });
        }
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-semibold tracking-tight">Welcome back, {user.name.split(' ')[0]}</h1>
                <p className="text-muted text-sm mt-1">Manage your account and view your purchases.</p>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
                <Link
                    href="/account/purchases"
                    className="p-6 rounded-xl border border-muted/50 bg-background hover:bg-muted/30 transition-all group"
                >
                    <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <ShoppingBag className="w-5 h-5" />
                    </div>
                    <h3 className="font-medium">My Orders</h3>
                    <p className="text-sm text-muted mt-1">View order history and receipts</p>
                </Link>

                <div className="p-6 rounded-xl border border-muted/50 bg-background/50 opacity-60 cursor-not-allowed">
                    <div className="w-10 h-10 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center mb-4">
                        <Heart className="w-5 h-5" />
                    </div>
                    <h3 className="font-medium">Saved Items</h3>
                    <p className="text-sm text-muted mt-1">Artworks you've favorited</p>
                </div>

                <div className="p-6 rounded-xl border border-muted/50 bg-background/50 opacity-60 cursor-not-allowed">
                    <div className="w-10 h-10 rounded-full bg-green-50 text-green-600 flex items-center justify-center mb-4">
                        <CreditCard className="w-5 h-5" />
                    </div>
                    <h3 className="font-medium">Payment Methods</h3>
                    <p className="text-sm text-muted mt-1">Manage saved cards</p>
                </div>
            </div>

            {/* Messages */}
            {message.text && (
                <div className={`p-4 rounded-lg ${message.type === 'success' ? 'bg-green-50 text-green-800 border border-green-200' : 'bg-red-50 text-red-800 border border-red-200'}`}>
                    {message.text}
                </div>
            )}

            {/* Account Details */}
            <div className="p-6 rounded-xl bg-muted/20 border border-muted/50">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="font-medium">Account Details</h2>
                    {!isEditingProfile && (
                        <button
                            onClick={() => setIsEditingProfile(true)}
                            className="flex items-center gap-2 text-sm text-accent hover:text-accent/80 transition-colors"
                        >
                            <Edit className="w-4 h-4" />
                            Edit Profile
                        </button>
                    )}
                </div>

                {isEditingProfile ? (
                    <form onSubmit={handleProfileUpdate} className="space-y-4">
                        <div>
                            <label className="text-xs uppercase tracking-wider text-muted font-medium mb-1 block">Full Name</label>
                            <input
                                type="text"
                                value={profileData.name}
                                onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                                className="w-full bg-background border border-muted/20 rounded-md px-4 py-2 text-sm focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                                required
                            />
                        </div>
                        <div>
                            <label className="text-xs uppercase tracking-wider text-muted font-medium mb-1 block">Email Address</label>
                            <input
                                type="email"
                                value={profileData.email}
                                onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                                className="w-full bg-background border border-muted/20 rounded-md px-4 py-2 text-sm focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                                required
                            />
                        </div>
                        <div className="flex gap-3">
                            <button
                                type="submit"
                                className="px-4 py-2 bg-accent text-white rounded-md text-sm font-medium hover:bg-accent/90 transition-colors"
                            >
                                Save Changes
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setIsEditingProfile(false);
                                    setProfileData({ name: user.name, email: user.email });
                                }}
                                className="px-4 py-2 bg-muted/20 rounded-md text-sm font-medium hover:bg-muted/30 transition-colors"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                ) : (
                    <div className="grid sm:grid-cols-2 gap-6 text-sm">
                        <div>
                            <p className="text-muted mb-1">Full Name</p>
                            <p className="font-medium">{user.name}</p>
                        </div>
                        <div>
                            <p className="text-muted mb-1">Email Address</p>
                            <p className="font-medium">{user.email}</p>
                        </div>
                        <div>
                            <p className="text-muted mb-1">Account Type</p>
                            <span className="inline-flex items-center px-2 py-1 rounded-md bg-muted/50 text-xs font-medium">
                                {user.role}
                            </span>
                        </div>
                    </div>
                )}
            </div>

            {/* Change Password */}
            <div className="p-6 rounded-xl bg-muted/20 border border-muted/50">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h2 className="font-medium">Password & Security</h2>
                        <p className="text-xs text-muted mt-1">Keep your account secure</p>
                    </div>
                    {!isChangingPassword && (
                        <button
                            onClick={() => setIsChangingPassword(true)}
                            className="flex items-center gap-2 text-sm text-accent hover:text-accent/80 transition-colors"
                        >
                            <Lock className="w-4 h-4" />
                            Change Password
                        </button>
                    )}
                </div>

                {isChangingPassword && (
                    <form onSubmit={handlePasswordChange} className="space-y-4">
                        <div>
                            <label className="text-xs uppercase tracking-wider text-muted font-medium mb-1 block">Current Password</label>
                            <input
                                type="password"
                                value={passwordData.currentPassword}
                                onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                                className="w-full bg-background border border-muted/20 rounded-md px-4 py-2 text-sm focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                                required
                            />
                        </div>
                        <div>
                            <label className="text-xs uppercase tracking-wider text-muted font-medium mb-1 block">New Password</label>
                            <input
                                type="password"
                                value={passwordData.newPassword}
                                onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                                className="w-full bg-background border border-muted/20 rounded-md px-4 py-2 text-sm focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                                required
                                minLength={6}
                            />
                        </div>
                        <div>
                            <label className="text-xs uppercase tracking-wider text-muted font-medium mb-1 block">Confirm New Password</label>
                            <input
                                type="password"
                                value={passwordData.confirmPassword}
                                onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                                className="w-full bg-background border border-muted/20 rounded-md px-4 py-2 text-sm focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                                required
                                minLength={6}
                            />
                        </div>
                        <div className="flex gap-3">
                            <button
                                type="submit"
                                className="px-4 py-2 bg-accent text-white rounded-md text-sm font-medium hover:bg-accent/90 transition-colors"
                            >
                                Update Password
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setIsChangingPassword(false);
                                    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
                                }}
                                className="px-4 py-2 bg-muted/20 rounded-md text-sm font-medium hover:bg-muted/30 transition-colors"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                )}
            </div>

            {/* Notification Preferences */}
            <div className="p-6 rounded-xl bg-muted/20 border border-muted/50">
                <div className="flex items-center gap-2 mb-4">
                    <Bell className="w-5 h-5" />
                    <h2 className="font-medium">Notification Preferences</h2>
                </div>
                <div className="space-y-4">
                    <label className="flex items-center justify-between cursor-pointer">
                        <div>
                            <p className="font-medium text-sm">Email Notifications</p>
                            <p className="text-xs text-muted">Receive updates via email</p>
                        </div>
                        <input
                            type="checkbox"
                            checked={notifications.emailNotifications}
                            onChange={() => handleNotificationToggle('emailNotifications')}
                            className="w-5 h-5 text-accent rounded focus:ring-2 focus:ring-accent"
                        />
                    </label>
                    <label className="flex items-center justify-between cursor-pointer">
                        <div>
                            <p className="font-medium text-sm">Order Updates</p>
                            <p className="text-xs text-muted">Get notified about order status</p>
                        </div>
                        <input
                            type="checkbox"
                            checked={notifications.orderUpdates}
                            onChange={() => handleNotificationToggle('orderUpdates')}
                            className="w-5 h-5 text-accent rounded focus:ring-2 focus:ring-accent"
                        />
                    </label>
                    <label className="flex items-center justify-between cursor-pointer">
                        <div>
                            <p className="font-medium text-sm">Promotions & News</p>
                            <p className="text-xs text-muted">Receive promotional emails</p>
                        </div>
                        <input
                            type="checkbox"
                            checked={notifications.promotions}
                            onChange={() => handleNotificationToggle('promotions')}
                            className="w-5 h-5 text-accent rounded focus:ring-2 focus:ring-accent"
                        />
                    </label>
                </div>
            </div>

            {/* Danger Zone */}
            <div className="p-6 rounded-xl bg-red-50 border border-red-200">
                <div className="flex items-center gap-2 mb-4">
                    <Trash2 className="w-5 h-5 text-red-600" />
                    <h2 className="font-medium text-red-900">Danger Zone</h2>
                </div>
                <p className="text-sm text-red-800 mb-4">
                    Once you delete your account, there is no going back. Please be certain.
                </p>
                <button
                    onClick={handleDeleteAccount}
                    className="px-4 py-2 bg-red-600 text-white rounded-md text-sm font-medium hover:bg-red-700 transition-colors"
                >
                    Delete Account
                </button>
            </div>
        </div>
    );
}
