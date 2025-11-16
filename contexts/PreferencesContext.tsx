import React, { createContext, ReactNode, useContext, useState } from 'react';

interface PreferencesContextType {
  selectedMaturity: string[];
  setSelectedMaturity: React.Dispatch<React.SetStateAction<string[]>>;
  selectedGenres: string[];
  setSelectedGenres: React.Dispatch<React.SetStateAction<string[]>>;
  selectedMediaType: string[];
  setSelectedMediaType: React.Dispatch<React.SetStateAction<string[]>>;
}

const PreferencesContext = createContext<PreferencesContextType | undefined>(undefined);

export const PreferencesProvider = ({ children }: { children: ReactNode }) => {
  const [selectedMaturity, setSelectedMaturity] = useState<string[]>([]);
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [selectedMediaType, setSelectedMediaType] = useState<string[]>([]);

  return (
    <PreferencesContext.Provider
      value={{
        selectedMaturity,
        setSelectedMaturity,
        selectedGenres,
        setSelectedGenres,
        selectedMediaType,
        setSelectedMediaType,
      }}
    >
      {children}
    </PreferencesContext.Provider>
  );
};

export const usePreferences = () => {
  const context = useContext(PreferencesContext);
  if (!context) {
    throw new Error('usePreferences must be used within a PreferencesProvider');
  }
  return context;
};
