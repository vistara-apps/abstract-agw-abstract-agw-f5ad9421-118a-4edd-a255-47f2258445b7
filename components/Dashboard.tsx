'use client';

import { useState } from 'react';
import { CreateProject } from './CreateProject';
import { ProjectList } from './ProjectList';
import { MintInterface } from './MintInterface';

export function Dashboard() {
  const [activeTab, setActiveTab] = useState<'projects' | 'create' | 'mint'>('projects');

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-6">Dashboard</h2>
        
        <div className="flex space-x-4 border-b border-gray-700">
          <button
            onClick={() => setActiveTab('projects')}
            className={`px-6 py-3 font-semibold transition-colors ${
              activeTab === 'projects'
                ? 'text-green-500 border-b-2 border-green-500'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            My Projects
          </button>
          <button
            onClick={() => setActiveTab('create')}
            className={`px-6 py-3 font-semibold transition-colors ${
              activeTab === 'create'
                ? 'text-green-500 border-b-2 border-green-500'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Create Token
          </button>
          <button
            onClick={() => setActiveTab('mint')}
            className={`px-6 py-3 font-semibold transition-colors ${
              activeTab === 'mint'
                ? 'text-green-500 border-b-2 border-green-500'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Mint Tokens
          </button>
        </div>
      </div>

      <div className="mt-8">
        {activeTab === 'projects' && <ProjectList />}
        {activeTab === 'create' && <CreateProject />}
        {activeTab === 'mint' && <MintInterface />}
      </div>
    </div>
  );
}
