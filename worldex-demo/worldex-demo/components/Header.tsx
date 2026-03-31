'use client'

import React from 'react'

interface HeaderProps {
  title?: string
  showWallet?: boolean
}

export function Header({ title = "Worldex", showWallet = true }: HeaderProps) {
  return (
    <header className="fixed top-0 w-full z-50 bg-[#0e0e0e]/80 backdrop-blur-xl border-b border-white/5">
      <div className="flex items-center justify-between px-6 h-16 max-w-lg mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center overflow-hidden">
            <span className="material-symbols-outlined text-[#27009a] text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
              verified_user
            </span>
          </div>
          <h1 className="text-xl font-bold tracking-tighter text-white">{title}</h1>
        </div>
        
        {showWallet && (
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 px-3 py-1.5 bg-surface-container-high rounded-full border border-primary/20">
              <span className="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
                verified
              </span>
              <span className="font-['Space_Grotesk'] text-[10px] font-bold text-primary uppercase tracking-wider hidden sm:block">
                Verified
              </span>
            </div>
            <button className="material-symbols-outlined text-primary">
              account_balance_wallet
            </button>
          </div>
        )}
      </div>
    </header>
  )
}
