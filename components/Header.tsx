'use client';

import { useAccount, useConnect, useDisconnect } from 'wagmi';
import { RocketLaunchIcon } from '@heroicons/react/24/solid';

export function Header() {
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();

  const handleConnect = () => {
    if (connectors[0]) {
      connect({ connector: connectors[0] });
    }
  };

  return (
    <header className="bg-gray-800 border-b border-gray-700">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <RocketLaunchIcon className="h-8 w-8 text-green-500" />
            <h1 className="text-2xl font-bold text-white">TokenMint Pro</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            {!isConnected ? (
              <button
                onClick={handleConnect}
                className="bg-green-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-600 transition-colors shadow-lg"
              >
                Connect Wallet
              </button>
            ) : (
              <div className="flex items-center space-x-4">
                <div className="bg-gray-700 px-4 py-2 rounded-lg">
                  <p className="text-gray-300 text-sm">
                    {address?.slice(0, 6)}...{address?.slice(-4)}
                  </p>
                </div>
                <button
                  onClick={() => disconnect()}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-600 transition-colors"
                >
                  Disconnect
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
