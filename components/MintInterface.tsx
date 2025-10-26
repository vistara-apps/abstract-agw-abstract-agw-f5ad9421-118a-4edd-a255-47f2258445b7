'use client';

import { useState } from 'react';
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { parseEther } from 'viem';
import { 
  SparklesIcon, 
  CreditCardIcon,
  CheckCircleIcon,
  XCircleIcon 
} from '@heroicons/react/24/outline';

export function MintInterface() {
  const { address } = useAccount();
  const [amount, setAmount] = useState('1');
  const [paymentMethod, setPaymentMethod] = useState<'crypto' | 'fiat'>('crypto');
  const [isProcessing, setIsProcessing] = useState(false);

  const { data: hash, writeContract, isPending, isError, error } = useWriteContract();
  
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  // Mock token contract address - replace with actual deployed contract
  const TOKEN_CONTRACT = '0x0000000000000000000000000000000000000000';
  const MINT_PRICE = '0.01';

  const handleMint = async () => {
    if (paymentMethod === 'crypto') {
      try {
        // This is a simplified example - actual implementation would use your token contract ABI
        writeContract({
          address: TOKEN_CONTRACT as `0x${string}`,
          abi: [
            {
              name: 'mint',
              type: 'function',
              stateMutability: 'payable',
              inputs: [{ name: 'amount', type: 'uint256' }],
              outputs: [],
            },
          ],
          functionName: 'mint',
          args: [BigInt(amount)],
          value: parseEther((parseFloat(MINT_PRICE) * parseFloat(amount)).toString()),
        });
      } catch (err) {
        console.error('Mint error:', err);
      }
    } else {
      // Fiat payment flow with x402
      setIsProcessing(true);
      await new Promise(resolve => setTimeout(resolve, 3000));
      setIsProcessing(false);
      alert('Fiat payment integration coming soon with x402!');
    }
  };

  const totalCost = (parseFloat(MINT_PRICE) * parseFloat(amount)).toFixed(4);

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-gray-800 rounded-lg p-8 border border-gray-700">
        <div className="flex items-center space-x-3 mb-6">
          <SparklesIcon className="h-8 w-8 text-green-500" />
          <h3 className="text-2xl font-bold text-white">Mint Tokens</h3>
        </div>

        <div className="space-y-6">
          {/* Token Selection - Mock */}
          <div>
            <label className="block text-gray-300 font-semibold mb-2">
              Select Token Project
            </label>
            <select className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-green-500">
              <option>Genesis Collection (GEN)</option>
              <option>Community Token (COMM)</option>
            </select>
          </div>

          {/* Amount Input */}
          <div>
            <label className="block text-gray-300 font-semibold mb-2">
              Amount to Mint
            </label>
            <input
              type="number"
              min="1"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="1"
            />
          </div>

          {/* Payment Method */}
          <div>
            <label className="block text-gray-300 font-semibold mb-3">
              Payment Method
            </label>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setPaymentMethod('crypto')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  paymentMethod === 'crypto'
                    ? 'border-green-500 bg-green-500 bg-opacity-10'
                    : 'border-gray-700 bg-gray-900 hover:border-gray-600'
                }`}
              >
                <SparklesIcon className="h-8 w-8 text-green-500 mx-auto mb-2" />
                <p className="text-white font-semibold">Crypto (Gasless)</p>
                <p className="text-gray-400 text-xs mt-1">No gas fees</p>
              </button>

              <button
                onClick={() => setPaymentMethod('fiat')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  paymentMethod === 'fiat'
                    ? 'border-blue-500 bg-blue-500 bg-opacity-10'
                    : 'border-gray-700 bg-gray-900 hover:border-gray-600'
                }`}
              >
                <CreditCardIcon className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                <p className="text-white font-semibold">Credit Card</p>
                <p className="text-gray-400 text-xs mt-1">via x402</p>
              </button>
            </div>
          </div>

          {/* Cost Summary */}
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Price per token:</span>
              <span className="text-white font-semibold">{MINT_PRICE} ETH</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Amount:</span>
              <span className="text-white font-semibold">{amount}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Gas fees:</span>
              <span className="text-green-500 font-semibold">FREE (Gasless)</span>
            </div>
            <div className="border-t border-gray-700 pt-2 mt-2">
              <div className="flex justify-between">
                <span className="text-white font-semibold">Total:</span>
                <span className="text-white font-bold text-lg">{totalCost} ETH</span>
              </div>
            </div>
          </div>

          {/* Transaction Status */}
          {isPending && (
            <div className="bg-blue-500 bg-opacity-10 border border-blue-500 rounded-lg p-4 flex items-center space-x-3">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-500"></div>
              <p className="text-blue-500 font-semibold">Preparing transaction...</p>
            </div>
          )}

          {isConfirming && (
            <div className="bg-blue-500 bg-opacity-10 border border-blue-500 rounded-lg p-4 flex items-center space-x-3">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-500"></div>
              <p className="text-blue-500 font-semibold">Confirming transaction...</p>
            </div>
          )}

          {isSuccess && (
            <div className="bg-green-500 bg-opacity-10 border border-green-500 rounded-lg p-4 flex items-center space-x-3">
              <CheckCircleIcon className="h-6 w-6 text-green-500" />
              <div className="flex-1">
                <p className="text-green-500 font-semibold">Tokens minted successfully! 🎉</p>
                <a
                  href={`https://explorer.testnet.abs.xyz/tx/${hash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 text-sm hover:underline"
                >
                  View on Abstract Explorer →
                </a>
              </div>
            </div>
          )}

          {isError && (
            <div className="bg-red-500 bg-opacity-10 border border-red-500 rounded-lg p-4 flex items-center space-x-3">
              <XCircleIcon className="h-6 w-6 text-red-500" />
              <div className="flex-1">
                <p className="text-red-500 font-semibold">Transaction failed</p>
                <p className="text-gray-400 text-sm">{error?.message}</p>
              </div>
            </div>
          )}

          {/* Mint Button */}
          <button
            onClick={handleMint}
            disabled={isPending || isConfirming || isProcessing || !address}
            className="w-full bg-green-500 text-white px-6 py-4 rounded-lg font-semibold hover:bg-green-600 transition-colors shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            {isPending || isConfirming || isProcessing ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Processing...</span>
              </>
            ) : (
              <>
                <SparklesIcon className="h-5 w-5" />
                <span>Mint {amount} Token{parseInt(amount) > 1 ? 's' : ''}</span>
              </>
            )}
          </button>

          {!address && (
            <p className="text-gray-400 text-sm text-center">
              Please connect your wallet to mint tokens
            </p>
          )}

          <div className="bg-gray-900 border border-gray-700 rounded-lg p-4">
            <p className="text-gray-400 text-xs">
              <span className="font-semibold text-white">Network:</span> Abstract Testnet (Chain ID: 11124)
            </p>
            <p className="text-gray-400 text-xs mt-1">
              <span className="font-semibold text-white">Your Wallet:</span> {address}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
