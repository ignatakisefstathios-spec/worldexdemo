'use client'

import React from 'react'
import { Header } from '../components/Header'
import { BottomNav } from '../components/BottomNav'

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#0e0e0e] pb-24">
      <Header />
      
      <main className="pt-20 px-6 max-w-lg mx-auto space-y-6">
        {/* Portfolio Value */}
        <section className="space-y-2">
          <p className="text-[0.6875rem] font-bold uppercase tracking-[0.05em] text-[#777575]">
            Total Portfolio Value
          </p>
          <div className="flex items-baseline gap-2">
            <h2 className="text-[3rem] font-bold leading-none tracking-tight text-white">
              $42,910.45
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <span className="bg-[#03bf51]/20 text-[#45e26f] px-3 py-1 rounded-full text-[0.6875rem] font-bold">
              +12.4%
            </span>
            <span className="text-[#aca3ff] font-medium">6,842.20 WLD</span>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="flex gap-3">
          <button className="flex-1 py-4 rounded-xl ledger-gradient text-[#27009a] font-bold text-sm tracking-tight flex items-center justify-center gap-2">
            <span className="material-symbols-outlined">swap_horiz</span>
            Swap
          </button>
          <button className="flex-1 py-4 rounded-xl bg-surface-container-high border border-outline-variant/15 text-white font-bold text-sm">
            <span className="material-symbols-outlined mr-1">account_balance</span>
            Stake
          </button>
        </section>

        {/* Asset Breakdown */}
        <section className="bg-surface-container-low rounded-2xl p-5 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold text-white">Asset Breakdown</h3>
            <span className="material-symbols-outlined text-[#777575]">more_horiz</span>
          </div>
          
          {[
            { name: 'Worldcoin', symbol: 'WLD', balance: '28,450.00', change: '+4.2%', color: 'bg-[#aca3ff]' },
            { name: 'Ethereum', symbol: 'ETH', balance: '12,120.45', change: '-0.8%', color: 'bg-[#b290fe]' },
            { name: 'USDC', symbol: 'USDC', balance: '2,340.00', change: '0.0%', color: 'bg-[#ff9eca]' },
          ].map((asset) => (
            <div key={asset.symbol} className="flex items-center justify-between p-4 rounded-xl bg-surface-container-lowest">
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full ${asset.color} flex items-center justify-center`}>
                  <span className="text-xs font-bold text-[#0e0e0e]">{asset.symbol[0]}</span>
                </div>
                <div>
                  <p className="font-bold text-white">{asset.name}</p>
                  <p className="text-[0.6875rem] font-bold uppercase tracking-wider text-[#777575]">{asset.symbol}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-white">${asset.balance}</p>
                <p className={`text-[0.6875rem] font-bold ${asset.change.startsWith('+') ? 'text-[#45e26f]' : asset.change.startsWith('-') ? 'text-[#ff6e84]' : 'text-[#777575]'}`}>
                  {asset.change}
                </p>
              </div>
            </div>
          ))}
        </section>

        {/* Active Yield */}
        <section className="bg-surface-container-high rounded-2xl p-5 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <span className="material-symbols-outlined text-8xl">trending_up</span>
          </div>
          
          <div className="relative z-10 space-y-4">
            <h3 className="text-lg font-semibold text-white">Active Yield</h3>
            <div className="space-y-1">
              <p className="text-3xl font-bold text-[#45e26f] tracking-tighter">14.2% APR</p>
              <p className="text-[0.6875rem] font-bold uppercase tracking-wider text-[#777575]">Liquid Staking Active</p>
            </div>
            
            <div className="pt-4 border-t border-outline-variant/10">
              <div className="flex justify-between items-center text-sm">
                <span className="text-[#adaaaa]">Staked Principal</span>
                <span className="text-white font-medium">$12,000.00</span>
              </div>
            </div>
          </div>
        </section>

        {/* Pending Rewards */}
        <section className="bg-surface-container-low rounded-2xl p-5 border border-primary/10">
          <div className="flex items-center gap-2 mb-4">
            <span className="material-symbols-outlined text-primary">pending_actions</span>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#777575]">Pending Rewards</h3>
          </div>
          
          <div className="flex justify-between items-end">
            <div>
              <p className="text-2xl font-bold text-white">12.45 WLD</p>
              <p className="text-xs text-[#adaaaa]">≈ $52.12 USD</p>
            </div>
            <button className="px-4 py-2 rounded-lg bg-surface-container-highest text-primary text-xs font-bold">
              Claim
            </button>
          </div>
        </section>

        {/* Mini Chart */}
        <section className="bg-surface-container-low rounded-2xl p-5">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#777575]">Performance</h3>
            <div className="flex bg-surface-container-lowest p-1 rounded-lg">
              {['1D', '1W', '1M'].map((period) => (
                <button
                  key={period}
                  className={`px-3 py-1 text-[10px] font-bold uppercase rounded ${
                    period === '1D' ? 'bg-surface-container-high text-white' : 'text-[#777575]'
                  }`}
                >
                  {period}
                </button>
              ))}
            </div>
          </div>
          
          <div className="h-32 flex items-end gap-1">
            {[40, 55, 45, 70, 60, 85, 75, 90, 100, 80, 85, 95].map((height, i) => (
              <div
                key={i}
                className="flex-1 bg-primary/20 hover:bg-primary transition-all rounded-t"
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
        </section>

        {/* SWLD Promo */}
        <section className="bg-gradient-to-br from-primary/20 to-primary-dim/20 rounded-2xl p-5 border border-primary/20">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-lg font-bold text-white mb-1">Mint SWLD</h3>
              <p className="text-sm text-[#adaaaa] mb-3">Euro-pegged stablecoin. 150%+ collateralized.</p>
              <button className="px-4 py-2 rounded-lg ledger-gradient text-[#27009a] text-xs font-bold">
                Open Transmuter →
              </button>
            </div>
            <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
              <span className="text-xl font-bold text-[#27009a]">€</span>
            </div>
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  )
}
