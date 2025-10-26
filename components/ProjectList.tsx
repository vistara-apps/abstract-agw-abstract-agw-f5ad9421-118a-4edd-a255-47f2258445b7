'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { 
  RocketLaunchIcon, 
  ChartBarIcon, 
  Cog6ToothIcon,
  ArrowTopRightOnSquareIcon 
} from '@heroicons/react/24/outline';

interface Project {
  id: string;
  name: string;
  tokenSymbol: string;
  totalSupply: string;
  mintPrice: string;
  minted: string;
  status: 'active' | 'paused' | 'completed';
}

export function ProjectList() {
  const { address } = useAccount();
  
  // Mock data - in production, fetch from backend/blockchain
  const [projects] = useState<Project[]>([
    {
      id: '1',
      name: 'Genesis Collection',
      tokenSymbol: 'GEN',
      totalSupply: '10000',
      mintPrice: '0.01',
      minted: '3456',
      status: 'active'
    },
    {
      id: '2',
      name: 'Community Token',
      tokenSymbol: 'COMM',
      totalSupply: '1000000',
      mintPrice: '0.005',
      minted: '125000',
      status: 'active'
    }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-500';
      case 'paused':
        return 'bg-blue-500';
      case 'completed':
        return 'bg-gray-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-bold text-white">Your Token Projects</h3>
        <p className="text-gray-400">
          Wallet: {address?.slice(0, 6)}...{address?.slice(-4)}
        </p>
      </div>

      {projects.length === 0 ? (
        <div className="bg-gray-800 rounded-lg p-12 text-center border border-gray-700">
          <RocketLaunchIcon className="h-16 w-16 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400 text-lg">
            No projects yet. Create your first token project to get started!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-green-500 transition-colors"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="text-xl font-bold text-white mb-1">
                    {project.name}
                  </h4>
                  <p className="text-gray-400">${project.tokenSymbol}</p>
                </div>
                <span className={`${getStatusColor(project.status)} text-white text-xs px-3 py-1 rounded-full font-semibold`}>
                  {project.status}
                </span>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Total Supply:</span>
                  <span className="text-white font-semibold">
                    {parseInt(project.totalSupply).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Minted:</span>
                  <span className="text-white font-semibold">
                    {parseInt(project.minted).toLocaleString()} ({((parseInt(project.minted) / parseInt(project.totalSupply)) * 100).toFixed(1)}%)
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Mint Price:</span>
                  <span className="text-white font-semibold">{project.mintPrice} ETH</span>
                </div>
              </div>

              <div className="w-full bg-gray-700 rounded-full h-2 mb-6">
                <div
                  className="bg-green-500 h-2 rounded-full"
                  style={{ width: `${(parseInt(project.minted) / parseInt(project.totalSupply)) * 100}%` }}
                />
              </div>

              <div className="flex space-x-3">
                <button className="flex-1 bg-gray-700 text-white px-4 py-2 rounded-lg font-semibold hover:bg-gray-600 transition-colors flex items-center justify-center space-x-2">
                  <ChartBarIcon className="h-5 w-5" />
                  <span>Analytics</span>
                </button>
                <button className="flex-1 bg-gray-700 text-white px-4 py-2 rounded-lg font-semibold hover:bg-gray-600 transition-colors flex items-center justify-center space-x-2">
                  <Cog6ToothIcon className="h-5 w-5" />
                  <span>Settings</span>
                </button>
                <a
                  href={`https://explorer.testnet.abs.xyz/address/${address}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-600 transition-colors flex items-center justify-center"
                >
                  <ArrowTopRightOnSquareIcon className="h-5 w-5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
