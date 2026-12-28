"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type InquiryContextValue = {
  selectedPackage: string;
  setSelectedPackage: (value: string) => void;
  requestPackage: (packageId: string) => void;
};

const InquiryContext = createContext<InquiryContextValue | null>(null);

export function InquiryProvider({ children }: { children: ReactNode }) {
  const [selectedPackage, setSelectedPackage] = useState("business");

  const requestPackage = useCallback((packageId: string) => {
    setSelectedPackage(packageId);
    const contact = document.getElementById("contact");
    contact?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const value = useMemo(
    () => ({ selectedPackage, setSelectedPackage, requestPackage }),
    [selectedPackage, requestPackage],
  );

  return (
    <InquiryContext.Provider value={value}>{children}</InquiryContext.Provider>
  );
}

export function useInquiry() {
  const context = useContext(InquiryContext);
  if (!context) {
    throw new Error("useInquiry must be used within InquiryProvider");
  }
  return context;
}
