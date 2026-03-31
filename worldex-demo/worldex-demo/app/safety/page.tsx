'use client'

import React, { useState } from 'react'
import { Header } from '../../components/Header'
import { BottomNav } from '../../components/BottomNav'

export default function SafetyPool() {
  const [stakeAmount, setStakeAmount] = useState('')

  return (
    <div className="min-h-screen bg-[#0e0e0e] pb-24">
      <Header title="Safety Pool" />
      
      <main className="pt-20 px-6 max-w-lg mx-auto space-y-6">
        {/* Hero Stats */}
        <section className="space-y-4">
          <h1 className="font-bold text-4xl tracking-tighter text-white">
            Safety <span className="text-primary italic">Pool</span>
          </h1>
          <p className="text-[#adaaaa] text-sm">
            Institutional-grade protocol insurance for SWLD/LWETH pairs.
          </p>
          
          <div className="flex items-baseline gap-2">
            <span className="font-['Space_Grotesk'] text-xs uppercase tracking-widest text-[#777575]">Pool Health Index</span>
            <span className="text-4xl font-bold text-primary">98.4%</span>
          </div>
        </section>

        {/* Coverage Stats */}
        <section className="grid grid-cols-2 gap-4">
          <div className="col-span-2 p-6 bg-surface-container border border-outline-variant/10 rounded-xl relative overflow-hidden">
            <div className="relative z-10 space-y-4">
              <div className="space-y-1">
                <span className="font-['Space_Grotesk'] text-[10px] uppercase tracking-[0.3em] text-[#777575]">Total Protocol Coverage</span>
                <div className="font-['Space_Grotesk'] text-4xl font-medium">30.00% <span className="text-xl text-[#777575]">MAX</span></div>
              </div>
              <div className="w-full bg-surface-container-lowest h-2 rounded-full overflow-hidden">
                <div className="bg-primary h-full w-[84%] shadow-[0_0_10px_rgba(172,163,255,0.5)]"></div>
              </div>
              <div className="flex justify-between font-['Space_Grotesk'] text-[10px] text-[#777575] uppercase tracking-widest">
                <span>Current: 25.2%</span>
                <span>Available: 4.8%</span>
              </div>
            </div>
          </div>

          <div className="p-5 bg-surface-container-low border border-outline-variant/10 rounded-xl">
            <span className="font-['Space_Grotesk'] text-[10px] uppercase tracking-[0.3em] text-[#777575]">Insurance Rewards</span>
            <div className="mt-2">
              <div className="font-['Space_Grotesk'] text-3xl font-bold text-tertiary">14.2% <span className="text-xs">APR</span></div>
              <p className="text-[10px] font-['Space_Grotesk'] text-[#777575] uppercase">Paid in SWLD</p>
            </div>
          </div>

          <div className="p-5 bg-surface-container-low border border-outline-variant/10 rounded-xl">
            <span className="font-['Space_Grotesk'] text-[10px] uppercase tracking-[0.3em] text-[#777575]">Withdrawal Buffer</span>
            <div className="mt-2">
              <div className="font-['Space_Grotesk'] text-3xl font-bold">10 <span className="text-xl">DAYS</span></div>
              <p className="text-[10px] font-['Space_Grotesk'] text-error uppercase">Mandatory Cooldown</p>
            </div>
          </div>
        </section>

        {/* Staking Interface */}
        <section className="p-6 bg-surface-container rounded-xl border-l-4 border-primary/40">
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-bold text-2xl uppercase tracking-tight">Stake SWLD</h2>
            <span className="material-symbols-outlined text-primary">account_balance_wallet</span>
          </div>

          <div className="space-y-6">
            <div className="space-y-3">
              <div className="flex justify-between items-end px-2">
                <label className="font-['Space_Grotesk'] text-[10px] text-[#777575] uppercase tracking-widest">Input Amount</label>
                <span className="font-['Space_Grotesk'] text-[10px] text-[#777575] uppercase">Balance: 4,205.12 SWLD</span>
              </div>
              <div className="bg-surface-container-lowest p-4 rounded-lg flex items-center justify-between">
                <input
                  type="text"
                  value={stakeAmount}
                  onChange={(e) => setStakeAmount(e.target.value)}
                  placeholder="0.00"
                  className="bg-transparent border-none focus:ring-0 text-3xl font-['Space_Grotesk'] w-full placeholder:text-surface-container-highest"
                />
                <div className="flex items-center gap-2">
                  <button className="font-['Space_Grotesk'] text-[10px] px-2 py-1 bg-surface-container-highest text-primary rounded">MAX</button>
                  <span className="font-['Space_Grotesk'] font-bold text-lg tracking-widest">SWLD</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-surface-container-high rounded-lg flex items-start gap-3">
              <span className="material-symbols-outlined text-tertiary mt-0.5">info</span>
              <p className="text-xs text-[#adaaaa] leading-relaxed">
                Staking into the Safety Pool helps secure the protocol. In the event of a shortfall, up to <span className="text-white font-bold">30%</span> of your stake may be used for recovery.
              </p>
            </div>

            <button className="w-full py-4 ledger-gradient text-[#27009a] font-bold text-sm tracking-widest uppercase rounded-lg shadow-[0_8px_30px_rgba(111,92,244,0.3)]">
              Initialize Insurance Stake
            </button>
          </div>
        </section>

        {/* My Positions */}
        <section className="grid grid-cols-2 gap-4">
          <div className="p-5 bg-surface-container-low border border-outline-variant/10 rounded-xl">
            <span className="font-['Space_Grotesk'] text-[10px] text-[#777575] uppercase tracking-widest block mb-3">Your Staked Assets</span>
            <div className="font-['Space_Grotesk'] text-2xl font-bold">1,250.00 <span className="text-xs text-[#777575]">SWLD</span></div>
            <div className="text-[10px] font-['Space_Grotesk'] text-[#777575] mt-1">≈ $4,210.00 USD</div>
          </div>

          <div className="p-5 bg-surface-container-low border border-outline-variant/10 rounded-xl">
            <span className="font-['Space_Grotesk'] text-[10px] text-[#777575] uppercase tracking-widest block mb-3">Pending Rewards</span>
            <div className="font-['Space_Grotesk'] text-2xl font-bold text-tertiary">42.18 <span className="text-xs text-[#777575]">SWLD</span></div>
            <button className="text-[10px] font-['Space_Grotesk'] text-primary mt-1 hover:underline">Claim Now</button>
          </div>
        </section>

        {/* Active Claims */}
        <section className="p-5 bg-surface-container rounded-xl border border-outline-variant/10">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg uppercase tracking-tight">Active Claims Voting</h3>
            <div className="w-2 h-2 rounded-full bg-error shadow-[0_0_8px_#ff6e84]"></div>
          </div>

          <div className="p-4 bg-surface-container-highest rounded-lg border-l-2 border-error-dim">
            <div className="flex justify-between items-start mb-3">
              <div>
                <p className="font-['Space_Grotesk'] text-[10px] text-error uppercase tracking-widest mb-1">Critical: Claim #084</p>
                <h4 className="font-bold text-sm">LWETH Oracle Discrepancy Recovery</h4>
              </div>
              <span className="font-['Space_Grotesk'] text-[10px] text-[#777575]">2d 14h Left</span>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between text-[10px] font-['Space_Grotesk'] text-[#777575] uppercase">
                <span>Approval Threshold</span>
                <span>64% / 75%</span>
              </div>
              <div className="w-full bg-surface-container-lowest h-1 rounded-full overflow-hidden">
                <div className="bg-error h-full w-[64%]"></div>
              </div>
              <div className="flex gap-2 pt-2">
                <button className="flex-1 py-2 bg-error-container/20 text-error border border-error/20 font-['Space_Grotesk'] text-[10px] font-bold uppercase rounded">Reject</button>
                <button className="flex-1 py-2 bg-primary/20 text-primary border border-primary/20 font-['Space_Grotesk'] text-[10px] font-bold uppercase rounded">Support</button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  )
}
