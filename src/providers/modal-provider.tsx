"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { ModalConfig } from "@/types";

interface ModalState extends ModalConfig {
  isOpen: boolean;
  payload?: unknown;
}

interface ModalContextValue {
  modals: ModalState[];
  openModal: (config: ModalConfig, payload?: unknown) => void;
  closeModal: (id: string) => void;
  closeAllModals: () => void;
}

const ModalContext = createContext<ModalContextValue | null>(null);

interface ModalProviderProps {
  children: ReactNode;
}

export function ModalProvider({ children }: ModalProviderProps) {
  const [modals, setModals] = useState<ModalState[]>([]);

  const openModal = useCallback((config: ModalConfig, payload?: unknown) => {
    setModals((prev) => [
      ...prev.filter((m) => m.id !== config.id),
      { ...config, isOpen: true, payload },
    ]);
  }, []);

  const closeModal = useCallback((id: string) => {
    setModals((prev) => prev.filter((m) => m.id !== id));
  }, []);

  const closeAllModals = useCallback(() => {
    setModals([]);
  }, []);

  const value = useMemo(
    () => ({ modals, openModal, closeModal, closeAllModals }),
    [modals, openModal, closeModal, closeAllModals],
  );

  return (
    <ModalContext.Provider value={value}>{children}</ModalContext.Provider>
  );
}

export function useModal() {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error("useModal must be used within ModalProvider");
  }
  return context;
}
