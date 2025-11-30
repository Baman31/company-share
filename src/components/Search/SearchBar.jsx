import { useState } from 'react';
import { Search, X } from 'lucide-react';
import { motion } from 'framer-motion';

export default function SearchBar({ 
  value, 
  onChange, 
  placeholder = 'Search companies by name, description...',
  onClear 
}) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <motion.div
      initial={false}
      animate={{
        boxShadow: isFocused 
          ? '0 0 0 3px rgba(59, 130, 246, 0.2)' 
          : '0 1px 3px rgba(0, 0, 0, 0.1)',
      }}
      className="relative rounded-xl overflow-hidden"
    >
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
        <Search className="h-5 w-5 text-gray-400" />
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder={placeholder}
        className="w-full pl-12 pr-12 py-4 border border-gray-200 rounded-xl bg-white focus:outline-none focus:border-primary-500 transition-colors text-gray-900 placeholder:text-gray-400"
      />
      {value && (
        <button
          onClick={() => {
            onChange('');
            onClear?.();
          }}
          className="absolute inset-y-0 right-0 pr-4 flex items-center"
        >
          <X className="h-5 w-5 text-gray-400 hover:text-gray-600 transition-colors" />
        </button>
      )}
    </motion.div>
  );
}
