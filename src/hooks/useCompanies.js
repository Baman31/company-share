import { useQuery } from '@tanstack/react-query';
import { fetchCompanies, fetchFeaturedCompanies, fetchCompanyById, fetchFilters, fetchStats } from '../services/api';

export function useCompanies(params) {
  return useQuery({
    queryKey: ['companies', params],
    queryFn: () => fetchCompanies(params),
    keepPreviousData: true,
  });
}

export function useFeaturedCompanies() {
  return useQuery({
    queryKey: ['companies', 'featured'],
    queryFn: fetchFeaturedCompanies,
  });
}

export function useCompany(id) {
  return useQuery({
    queryKey: ['company', id],
    queryFn: () => fetchCompanyById(id),
    enabled: !!id,
  });
}

export function useFilters() {
  return useQuery({
    queryKey: ['filters'],
    queryFn: fetchFilters,
    staleTime: 1000 * 60 * 30,
  });
}

export function useStats() {
  return useQuery({
    queryKey: ['stats'],
    queryFn: fetchStats,
    staleTime: 1000 * 60 * 5,
  });
}
