import { createContext, useContext, type ReactNode } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../services/api';
import type { WebsiteSettings } from '../types';
import { DEFAULT_SETTINGS } from '../utils/defaults';

interface SettingsContextType {
  settings: WebsiteSettings;
  isLoading: boolean;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider = ({ children }: { children: ReactNode }) => {
  const { data: settings, isLoading } = useQuery({
    queryKey: ['settings'],
    queryFn: async () => {
      const { data } = await api.get<WebsiteSettings>('/settings');
      return data;
    },
    staleTime: 5 * 60 * 1000,
    placeholderData: DEFAULT_SETTINGS,
    retry: 1,
  });

  return (
    <SettingsContext.Provider value={{ settings: settings ?? DEFAULT_SETTINGS, isLoading }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings must be used within SettingsProvider');
  return context;
};
