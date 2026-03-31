'use client'

import React from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'

const navItems = [
  { path: '/', label: 'Dashboard', icon: 'grid_view' },
  { path: '/earn/', label: 'Earn', icon: 'payments' },
  { path: '/swap/', label: 'Swap', icon: 'swap_horiz' },
  { path: '/safety/', label: 'Safety', icon: 'shield' },
  { path: '/wallet/', label: 'Wallet', icon: 'account_balance_wallet' },
]

export function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#0e0e0e]/90 backdrop-blur-xl border-t border-white/5 rounded-t-[20px]">
      <div className="flex justify-around items-center px-2 pb-6 pt-3 max-w-lg mx-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.path
          return (
            <Link
              key={item.path}
              href={item.path}
              className={`flex flex-col items-center justify-center px-3 py-1 rounded-xl transition-all ${
                isActive
                  ? 'text-[#aca3ff] bg-[#aca3ff]/10'
                  : 'text-[#adaaaa] hover:text-white'
              }`}
            >
              <span 
                className="material-symbols-outlined text-2xl"
                style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
              >
                {item.icon}
              </span>
              <span className="font-['Space_Grotesk'] text-[10px] font-bold uppercase tracking-widest mt-1">
                {item.label}
              </span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
