import { createContext, useContext, useState } from "react";

const Ctx = createContext(null);

export function BookingProvider({ children }) {
  const [booking, setState] = useState({ serviceId: null, doctorId: null, date: null, time: null });
  const setBooking = (patch) => setState((s) => ({ ...s, ...patch }));
  return <Ctx.Provider value={{ booking, setBooking }}>{children}</Ctx.Provider>;
}

export const useBooking = () => useContext(Ctx);
