'use client'

import React, { useState } from 'react'
import { Header } from '../../components/Header'
import { BottomNav } from '../../components/BottomNav'

export default function Swap() {
  const [fromAmount, setFromAmount] = useState('1,200.00')
  const [toAmount, setToAmount] = useState('4,115.82')
  const [activeTab, setActiveTab] = useState('swap')

  return (
    <div className="min-h-screen bg-[#0e0e0e] pb-24">
      <Header title="Swap" />
      
      <main className="pt-20 px-6 max-w-lg mx-auto">
        {/* Tab Navigation */}
        <nav className="flex justify-center mb-8">
          <div className="bg-surface-container-low p-1.5 rounded-2xl flex items-center gap-1">
            {['swap', 'liquidity'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-8 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                  activeTab === tab
                    ? 'bg-surface-container text-white shadow-xl'
                    : 'text-[#777575] hover:text-on-surface'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </nav>

        {/* Swap Interface */}
        <section className="space-y-4">
          {/* From Token */}
          <div className="bg-surface-container rounded-3xl p-6 shadow-2xl relative">
            <div className="flex justify-between items-center mb-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#777575]">Sell</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#777575]">Balance: 1.24 WLD</span>
            </div>
            
            <div className="flex justify-between items-center">
              <input
                type="text"
                value={fromAmount}
                onChange={(e) => setFromAmount(e.target.value)}
                className="bg-transparent border-none p-0 text-3xl font-bold text-white focus:ring-0 w-2/3"
              />
              <button className="flex items-center gap-2 bg-surface-container-lowest px-4 py-2 rounded-2xl">
                <div className="w-6 h-6 rounded-full bg-[#aca3ff] flex items-center justify-center">
                  <span className="text-xs font-bold text-[#0e0e0e]">W</span>
                </div>
                <span className="font-bold text-sm">WLD</span>
                <span className="material-symbols-outlined text-xs">expand_more</span>
              </button>
            </div>
            
            <div className="mt-2">
              <span className="text-xs text-[#777575] font-medium">$4,120.45</span>
            </div>
          </div>

          {/* Swap Switcher */}
          <div className="flex justify-center -my-5 relative z-10">
            <button className="bg-surface-container-high p-3 rounded-2xl shadow-xl border-4 border-[#0e0e0e] hover:scale-105 transition-transform">
              <span className="material-symbols-outlined text-primary text-2xl">swap_vert</span>
            </button>
          </div>

          {/* To Token */}
          <div className="bg-surface-container rounded-3xl p-6 shadow-2xl">
            <div className="flex justify-between items-center mb-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#777575]">Buy</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#777575]">Balance: 0.00 USDC</span>
            </div>
            
            <div className="flex justify-between items-center">
              <input
                type="text"
                value={toAmount}
                onChange={(e) => setToAmount(e.target.value)}
                className="bg-transparent border-none p-0 text-3xl font-bold text-white focus:ring-0 w-2/3"
              />
              <button className="flex items-center gap-2 bg-primary-container px-4 py-2 rounded-2xl">
                <div className="w-6 h-6 rounded-full bg-[#2775CA] flex items-center justify-center">
                  <span className="text-xs font-bold text-white">U</span>
                </div>
                <span className="font-bold text-sm text-white">USDC</span>
                <span className="material-symbols-outlined text-xs text-white">expand_more</span>
              </button>
            </div>
            
            <div className="mt-2 flex justify-between">
              <span className="text-xs text-[#777575] font-medium">$4,115.82</span>
              <span className="text-xs text-[#45e26f] font-bold">(-0.11%)</span>
            </div>
          </div>

          {/* Rates & Gas */}
          <div className="bg-surface-container-low rounded-2xl p-4 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#777575]">Exchange Rate</span>
              <span className="text-xs font-semibold">1 WLD = 3.429 USDC</span>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#777575]">Network Fee</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[14px] text-[#45e26f]">local_gas_station</span>
                <span className="text-xs font-semibold text-[#45e26f]">$2.45</span>
              </div>
            </div>
          </div>

          {/* Settings */}
          <div className="px-2 flex items-center justify-between text-[#777575]">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <span className="text-[10px] font-bold uppercase tracking-wider">Slippage</span>
                <span className="text-[10px] font-bold text-primary">0.5%</span>
              </div>
            </div>
            <button className="material-symbols-outlined text-lg">settings</button>
          </div>

          {/* Main CTA */}
          <button className="w-full py-5 rounded-[1.5rem] ledger-gradient text-[#27009a] font-bold text-lg shadow-[0_10px_30px_rgba(107,88,240,0.3)]">
            Swap WLD
          </button>
        </section>

        {/* Liquidity Pools */}
        <section className="mt-12">
          <div className="bg-surface-container rounded-3xl p-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#777575] mb-6">Trending Liquidity Pools</h3>
            
            <div className="space-y-4">
              {[
                { pair: 'WLD / ETH', apr: '24.5%', icons: ['W', 'E'] },
                { pair: 'USDC / WLD', apr: '12.8%', icons: ['U', 'W'] },
              ].map((pool) => (
                <div key={pool.pair} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                      {pool.icons.map((icon, i) => (
                        <div
                          key={i}
                          className={`w-8 h-8 rounded-full border-2 border-surface flex items-center justify-center ${
                            i === 0 ? 'bg-[#aca3ff]' : 'bg-[#b290fe]'
                          }`}
                        >
                          <span className="text-xs font-bold text-[#0e0e0e]">{icon}</span>
                        </div>
                      ))}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">{pool.pair}</p>
                      <p className="text-[10px] font-bold text-[#45e26f] uppercase">{pool.apr} APR</p>
                    </div>
                  </div>
                  
                  <button className="px-4 py-1.5 rounded-xl bg-surface-container-high text-xs font-bold hover:bg-primary-container transition-colors">
                    Add
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Transaction Transparency */}
        <section className="mt-6 bg-surface-container-lowest rounded-3xl p-6 border border-primary/20">
          <div className="flex items-center gap-2 mb-4">
            <span className="material-symbols-outlined text-primary">shield</span>
            <h4 className="text-sm font-bold">Transaction Transparency</h4>
          </div>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="text-[#777575]">Protocol Fee (0.05%)</span>
              <span className="font-medium">$2.06</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-[#777575]">Liquidity Provider Fee</span>
              <span className="font-medium">$1.23</span>
            </div>
            <div className="pt-3 border-t border-outline-variant/20 flex justify-between items-center">
              <span className="text-sm font-bold">Total Estimated Cost</span>
              <span className="text-sm font-bold text-primary">$3.29</span>
            </div>
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  )
}
