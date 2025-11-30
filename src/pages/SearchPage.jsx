import { useState, useEffect, useMemo } from 'react';
import { useLocation, useSearch } from 'wouter';
import { motion } from 'framer-motion';
import { Building2, Search as SearchIcon, SlidersHorizontal } from 'lucide-react';
import SearchBar from '../components/Search/SearchBar';
import FilterPanel from '../components/Search/FilterPanel';
import CompanyList from '../components/Company/CompanyList';
import Pagination from '../components/UI/Pagination';
import { useCompanies, useFilters } from '../hooks/useCompanies';

export default function SearchPage() {
  const [, setLocation] = useLocation();
  const searchString = useSearch();
  const searchParams = new URLSearchParams(searchString);

  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [city, setCity] = useState(searchParams.get('city') || '');
  const [domain, setDomain] = useState(searchParams.get('domain') || '');
  const [hiringStatus, setHiringStatus] = useState(searchParams.get('hiringStatus') || '');
  const [page, setPage] = useState(parseInt(searchParams.get('page')) || 1);
  const [showFilters, setShowFilters] = useState(true);

  const queryParams = useMemo(() => ({
    search,
    city,
    domain,
    hiringStatus,
    page,
    limit: 12,
  }), [search, city, domain, hiringStatus, page]);

  const { data, isLoading, isError } = useCompanies(queryParams);
  const { data: filtersData } = useFilters();

  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (city) params.set('city', city);
    if (domain) params.set('domain', domain);
    if (hiringStatus) params.set('hiringStatus', hiringStatus);
    if (page > 1) params.set('page', page.toString());
    
    const newSearch = params.toString();
    setLocation(newSearch ? `/search?${newSearch}` : '/search', { replace: true });
  }, [search, city, domain, hiringStatus, page, setLocation]);

  const activeFiltersCount = [city, domain, hiringStatus].filter(Boolean).length;

  const handleReset = () => {
    setSearch('');
    setCity('');
    setDomain('');
    setHiringStatus('');
    setPage(1);
  };

  const handlePageChange = (newPage) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-gray-900 to-primary-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Explore Companies
            </h1>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Search through our database of companies. Filter by city, domain, and hiring status.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="max-w-3xl mx-auto"
          >
            <SearchBar
              value={search}
              onChange={(value) => {
                setSearch(value);
                setPage(1);
              }}
              placeholder="Search by company name or description..."
            />
          </motion.div>
        </div>
      </section>

      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-gray-600">
                <Building2 className="w-5 h-5" />
                <span className="font-medium">
                  {data?.pagination?.totalItems || 0} companies found
                </span>
              </div>
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="md:hidden flex items-center gap-2 px-4 py-2 bg-white rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
              {activeFiltersCount > 0 && (
                <span className="px-1.5 py-0.5 bg-primary-100 text-primary-700 text-xs rounded-full">
                  {activeFiltersCount}
                </span>
              )}
            </button>
          </div>

          <div className={`mb-6 ${showFilters ? 'block' : 'hidden md:block'}`}>
            <FilterPanel
              cities={filtersData?.cities || []}
              domains={filtersData?.domains || []}
              selectedCity={city}
              selectedDomain={domain}
              selectedHiringStatus={hiringStatus}
              onCityChange={(value) => {
                setCity(value);
                setPage(1);
              }}
              onDomainChange={(value) => {
                setDomain(value);
                setPage(1);
              }}
              onHiringStatusChange={(value) => {
                setHiringStatus(value);
                setPage(1);
              }}
              onReset={handleReset}
              activeFiltersCount={activeFiltersCount}
            />
          </div>

          <CompanyList
            companies={data?.companies}
            isLoading={isLoading}
            isError={isError}
            onReset={handleReset}
          />

          {data?.pagination && data.pagination.totalPages > 1 && (
            <div className="mt-10">
              <Pagination
                currentPage={data.pagination.currentPage}
                totalPages={data.pagination.totalPages}
                onPageChange={handlePageChange}
              />
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
