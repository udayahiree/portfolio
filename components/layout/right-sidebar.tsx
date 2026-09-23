"use client";

import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Search, PenTool } from "lucide-react";
import { Input } from "../ui/input";

export function RightSidebar() {
  return (
    <aside className="hidden lg:flex flex-col w-[350px] h-screen sticky top-0 py-4 pl-8 pr-4">
      {/* Search */}
      <div className="relative mb-6">
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
          <Search className="h-4 w-4 text-neutral-500" />
        </div>
        <Input 
          type="search" 
          placeholder="Search" 
          className="pl-10"
        />
      </div>

      <div className="flex flex-col gap-6 p-5 bg-card text-card-foreground rounded-2xl border border-border/40 shadow-sm">
        <h2 className="font-bold text-xl">You might know me for</h2>
        <div className="flex flex-col gap-3 text-[15px]">
          <div className="flex justify-between items-center">
            <span className="font-semibold text-foreground">React & Next.js</span>
            <span className="text-sm text-muted-foreground">Expert</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="font-semibold text-foreground">UI Engineering</span>
            <span className="text-sm text-muted-foreground">Focus</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="font-semibold text-foreground">Design Systems</span>
            <span className="text-sm text-muted-foreground">Architecture</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-6 mt-6 p-5 bg-card text-card-foreground rounded-2xl border border-border/40 shadow-sm">
        <h2 className="font-bold text-xl">Currently building</h2>
        <div className="flex flex-col gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <span className="font-bold text-primary">P</span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold hover:underline cursor-pointer text-[15px] text-foreground">Portfolio App</span>
              <span className="text-[13px] text-muted-foreground">Social-profile inspired developer portfolio.</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-6 mt-6 p-5 bg-card text-card-foreground rounded-2xl border border-border/40 shadow-sm">
        <h2 className="font-bold text-xl">Design</h2>
        <div className="flex flex-col gap-4">
          <a href="https://figma.com" target="_blank" rel="noreferrer" className="flex items-start gap-3 group">
            <div className="w-10 h-10 rounded-full bg-[#0ACF83]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#0ACF83]/20 transition-colors">
              <PenTool className="w-5 h-5 text-[#0ACF83]" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold group-hover:underline cursor-pointer text-[15px] text-foreground">Figma Design</span>
              <span className="text-[13px] text-muted-foreground">Original UI mockups and design system.</span>
            </div>
          </a>
        </div>
      </div>
      
      {/* Footer links */}
      <nav className="flex flex-wrap gap-x-3 gap-y-1 mt-6 px-4 text-[13px] text-neutral-500">
        <Link href="/about" className="hover:underline">About</Link>
        <Link href="/projects" className="hover:underline">Projects</Link>
        <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:underline">GitHub</a>
        <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:underline">LinkedIn</a>
        <span>© {new Date().getFullYear()} {siteConfig.name}</span>
      </nav>
    </aside>
  );
}
