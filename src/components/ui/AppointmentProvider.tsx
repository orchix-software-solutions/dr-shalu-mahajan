"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import AppointmentDialog from "./AppointmentDialog";

const AppointmentContext = createContext<{ open: () => void }>({ open: () => {} });

export const useAppointment = () => useContext(AppointmentContext);

export default function AppointmentProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <AppointmentContext.Provider value={{ open: () => setIsOpen(true) }}>
      {children}
      <AppointmentDialog open={isOpen} onClose={() => setIsOpen(false)} />
    </AppointmentContext.Provider>
  );
}
