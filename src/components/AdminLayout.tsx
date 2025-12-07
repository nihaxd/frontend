"use client"

import { Plane, LogOut, LayoutDashboard, MapPin, Settings } from "lucide-react"

interface AdminLayoutProps {
  children: React.ReactNode
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="w-64 bg-[#5E2B45] text-[#FFFAFA] flex flex-col">
        <div className="p-6 border-b border-[#4A2236]">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#7A3E5C] rounded-lg">
              <Plane className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Flight Admin</h1>
              <p className="text-xs text-[#C9A7B7]">Route Management</p>
            </div>
          </div>
        </div>
        
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            <li>
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-[#7A3E5C] hover:bg-[#8B5A70] transition-colors">
                <LayoutDashboard className="w-5 h-5" />
                <span className="font-medium">Dashboard</span>
              </button>
            </li>
            <li>
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-[#7A3E5C] transition-colors">
                <MapPin className="w-5 h-5" />
                <span className="font-medium">Flight Routes</span>
              </button>
            </li>
            <li>
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-[#7A3E5C] transition-colors">
                <Settings className="w-5 h-5" />
                <span className="font-medium">Settings</span>
              </button>
            </li>
          </ul>
        </nav>
        
        <div className="p-4 border-t border-[#4A2236]">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-[#7A3E5C] transition-colors">
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>
      
      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>
    </div>
  )
}