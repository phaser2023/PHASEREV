"use client";

import type { ReactNode } from "react";
import { QueryProvider } from "./query-provider";
import { ThemeProvider } from "./theme-provider";
import { SmoothScrollProvider } from "./smooth-scroll-provider";
import { MotionProvider } from "./motion-provider";
import { ToastProvider } from "./toast-provider";
import { ModalProvider } from "./modal-provider";
import { CommandPaletteProvider } from "./command-palette-provider";

interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <QueryProvider>
      <ThemeProvider>
        <MotionProvider>
          <SmoothScrollProvider>
            <ToastProvider>
              <ModalProvider>
                <CommandPaletteProvider>{children}</CommandPaletteProvider>
              </ModalProvider>
            </ToastProvider>
          </SmoothScrollProvider>
        </MotionProvider>
      </ThemeProvider>
    </QueryProvider>
  );
}

export { useToast } from "./toast-provider";
export { useModal } from "./modal-provider";
export { useCommandPalette } from "./command-palette-provider";
