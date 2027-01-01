import React, { createContext, useContext, useEffect, useMemo } from 'react';

import { COUNTRIES } from '@/constants/countries';
import {
  CurrentLeaderboardUser,
  LeaderboardUser,
} from '@/interfaces/leaderboard';
import { useLeaderboard, useUser } from '@/queries';
import { useLeaderboardStore } from '@/store/useLeaderboardStore';

interface LeaderboardContextType {
  selectedCountry: string | undefined;
  setSelectedCountry: (country: string | undefined) => void;
  isLoading: boolean;
  isRefetching: boolean;
  leaderboardData: LeaderboardUser[];
  currentUserRank: CurrentLeaderboardUser | undefined;
  userRanks: {
    global: number | null | undefined;
    country: number | null | undefined;
    isLoading: boolean;
  };
  refetch: () => void;
  fetchNextPage: () => void;
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  countries: typeof COUNTRIES;
  userCountry: string | undefined;
  isOrganizationLeaderboardAvailable: boolean;
  boardType: 'time' | 'ai';
  setBoardType: (type: 'time' | 'ai') => void;
}

const LeaderboardContext = createContext<LeaderboardContextType | undefined>(
  undefined,
);

export function LeaderboardProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: userData } = useUser();
  const { selectedCountry, setSelectedCountry } = useLeaderboardStore();

  const userCountry = useMemo(() => {
    return userData?.data?.city?.country_code;
  }, [userData]);

  useEffect(() => {
    if (userCountry && selectedCountry === undefined) {
      setSelectedCountry(userCountry);
    }
  }, [userCountry, selectedCountry, setSelectedCountry]);

  const {
    data: leaderboardDataObj,
    currentUserRank,
    userRanks,
    isLoading,
    isRefetching,
    refetch,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
    isOrganizationLeaderboardAvailable,
    boardType,
    setBoardType,
  } = useLeaderboard();

  const leaderboardData = useMemo(
    () => leaderboardDataObj?.pages?.flatMap((page) => page.data) || [],
    [leaderboardDataObj?.pages],
  );

  const value = {
    selectedCountry,
    setSelectedCountry,
    isLoading,
    isRefetching,
    leaderboardData,
    currentUserRank,
    userRanks,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    countries: COUNTRIES,
    userCountry,
    isOrganizationLeaderboardAvailable,
    boardType,
    setBoardType,
  };

  return (
    <LeaderboardContext.Provider value={value}>
      {children}
    </LeaderboardContext.Provider>
  );
}

export function useLeaderboardContext() {
  const context = useContext(LeaderboardContext);
  if (context === undefined) {
    throw new Error(
      'useLeaderboardContext must be used within a LeaderboardProvider',
    );
  }
  return context;
}
