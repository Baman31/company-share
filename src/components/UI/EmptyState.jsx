import { motion } from 'framer-motion';
import { SearchX, Building2, RefreshCw } from 'lucide-react';
import Button from './Button';

export default function EmptyState({
  icon: Icon = SearchX,
  title = 'No results found',
  description = 'Try adjusting your search or filter criteria.',
  action,
  actionLabel = 'Clear filters',
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col items-center justify-center py-16 px-4"
    >
      <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-6">
        <Icon className="w-10 h-10 text-gray-400" />
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2 text-center">
        {title}
      </h3>
      <p className="text-gray-500 text-center max-w-md mb-6">
        {description}
      </p>
      {action && (
        <Button variant="secondary" onClick={action} icon={RefreshCw}>
          {actionLabel}
        </Button>
      )}
    </motion.div>
  );
}

export function NoCompaniesState({ onAction }) {
  return (
    <EmptyState
      icon={Building2}
      title="No companies found"
      description="We couldn't find any companies matching your criteria. Try adjusting your filters or search term."
      action={onAction}
      actionLabel="Reset filters"
    />
  );
}
