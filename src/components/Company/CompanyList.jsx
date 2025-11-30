import { motion } from 'framer-motion';
import CompanyCard from './CompanyCard';
import { LoadingPage, LoadingSkeleton } from '../UI/LoadingSpinner';
import { NoCompaniesState } from '../UI/EmptyState';

export default function CompanyList({ 
  companies, 
  isLoading, 
  isError, 
  onReset 
}) {
  if (isLoading) {
    return <CompanyListSkeleton />;
  }

  if (isError) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600">Failed to load companies. Please try again.</p>
      </div>
    );
  }

  if (!companies || companies.length === 0) {
    return <NoCompaniesState onAction={onReset} />;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      {companies.map((company, index) => (
        <CompanyCard key={company.id} company={company} index={index} />
      ))}
    </motion.div>
  );
}

function CompanyListSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="bg-white rounded-xl shadow-soft border border-gray-100 p-6">
          <div className="flex items-start justify-between mb-4">
            <LoadingSkeleton className="w-14 h-14 rounded-xl" />
            <LoadingSkeleton className="w-24 h-6 rounded-full" />
          </div>
          <LoadingSkeleton className="h-6 w-3/4 mb-2" />
          <LoadingSkeleton className="h-4 w-full mb-1" />
          <LoadingSkeleton className="h-4 w-2/3 mb-4" />
          <div className="space-y-2">
            <LoadingSkeleton className="h-4 w-1/2" />
            <LoadingSkeleton className="h-4 w-1/3" />
          </div>
          <div className="flex gap-2 mt-4">
            <LoadingSkeleton className="h-6 w-16 rounded-md" />
            <LoadingSkeleton className="h-6 w-16 rounded-md" />
            <LoadingSkeleton className="h-6 w-16 rounded-md" />
          </div>
        </div>
      ))}
    </div>
  );
}
