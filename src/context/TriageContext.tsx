import React, { createContext, useContext, useState } from 'react';
import { TriageResult } from '../types';
import { triageApi } from '../api';

interface TriageContextType {
  result: TriageResult | null;
  isAnalyzing: boolean;
  error: string | null;
  analyzeSymptoms: (symptoms: string, age?: number, gender?: string) => Promise<void>;
  clearResult: () => void;
}

const TriageContext = createContext<TriageContextType | undefined>(undefined);

export function TriageProvider({ children }: { children: React.ReactNode }) {
  const [result, setResult] = useState<TriageResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const analyzeSymptoms = async (symptoms: string, age?: number, gender?: string) => {
    setIsAnalyzing(true);
    setError(null);
    try {
      const { data } = await triageApi.analyze({ symptoms, age, gender });
      setResult(data.data);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Failed to analyze symptoms';
      setError(message);
      throw err;
    } finally {
      setIsAnalyzing(false);
    }
  };

  const clearResult = () => {
    setResult(null);
    setError(null);
  };

  return (
    <TriageContext.Provider value={{ result, isAnalyzing, error, analyzeSymptoms, clearResult }}>
      {children}
    </TriageContext.Provider>
  );
}

export function useTriage() {
  const context = useContext(TriageContext);
  if (!context) {
    throw new Error('useTriage must be used within a TriageProvider');
  }
  return context;
}
