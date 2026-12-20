import { createContext, useContext, useState, ReactNode } from 'react';

export interface EnquiryTarget {
  productName: string;
  division: 'Foundry' | 'Oil & Gas' | 'Marine' | 'Transmissions' | 'General' | 'Careers';
  specSummary?: string;
}

interface EnquiryContextValue {
  target: EnquiryTarget | null;
  openEnquiry: (target: EnquiryTarget) => void;
  closeEnquiry: () => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [target, setTarget] = useState<EnquiryTarget | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <EnquiryContext.Provider
      value={{
        target,
        openEnquiry: (t) => setTarget(t),
        closeEnquiry: () => setTarget(null),
        searchOpen,
        setSearchOpen,
      }}
    >
      {children}
    </EnquiryContext.Provider>
  );
}

export function useEnquiry() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) throw new Error('useEnquiry must be used within EnquiryProvider');
  return ctx;
}
