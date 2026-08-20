import React, { createContext, useContext, useEffect, useState } from "react";
import * as SecureStore from "expo-secure-store";

interface PinContextType {
  hasPin: boolean;
  isPinUnlocked: boolean;
  isPinLoading: boolean;
  setPin: (pin: string) => Promise<void>;
  unlock: (pin: string) => Promise<boolean>;
  lock: () => void;
}

const PinContext = createContext<PinContextType | undefined>(undefined);

const PIN_KEY = "user_pin";

export const PinProvider = ({ children }: { children: React.ReactNode }) => {
  const [hasPin, setHasPin] = useState(false);
  const [isPinUnlocked, setIsPinUnlocked] = useState(false);
  const [isPinLoading, setIsPinLoading] = useState(true);

  useEffect(() => {
    const loadPin = async () => {
      try {
        const pin = await SecureStore.getItemAsync(PIN_KEY);

        setHasPin(!!pin);
      } catch (error) {
        console.error("Failed to load PIN:", error);
      } finally {
        setIsPinLoading(false);
      }
    };

    loadPin();
  }, []);

  const setPin = async (pin: string) => {
    await SecureStore.setItemAsync(PIN_KEY, pin);

    setHasPin(true);
    setIsPinUnlocked(true);
  };

  const unlock = async (pin: string) => {
    const savedPin = await SecureStore.getItemAsync(PIN_KEY);

    if (savedPin === pin) {
      setIsPinUnlocked(true);
      return true;
    }

    return false;
  };

  const lock = () => {
    setIsPinUnlocked(false);
  };

  return (
    <PinContext.Provider
      value={{
        hasPin,
        isPinUnlocked,
        isPinLoading,
        setPin,
        unlock,
        lock,
      }}
    >
      {children}
    </PinContext.Provider>
  );
};

export const usePin = () => {
  const context = useContext(PinContext);

  if (!context) {
    throw new Error("usePin must be used inside PinProvider");
  }

  return context;
};
