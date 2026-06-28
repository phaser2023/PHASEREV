"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { CommandPaletteItem } from "@/types";
import { featureFlags } from "@/constants/navigation";

interface CommandPaletteContextValue {
  isOpen: boolean;
  items: CommandPaletteItem[];
  open: () => void;
  close: () => void;
  toggle: () => void;
  registerItems: (items: CommandPaletteItem[]) => void;
}

const CommandPaletteContext = createContext<CommandPaletteContextValue | null>(
  null,
);

interface CommandPaletteProviderProps {
  children: ReactNode;
}

export function CommandPaletteProvider({
  children,
}: CommandPaletteProviderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [items, setItems] = useState<CommandPaletteItem[]>([]);

  const open = useCallback(() => {
    if (featureFlags.enableCommandPalette) setIsOpen(true);
  }, []);

  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen((prev) => !prev), []);

  const registerItems = useCallback((newItems: CommandPaletteItem[]) => {
    setItems((prev) => {
      const ids = new Set(newItems.map((i) => i.id));
      return [...prev.filter((i) => !ids.has(i.id)), ...newItems];
    });
  }, []);

  const value = useMemo(
    () => ({ isOpen, items, open, close, toggle, registerItems }),
    [isOpen, items, open, close, toggle, registerItems],
  );

  return (
    <CommandPaletteContext.Provider value={value}>
      {children}
    </CommandPaletteContext.Provider>
  );
}

export function useCommandPalette() {
  const context = useContext(CommandPaletteContext);
  if (!context) {
    throw new Error(
      "useCommandPalette must be used within CommandPaletteProvider",
    );
  }
  return context;
}
