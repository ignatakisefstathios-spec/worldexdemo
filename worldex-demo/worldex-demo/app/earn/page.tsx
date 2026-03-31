'use client'

import React, { useState } from 'react'
import { Header } from '../../components/Header'
import { BottomNav } from '../../components/BottomNav'

const strategies = [
  {
    name: 'Liquid WLD',
    symbol: 'LWLD',
    apy: '12.4%',
    tvl: '$42.8M',
    lock: 'None',
    risk: 'Low',
    riskColor: 'bg-tertiary',
    type: 'Protocol Core',
    verified: true,
  },
  {
    name: 'Institutional Arbitrage',
    symbol: 'ARB',
    apy: '24.1%',
    tvl: '$18.2M',
    lock: '14D',
    risk: 'High',
    riskColor: 'bg-error',
    type: 'MEV Strategy',
    verified: false,
  },
  {
    name: 'SWLD Stability',
    symbol: 'SWLD',
    apy: '18.5%',
    tvl: '$124.9M',
    lock: '7 Days',
    risk: 'Moderate',
    riskColor: 'bg-tertiary',
    type: 'Stability Layer',
    verified: true,
  },
  {
    name: 'LWETH Node Pool',
    symbol: 'LWETH',
    apy: '8.9%',
    tvl: '$67.1M',
    lock: 'None',
    risk: 'Low',
    riskColor: 'bg-tertiary',
    type: 'Infrastructure',
    verified: true,
  },
]

export default function Earn() {
  const [selectedStrategy, setSelectedStrategy] = useState(strategies[0])

  return (
    <div className="min-h-screen bg-[#0e0e0e] pb-24">
      <Header title="Earn" />
      
      <main className="pt-20 px-6 max-w-lg mx-auto space-y-6">
        {/* Hero */}
        <section className="mb-8">
          <h1 className="font-bold text-4xl tracking-tight mb-2">Refined Yield Hub</h1>
          <p className="text-[#adaaaa] text-sm">Access institutional-grade yield strategies executed on-chain with cryptographic certainty.</p>
        </section>

        {/* Featured Strategy */}
        <section className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/10">
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <span className="font-bold text-primary">{selectedStrategy.symbol}</span>
              </div>
              <div>
                <h2 className="font-bold text-xl">{selectedStrategy.name}</h2>
                <span className="inline-block px-2 py-0.5 bg-primary-container/10 text-primary text-[10px] font-bold uppercase tracking-wider rounded-full">
                  {selectedStrategy.type}
                </span>
              </div>
            </div>
            {selectedStrategy.verified && (
              <div className="flex items-center gap-1 text-tertiary">
                <span className="material-symbols-outlined text-sm">verified</span>
                <span className="text-[10px] font-bold uppercase">World ID</span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-3 gap-4 mb-6">
            <div>
              <p className="font-['Space_Grotesk'] text-[10px] uppercase tracking-widest text-[#777575] mb-1">Projected APY</p>
              <p className="font-['Space_Grotesk'] text-2xl font-bold text-primary">{selectedStrategy.apy}</p>
            </div>
            <div>
              <p className="font-['Space_Grotesk'] text-[10px] uppercase tracking-widest text-[#777575] mb-1">Total TVL</p>
              <p className="font-['Space_Grotesk'] text-2xl font-bold">{selectedStrategy.tvl}</p>
            </div>
            <div>
              <p className="font-['Space_Grotesk'] text-[10px] uppercase tracking-widest text-[#777575] mb-1">Min Lock</p>
              <p className="font-['Space_Grotesk'] text-2xl font-bold">{selectedStrategy.lock}</p>
            </div>
          </div>

          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="font-['Space_Grotesk'] text-[10px] uppercase tracking-widest text-[#777575]">Risk Profile: {selectedStrategy.risk}</span>
            </div>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className={`h-1.5 flex-1 rounded-sm ${
                    i <= (selectedStrategy.risk === 'High' ? 4 : selectedStrategy.risk === 'Moderate' ? 3 : 1)
                      ? selectedStrategy.riskColor
                      : 'bg-surface-container-highest'
                  }`}
                />
              ))}
            </div>
          </div>

          <button className="w-full py-4 bg-primary-container text-on-primary-container rounded-xl font-bold text-sm tracking-widest uppercase">
            Stake {selectedStrategy.symbol}
          </button>
        </section>

        {/* Strategy List */}
        <section className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#777575]">All Strategies</h3>
          
          {strategies.map((strategy) => (
            <button
              key={strategy.symbol}
              onClick={() => setSelectedStrategy(strategy)}
              className={`w-full p-4 rounded-xl border text-left transition-all ${
                selectedStrategy.symbol === strategy.symbol
                  ? 'bg-surface-container border-primary/30'
                  : 'bg-surface-container-low border-outline-variant/10 hover:border-outline-variant/30'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center">
                    <span className="text-xs font-bold">{strategy.symbol}</span>
                  </div>
                  <div>
                    <p className="font-bold text-white">{strategy.name}</p>
                    <p className="text-[10px] text-[#777575] uppercase">{strategy.type}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-['Space_Grotesk'] text-xl font-bold text-primary">{strategy.apy}</p>
                  <p className="text-[10px] text-[#777575]">APY</p>
                </div>
              </div>
            </button>
          ))}
        </section>

        {/* Aggregate Stats */}
        <section className="bg-surface-container-high rounded-2xl p-6 relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="font-bold text-2xl mb-2">Aggregate Protocol Health</h3>
            <p className="text-sm text-[#adaaaa] mb-4">Real-time monitoring of all protocol-wide yield strategies.</p>
            
            <div className="flex gap-8">
              <div>
                <p className="font-['Space_Grotesk'] text-[10px] uppercase tracking-widest text-[#777575] mb-1">Avg Efficiency</p>
                <p className="font-['Space_Grotesk'] text-2xl font-bold">98.4%</p>
              </div>
              <div>
                <p className="font-['Space_Grotesk'] text-[10px] uppercase tracking-widest text-[#777575] mb-1">Protocol Yield Index</p>
                <p className="font-['Space_Grotesk'] text-2xl font-bold">16.2%</p>
              </div>
            </div>
          </div>
          
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl"></div>
        </section>
      </main>

      <BottomNav />
    </div>
  )
}
