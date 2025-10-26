'use client';

import { 
  UserGroupIcon, 
  ChartBarIcon, 
  ShieldCheckIcon,
  CogIcon 
} from '@heroicons/react/24/outline';

export function Features() {
  const features = [
    {
      icon: UserGroupIcon,
      title: 'Social Login',
      description: 'Users sign in with Google, Apple, email, or passkeys. No seed phrases needed.',
      color: 'text-blue-500'
    },
    {
      icon: ChartBarIcon,
      title: 'Analytics Dashboard',
      description: 'Track minting volume, conversion rates, payment methods, and user demographics.',
      color: 'text-green-500'
    },
    {
      icon: ShieldCheckIcon,
      title: 'Secure & Audited',
      description: 'Pre-audited smart contracts with configurable minting mechanics and royalties.',
      color: 'text-green-500'
    },
    {
      icon: CogIcon,
      title: 'Flexible Configuration',
      description: 'Set mint price, supply limits, whitelists, and dynamic pricing with ease.',
      color: 'text-blue-500'
    }
  ];

  return (
    <div className="bg-gray-800 py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Everything You Need to Launch
          </h2>
          <p className="text-xl text-gray-300">
            Powerful features designed for projects scaling to millions of users
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-gray-900 p-6 rounded-lg border border-gray-700">
              <feature.icon className={`h-10 w-10 ${feature.color} mb-4`} />
              <h3 className="text-lg font-semibold text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-300 text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
