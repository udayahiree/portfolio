"use client";

import { useState } from "react";
import { siteConfig } from "@/config/site";
import { MessageSquare, Repeat2, Heart, ChartBar, Share, MoreHorizontal, BadgeCheck, MessageCircle, BarChart2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PostProps {
  content: React.ReactNode;
  timeAgo: string;
  isPinned?: boolean;
  replies?: number;
  reposts?: number;
  likes?: number;
  views?: string;
  image?: string;
}

export function Post({
  content,
  timeAgo,
  isPinned,
  replies = 0,
  reposts = 0,
  likes = 0,
  views = "0",
  image,
}: PostProps) {
  const [hasLiked, setHasLiked] = useState(false);
  const [hasReposted, setHasReposted] = useState(false);
  
  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    setHasLiked(!hasLiked);
  };
  
  const handleRepost = (e: React.MouseEvent) => {
    e.stopPropagation();
    setHasReposted(!hasReposted);
  };
  return (
    <article className="flex flex-col border-b border-border/40 p-4 hover:bg-muted/50 transition-colors cursor-pointer">
      {timeAgo === "Pinned" && (
        <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground mb-2 ml-10">
          <span className="rotate-45">📌</span> Pinned
        </div>
      )}
      
      <div className="flex gap-3">
        <div className="flex-shrink-0">
          <img src={siteConfig.profile.src} alt={siteConfig.name} className="w-10 h-10 rounded-full" />
        </div>
        
        <div className="flex flex-col w-full min-w-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 text-[15px] truncate">
              <span className="font-bold hover:underline">{siteConfig.name}</span>
              <BadgeCheck className="w-4 h-4 text-blue-500" />
              <span className="text-muted-foreground hidden sm:inline">@uday_engineer</span>
              <span className="text-muted-foreground">·</span>
              <span className="text-muted-foreground hover:underline">{timeAgo}</span>
            </div>
            <Button variant="ghost" size="icon" className="text-muted-foreground">
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="text-[15px] leading-normal whitespace-pre-wrap mt-1">
            {content}
          </div>
          
          {image && (
            <div className="mt-3 rounded-2xl border border-border/40 overflow-hidden">
              <img src={image} alt="Post attachment" className="w-full object-cover" />
            </div>
          )}
          
          <div className="flex items-center justify-between mt-3 text-muted-foreground max-w-md">
            <div className="flex items-center gap-2 hover:text-blue-500 transition-colors group">
              <div className="p-2 rounded-full group-hover:bg-blue-500/10 transition-colors">
                <MessageCircle className="w-[18px] h-[18px]" />
              </div>
              <span className="text-[13px]">{replies}</span>
            </div>
            
            <button 
              onClick={handleRepost}
              className={`flex items-center gap-2 transition-colors group ${hasReposted ? 'text-green-500' : 'hover:text-green-500'}`}
            >
              <div className="p-2 rounded-full group-hover:bg-green-500/10 transition-colors">
                <Repeat2 className="w-[18px] h-[18px]" />
              </div>
              <span className="text-[13px]">{reposts + (hasReposted ? 1 : 0)}</span>
            </button>
            
            <button 
              onClick={handleLike}
              className={`flex items-center gap-2 transition-colors group ${hasLiked ? 'text-pink-500' : 'hover:text-pink-500'}`}
            >
              <div className="p-2 rounded-full group-hover:bg-pink-500/10 transition-colors">
                <Heart className={`w-[18px] h-[18px] ${hasLiked ? 'fill-pink-500' : ''}`} />
              </div>
              <span className="text-[13px]">{likes + (hasLiked ? 1 : 0)}</span>
            </button>
            
            <div className="flex items-center gap-2 hover:text-primary transition-colors group">
              <div className="p-2 rounded-full group-hover:bg-primary/10 transition-colors">
                <BarChart2 className="w-[18px] h-[18px]" />
              </div>
              <span className="text-[13px]">{views}</span>
            </div>
            
            <div className="flex items-center gap-2 hover:text-primary transition-colors group">
              <div className="p-2 rounded-full group-hover:bg-primary/10 transition-colors">
                <Share className="w-[18px] h-[18px]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
