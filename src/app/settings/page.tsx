'use client';

import { User, Palette, Bell, Shield } from 'lucide-react';

import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { ThemeToggle } from '@/components/ui/theme-toggle';

const INPUT_CLASS = 'w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm';

const NOTIFICATION_OPTIONS = ['Email notifications', 'Push notifications', 'Weekly digest'];

export default function SettingsPage() {
  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        Settings
      </h1>

      <div className="max-w-2xl space-y-6">
        <SettingsSection icon={<User size={20} />} title="Profile">
          <div className="space-y-4">
            <SettingsField label="Name">
              <input type="text" defaultValue="John Doe" className={INPUT_CLASS} />
            </SettingsField>
            <SettingsField label="Email">
              <input type="email" defaultValue="john@example.com" className={INPUT_CLASS} />
            </SettingsField>
          </div>
        </SettingsSection>

        <SettingsSection icon={<Palette size={20} />} title="Appearance">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">Theme</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Toggle between light and dark mode
              </p>
            </div>
            <ThemeToggle />
          </div>
        </SettingsSection>

        <SettingsSection icon={<Bell size={20} />} title="Notifications">
          <div className="space-y-3">
            {NOTIFICATION_OPTIONS.map((label) => (
              <label key={label} className="flex items-center justify-between cursor-pointer">
                <span className="text-sm text-gray-700 dark:text-gray-300">{label}</span>
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-4 h-4 text-indigo-500 border-gray-300 rounded focus:ring-indigo-500"
                />
              </label>
            ))}
          </div>
        </SettingsSection>

        <SettingsSection icon={<Shield size={20} />} title="Security">
          <button className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium rounded-lg transition-colors">
            Change Password
          </button>
        </SettingsSection>
      </div>
    </DashboardLayout>
  );
}

interface SettingsSectionProps {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}

function SettingsSection({ icon, title, children }: SettingsSectionProps) {
  return (
    <section className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-gray-500">{icon}</span>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">{title}</h2>
      </div>
      {children}
    </section>
  );
}

interface SettingsFieldProps {
  label: string;
  children: React.ReactNode;
}

function SettingsField({ label, children }: SettingsFieldProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
        {label}
      </label>
      {children}
    </div>
  );
}
