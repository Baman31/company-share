import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { MapPin, Briefcase, Users, ExternalLink, ArrowRight } from 'lucide-react';
import Badge from '../UI/Badge';

function getHiringBadge(status) {
  switch (status) {
    case 'actively_hiring':
      return { label: 'Actively Hiring', variant: 'success' };
    case 'hiring':
      return { label: 'Hiring', variant: 'info' };
    case 'not_hiring':
      return { label: 'Not Hiring', variant: 'neutral' };
    default:
      return { label: 'Unknown', variant: 'neutral' };
  }
}

function getLogoColor(name) {
  const colors = [
    'from-blue-500 to-blue-700',
    'from-purple-500 to-purple-700',
    'from-green-500 to-green-700',
    'from-orange-500 to-orange-700',
    'from-pink-500 to-pink-700',
    'from-cyan-500 to-cyan-700',
    'from-indigo-500 to-indigo-700',
    'from-teal-500 to-teal-700',
  ];
  const index = name.charCodeAt(0) % colors.length;
  return colors[index];
}

export default function CompanyCard({ company, index = 0 }) {
  const hiringBadge = getHiringBadge(company.hiringStatus);
  const logoColor = getLogoColor(company.name);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className="group"
    >
      <Link href={`/company/${company.id}`}>
        <a className="block bg-white rounded-xl shadow-soft border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-gray-200 h-full">
          <div className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${logoColor} flex items-center justify-center shadow-md`}>
                <span className="text-white font-bold text-lg">
                  {company.logo || company.name.substring(0, 2).toUpperCase()}
                </span>
              </div>
              <Badge variant={hiringBadge.variant} dot>
                {hiringBadge.label}
              </Badge>
            </div>

            <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors line-clamp-1">
              {company.name}
            </h3>
            
            <p className="text-gray-500 text-sm mb-4 line-clamp-2">
              {company.description}
            </p>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MapPin className="w-4 h-4 text-gray-400" />
                <span>{company.city}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Briefcase className="w-4 h-4 text-gray-400" />
                <span>{company.domain}</span>
              </div>
              {company.employeeCount && (
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Users className="w-4 h-4 text-gray-400" />
                  <span>{company.employeeCount} employees</span>
                </div>
              )}
            </div>

            {company.techStack && company.techStack.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-4">
                {company.techStack.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-md"
                  >
                    {tech}
                  </span>
                ))}
                {company.techStack.length > 3 && (
                  <span className="px-2 py-0.5 bg-gray-100 text-gray-500 text-xs rounded-md">
                    +{company.techStack.length - 3}
                  </span>
                )}
              </div>
            )}

            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <span className="text-primary-600 text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                View Details <ArrowRight className="w-4 h-4" />
              </span>
              {company.website && (
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    window.open(company.website, '_blank');
                  }}
                  className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <ExternalLink className="w-4 h-4 text-gray-400" />
                </button>
              )}
            </div>
          </div>
        </a>
      </Link>
    </motion.div>
  );
}
