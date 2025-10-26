'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { PlusCircleIcon } from '@heroicons/react/24/outline';

export function CreateProject() {
  const { address } = useAccount();
  const [formData, setFormData] = useState({
    projectName: '',
    tokenName: '',
    tokenSymbol: '',
    totalSupply: '',
    mintPrice: '',
    maxMintPerUser: '',
    gaslessEnabled: true,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate project creation
    await new Promise(resolve => setTimeout(resolve, 2000));

    setSuccess(true);
    setIsSubmitting(false);

    // Reset form after 3 seconds
    setTimeout(() => {
      setSuccess(false);
      setFormData({
        projectName: '',
        tokenName: '',
        tokenSymbol: '',
        totalSupply: '',
        mintPrice: '',
        maxMintPerUser: '',
        gaslessEnabled: true,
      });
    }, 3000);
  };

  return (
    <div className="bg-gray-800 rounded-lg p-8 border border-gray-700">
      <div className="flex items-center space-x-3 mb-6">
        <PlusCircleIcon className="h-8 w-8 text-green-500" />
        <h3 className="text-2xl font-bold text-white">Create New Token Project</h3>
      </div>

      {success ? (
        <div className="bg-green-500 bg-opacity-10 border border-green-500 rounded-lg p-6 text-center">
          <p className="text-green-500 text-lg font-semibold">
            Project created successfully! 🎉
          </p>
          <p className="text-gray-300 mt-2">
            Your token contract is being deployed to Abstract Testnet...
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-300 font-semibold mb-2">
                Project Name
              </label>
              <input
                type="text"
                required
                value={formData.projectName}
                onChange={(e) => setFormData({ ...formData, projectName: e.target.value })}
                className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="My Awesome Token"
              />
            </div>

            <div>
              <label className="block text-gray-300 font-semibold mb-2">
                Token Name
              </label>
              <input
                type="text"
                required
                value={formData.tokenName}
                onChange={(e) => setFormData({ ...formData, tokenName: e.target.value })}
                className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Awesome Token"
              />
            </div>

            <div>
              <label className="block text-gray-300 font-semibold mb-2">
                Token Symbol
              </label>
              <input
                type="text"
                required
                value={formData.tokenSymbol}
                onChange={(e) => setFormData({ ...formData, tokenSymbol: e.target.value.toUpperCase() })}
                className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="AWSM"
              />
            </div>

            <div>
              <label className="block text-gray-300 font-semibold mb-2">
                Total Supply
              </label>
              <input
                type="number"
                required
                value={formData.totalSupply}
                onChange={(e) => setFormData({ ...formData, totalSupply: e.target.value })}
                className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="1000000"
              />
            </div>

            <div>
              <label className="block text-gray-300 font-semibold mb-2">
                Mint Price (ETH)
              </label>
              <input
                type="number"
                step="0.001"
                required
                value={formData.mintPrice}
                onChange={(e) => setFormData({ ...formData, mintPrice: e.target.value })}
                className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="0.01"
              />
            </div>

            <div>
              <label className="block text-gray-300 font-semibold mb-2">
                Max Mint Per User
              </label>
              <input
                type="number"
                required
                value={formData.maxMintPerUser}
                onChange={(e) => setFormData({ ...formData, maxMintPerUser: e.target.value })}
                className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="100"
              />
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <input
              type="checkbox"
              id="gasless"
              checked={formData.gaslessEnabled}
              onChange={(e) => setFormData({ ...formData, gaslessEnabled: e.target.checked })}
              className="w-5 h-5 text-green-500 bg-gray-900 border-gray-700 rounded focus:ring-green-500"
            />
            <label htmlFor="gasless" className="text-gray-300 font-semibold">
              Enable Gasless Minting (Recommended)
            </label>
          </div>

          <div className="bg-gray-900 border border-gray-700 rounded-lg p-4">
            <p className="text-gray-300 text-sm">
              <span className="font-semibold text-white">Connected Wallet:</span> {address}
            </p>
            <p className="text-gray-400 text-xs mt-2">
              This wallet will be the owner of the token contract deployed on Abstract Testnet (Chain ID: 11124)
            </p>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-green-500 text-white px-6 py-4 rounded-lg font-semibold hover:bg-green-600 transition-colors shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Creating Project...' : 'Create Token Project'}
          </button>
        </form>
      )}
    </div>
  );
}
