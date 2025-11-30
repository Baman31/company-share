import { motion } from 'framer-motion';
import { MapPin, Briefcase, Filter, X, Sparkles } from 'lucide-react';
import Select from '../UI/Select';
import Button from '../UI/Button';

export default function FilterPanel({
  cities = [],
  domains = [],
  selectedCity,
  selectedDomain,
  selectedHiringStatus,
  onCityChange,
  onDomainChange,
  onHiringStatusChange,
  onReset,
  activeFiltersCount = 0,
}) {
  const cityOptions = cities.map(city => ({ value: city, label: city }));
  const domainOptions = domains.map(domain => ({ value: domain, label: domain }));
  const hiringStatusOptions = [
    { value: 'actively_hiring', label: 'Actively Hiring' },
    { value: 'hiring', label: 'Hiring' },
    { value: 'not_hiring', label: 'Not Hiring' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl shadow-soft border border-gray-100 p-4 md:p-6"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-gray-500" />
          <h3 className="font-semibold text-gray-900">Filters</h3>
          {activeFiltersCount > 0 && (
            <span className="px-2 py-0.5 bg-primary-100 text-primary-700 text-xs font-medium rounded-full">
              {activeFiltersCount} active
            </span>
          )}
        </div>
        {activeFiltersCount > 0 && (
          <Button variant="ghost" size="sm" onClick={onReset} icon={X}>
            Clear all
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="flex items-center gap-1.5 text-sm font-medium text-gray-700 mb-2">
            <MapPin className="w-4 h-4" />
            City
          </label>
          <Select
            value={selectedCity}
            onChange={(e) => onCityChange(e.target.value)}
            options={cityOptions}
            placeholder="All Cities"
          />
        </div>

        <div>
          <label className="flex items-center gap-1.5 text-sm font-medium text-gray-700 mb-2">
            <Briefcase className="w-4 h-4" />
            Domain
          </label>
          <Select
            value={selectedDomain}
            onChange={(e) => onDomainChange(e.target.value)}
            options={domainOptions}
            placeholder="All Domains"
          />
        </div>

        <div>
          <label className="flex items-center gap-1.5 text-sm font-medium text-gray-700 mb-2">
            <Sparkles className="w-4 h-4" />
            Hiring Status
          </label>
          <Select
            value={selectedHiringStatus}
            onChange={(e) => onHiringStatusChange(e.target.value)}
            options={hiringStatusOptions}
            placeholder="All Statuses"
          />
        </div>
      </div>
    </motion.div>
  );
}
