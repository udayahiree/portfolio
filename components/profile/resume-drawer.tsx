"use client";

import { useState } from "react";
import {
  Drawer,
  DrawerPopup,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
} from "@/components/ui/drawer";
import { X, Document, Download, ArrowUpRight } from "reicon-react";
import { Button } from "@/components/ui/button";
import { useUiSounds } from "@/hooks/use-ui-sounds";

interface ResumeDrawerProps {
  children?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function ResumeDrawer({ children, open: controlledOpen, onOpenChange }: ResumeDrawerProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const { playClick, playHover } = useUiSounds();

  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : internalOpen;
  const setOpen = (newOpen: boolean) => {
    if (isControlled && onOpenChange) {
      onOpenChange(newOpen);
    } else {
      setInternalOpen(newOpen);
    }
  };

  return (
    <>
      {children && (
        <div 
          onClick={() => {
            playClick();
            setOpen(true);
          }} 
          className="inline-block cursor-pointer"
        >
          {children}
        </div>
      )}

      <Drawer open={open} onOpenChange={setOpen}>
        <DrawerPopup className="max-h-[95vh] md:max-w-[860px] md:mx-auto border-t border-border/70 md:rounded-t-2xl shadow-2xl bg-background/98 backdrop-blur-xl">
          {/* Mobile Drag Indicator */}
          <div className="w-12 h-1.5 bg-muted-foreground/20 rounded-full mx-auto mt-3 mb-1 sm:hidden" />

          <div className="flex flex-col h-full overflow-y-auto scrollbar-hide pb-6">
            {/* Header Section */}
            <DrawerHeader className="relative text-left px-5 sm:px-8 pt-5 sm:pt-6 pb-4 border-b border-border/40">
              <button
                onClick={() => {
                  playClick();
                  setOpen(false);
                }}
                aria-label="Close resume drawer"
                onMouseEnter={playHover}
                className="absolute right-4 sm:right-6 top-4 sm:top-6 p-2 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center justify-between pr-10 flex-wrap gap-3">
                <div className="flex items-center gap-3">
                  <Button
                    variant="secondary"
                    size="icon"
                    className="w-9 h-9 rounded-xl shrink-0 p-1 pointer-events-none cursor-default shadow-2xs [&_svg]:size-auto [&_svg]:max-w-full [&_svg]:max-h-full"
                  >
                    <Document className="w-5 h-5 text-primary" />
                  </Button>
                  <div>
                    <DrawerTitle className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                      Uday Ahire — Resume
                    </DrawerTitle>
                    <DrawerDescription className="text-xs sm:text-sm text-muted-foreground">
                      PDF Document • Design Engineer & Frontend Developer
                    </DrawerDescription>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    render={<a href="/resume.pdf" target="_blank" rel="noreferrer" />}
                    onClick={playClick}
                    onMouseEnter={playHover}
                    className="h-8 px-3 text-xs font-semibold gap-1.5 rounded-full cursor-pointer"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5" />
                    <span>New Tab</span>
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    render={<a href="/resume.pdf" download="Uday_Ahire_Resume.pdf" />}
                    onClick={playClick}
                    onMouseEnter={playHover}
                    className="h-8 px-3 text-xs font-semibold gap-1.5 rounded-full cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </Button>
                </div>
              </div>
            </DrawerHeader>

            {/* Embedded PDF Viewer */}
            <div className="px-4 sm:px-8 py-5">
              <div className="w-full h-[65vh] sm:h-[72vh] rounded-xl overflow-hidden border border-border/60 bg-muted/15 shadow-xs">
                <iframe
                  src="/resume.pdf#view=FitH"
                  title="Resume PDF"
                  className="w-full h-full border-0"
                />
              </div>
            </div>
          </div>
        </DrawerPopup>
      </Drawer>
    </>
  );
}
