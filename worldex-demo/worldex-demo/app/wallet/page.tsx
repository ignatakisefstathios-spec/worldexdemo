'use client'

import React, { useState } from 'react'
import { Header } from '../../components/Header'
import { BottomNav } from '../../components/BottomNav'

export default function Wallet() {
  const [activeTab, setActiveTab] = useState('assets')

  const transactions = [
    { type: 'Received WDX', amount: '+1,200.00', date: 'Oct 24, 2023', status: 'Success', icon: 'call_received', color: 'text-[#45e26f]' },
    { type: 'Swap WDX to ETH', amount: '-450.00', date: 'Oct 22, 2023', status: 'Success', icon: 'swap_horiz', color: 'text-primary' },
    { type: 'Sent WDX', amount: '-2,000.00', date: 'Oct 18, 2023', status: 'Success', icon: 'call_made', color: 'text-white' },
    { type: 'Staked LWLD', amount: '+450.00', date: 'Oct 15, 2023', status: 'Success', icon: 'savings', color: 'text-[#45e26f]' },
  ]

  return (
    <div className="min-h-screen bg-[#0e0e0e] pb-24">
      <Header title="Wallet" />
      
      <main className="pt-20 px-6 max-w-lg mx-auto space-y-6">
        {/* Total Balance */}
        <section className="space-y-4">
          <p className="text-[0.6875rem] font-bold uppercase tracking-wider text-[#777575]">Total Assets</p>
          
          <div className="flex flex-col">
            <h1 className="text-[3.5rem] font-bold leading-tight tracking-tight">
              12,450.82 <span className="text-primary">WDX</span>
            </h1>
            
            <div className="flex items-center gap-2 mt-2">
              <span className="bg-[#03bf51]/20 text-[#45e26f] px-3 py-1 rounded-full text-[0.6875rem] font-bold">
                +$452.20 (4.2%)
              </span>
              <span className="text-[#777575] text-sm">≈ $3,112.70 USD</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button className="flex-1 py-3 rounded-xl bg-primary-container text-white font-semibold">
              Send
            </button>
            <button className="flex-1 py-3 rounded-xl bg-surface-container-high border border-outline-variant/15 font-semibold">
              Receive
            </button>
          </div>
        </section>

        {/* Rewards Center */}
        <section className="bg-surface-container rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-primary-container/10 blur-[80px] -mr-20 -mt-20"></div>
          
          <div className="relative z-10">
            <p className="text-[0.6875rem] font-bold uppercase tracking-wider text-[#777575] mb-4">Rewards Center</p>
            
            <h2 className="text-2xl font-semibold">450.00 WDX</h2>
            <p className="text-[#adaaaa] text-sm mt-1">Unclaimed ecosystem rewards</p>

            <div className="flex gap-4 mt-6">
              <button className="px-6 py-2 rounded-xl ledger-gradient text-[#27009a] font-bold text-sm">
                Claim Now
              </button>
              <button className="text-primary text-sm font-semibold flex items-center gap-2">
                View Breakdown
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          </div>
        </section>

        {/* World ID Status */}
        <section className="bg-surface-container-high rounded-2xl p-6 border border-outline-variant/10">
          <p className="text-[0.6875rem] font-bold uppercase tracking-wider text-[#777575] mb-6">Identity Status</p>
          
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-full bg-[#03bf51] flex items-center justify-center">
              <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>
                verified
              </span>
            </div>
            <div>
              <p className="font-semibold">World ID Linked</p>
              <p className="text-[#45e26f] text-xs font-bold uppercase tracking-wider">Verified human</p>
            </div>
          </div>
          
          <p className="text-[#adaaaa] text-xs leading-relaxed">
            Verification unlocks premium staking rates and gasless transactions on Worldex.
          </p>
        </section>

        {/* Tabs */}
        <section className="space-y-4">
          <div className="flex bg-surface-container-low p-1 rounded-xl">
            {['assets', 'transactions'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${
                  activeTab === tab
                    ? 'bg-surface-container text-white'
                    : 'text-[#777575]'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {activeTab === 'assets' ? (
            <div className="space-y-3">
              {[
                { name: 'WDX', balance: '12,450.82', value: '$3,112.70', change: '+4.2%' },
                { name: 'SWLD', balance: '2,150.00', value: '$2,300.50', change: '+0.1%' },
                { name: 'ETH', balance: '0.45', value: '$1,800.00', change: '-0.8%' },
              ].map((asset) => (
                <div key={asset.name} className="p-4 bg-surface-container-low rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center">
                      <span className="text-xs font-bold text-[#27009a]">{asset.name[0]}</span>
                    </div>
                    <div>
                      <p className="font-bold">{asset.name}</p>
                      <p className="text-[10px] text-[#777575]">{asset.balance}</p>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <p className="font-bold">{asset.value}</p>
                    <p className={`text-[10px] ${asset.change.startsWith('+') ? 'text-[#45e26f]' : 'text-error'}`}>
                      {asset.change}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {transactions.map((tx, i) => (
                <div key={i} className="p-4 bg-surface-container-low rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center">
                      <span className={`material-symbols-outlined ${tx.color}`}>{tx.icon}</span>
                    </div>
                    <div>
                      <p className="font-medium">{tx.type}</p>
                      <p className="text-[10px] text-[#777575]">{tx.date}</p>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <p className={`font-bold ${tx.color}`}>{tx.amount} WDX</p>
                    <p className="text-[10px] text-[#777575]">{tx.status}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Settings */}
        <section className="space-y-4">
          <h3 className="text-lg font-semibold">Security & Preferences</h3>
          
          
          {[
            { icon: 'shield', title: 'Two-Factor Auth', subtitle: 'Enabled via Authenticator' },
            { icon: 'notifications', title: 'Push Notifications', subtitle: 'Transactions & Price Alerts' },
            { icon: 'lock', title: 'Privacy Settings', subtitle: 'Manage data visibility' },
          ].map((setting) => (
            <button key={setting.title} className="w-full p-4 bg-surface-container-high rounded-xl flex items-center justify-between hover:bg-surface-container-highest transition-colors">
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-[#777575]">{setting.icon}</span>
                <div className="text-left">
                  <p className="font-medium">{setting.title}</p>
                  <p className="text-[10px] text-[#777575]">{setting.subtitle}</p>
                </div>
              </div>
              <span className="material-symbols-outlined text-[#777575]">chevron_right</span>
            </button>
          ))}
        </section>

        {/* Sovereign Archive Link */}
        <section className="bg-gradient-to-br from-primary/10 to-primary-dim/10 rounded-2xl p-5 border border-primary/20">
          <div className="flex items-center gap-3 mb-3">
            <span className="material-symbols-outlined text-primary">description</span>
            <h4 className="font-bold">Sovereign Archive</h4>
          </div>
          
          <p className="text-sm text-[#adaaaa] mb-3">
            Access your verified transaction history and governance records.
          </p>
          
          <button className="text-primary text-xs font-bold uppercase tracking-wider">
            View Archive →
          </button>
        </section>
      </main>

      <BottomNav />
    </div>
  )
}
