'use client';

import { useConnect } from 'wagmi';
import { SparklesIcon, BoltIcon, CreditCardIcon } from '@heroicons/react/24/outline';

export function Hero() {
  const { connect, connectors } = useConnect();

  const handleConnect = () => {
    if (connectors[0]) {
      connect({ connector: connectors[0] });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
      <div className="text-center">
        <h2 className="text-5xl font-bold text-white mb-6">
          Launch Your Token in Minutes
        </h2>
        <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
          Create, customize, and distribute tokens with gasless minting, social login, and fiat on-ramps. Built on Abstract for seamless user experience.
        </p>
        
        <button
          onClick={handleConnect}
          className="bg-green-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-600 transition-colors shadow-xl inline-flex items-center space-x-2"
        >
          <SparklesIcon className="h-6 w-6" />
          <span>Get Started Free</span>
        </button>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          <div className="bg-gray-800 p-8 rounded-lg border border-gray-700">
            <BoltIcon className="h-12 w-12 text-green-500 mb-4 mx-auto" />
            <h3 className="text-xl font-semibold text-white mb-3">Gasless Minting</h3>
            <p className="text-gray-300">
              Users mint tokens without paying gas fees. We cover the costs using Abstract&apos;s native account abstraction.
            </p>
          </div>

          <div className="bg-gray-800 p-8 rounded-lg border border-gray-700">
            <CreditCardIcon className="h-12 w-12 text-blue-500 mb-4 mx-auto" />
            <h3 className="text-xl font-semibold text-white mb-3">Fiat On-Ramps</h3>
            <p className="text-gray-300">
              Accept credit cards and bank transfers with x402 integration. Make tokens accessible to everyone.
            </p>
          </div>

          <div className="bg-gray-800 p-8 rounded-lg border border-gray-700">
            <SparklesIcon className="h-12 w-12 text-green-500 mb-4 mx-auto" />
            <h3 className="text-xl font-semibold text-white mb-3">Custom Pages</h3>
            <p className="text-gray-300">
              Build beautiful, branded mint pages with our drag-and-drop builder. No coding required.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
