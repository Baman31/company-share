import { Link, useRoute } from 'wouter';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  MapPin,
  Briefcase,
  Users,
  Calendar,
  Globe,
  Mail,
  Phone,
  ExternalLink,
  Building2,
  Check,
} from 'lucide-react';
import Button from '../components/UI/Button';
import Badge from '../components/UI/Badge';
import { LoadingPage, LoadingSkeleton } from '../components/UI/LoadingSpinner';
import { useCompany } from '../hooks/useCompanies';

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
  const index = name?.charCodeAt(0) % colors.length || 0;
  return colors[index];
}

export default function CompanyDetailPage() {
  const [, params] = useRoute('/company/:id');
  const { data: company, isLoading, isError } = useCompany(params?.id);

  if (isLoading) {
    return <CompanyDetailSkeleton />;
  }

  if (isError || !company) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Building2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Company Not Found</h2>
          <p className="text-gray-500 mb-6">The company you're looking for doesn't exist.</p>
          <Link href="/search">
            <Button variant="primary" icon={ArrowLeft}>
              Back to Search
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const hiringBadge = getHiringBadge(company.hiringStatus);
  const logoColor = getLogoColor(company.name);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-gray-900 to-primary-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Link href="/search">
            <a className="inline-flex items-center gap-2 text-gray-300 hover:text-white transition-colors mb-6">
              <ArrowLeft className="w-4 h-4" />
              Back to Search
            </a>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row md:items-start gap-6"
          >
            <div className={`w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-gradient-to-br ${logoColor} flex items-center justify-center shadow-xl flex-shrink-0`}>
              <span className="text-white font-bold text-2xl md:text-3xl">
                {company.logo || company.name.substring(0, 2).toUpperCase()}
              </span>
            </div>

            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <h1 className="text-2xl md:text-3xl font-bold">{company.name}</h1>
                <Badge variant={hiringBadge.variant} size="md" dot>
                  {hiringBadge.label}
                </Badge>
              </div>

              <p className="text-gray-300 mb-4 max-w-3xl">{company.description}</p>

              <div className="flex flex-wrap gap-4 text-sm text-gray-300">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4" /> {company.city}
                </span>
                <span className="flex items-center gap-1.5">
                  <Briefcase className="w-4 h-4" /> {company.domain}
                </span>
                {company.employeeCount && (
                  <span className="flex items-center gap-1.5">
                    <Users className="w-4 h-4" /> {company.employeeCount} employees
                  </span>
                )}
                {company.founded && (
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" /> Founded {company.founded}
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-3 mt-4 md:mt-0">
              {company.website && (
                <a href={company.website} target="_blank" rel="noopener noreferrer">
                  <Button variant="primary" icon={Globe} className="w-full md:w-auto">
                    Visit Website
                  </Button>
                </a>
              )}
              {company.careerPage && (
                <a href={company.careerPage} target="_blank" rel="noopener noreferrer">
                  <Button variant="secondary" icon={ExternalLink} className="w-full md:w-auto bg-white/10 border-white/20 text-white hover:bg-white/20">
                    View Careers
                  </Button>
                </a>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl shadow-soft border border-gray-100 p-6"
            >
              <h2 className="text-xl font-semibold text-gray-900 mb-4">About {company.name}</h2>
              <p className="text-gray-600 leading-relaxed">{company.description}</p>
            </motion.div>

            {company.techStack && company.techStack.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-xl shadow-soft border border-gray-100 p-6"
              >
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Tech Stack</h2>
                <div className="flex flex-wrap gap-2">
                  {company.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}

            {company.benefits && company.benefits.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-xl shadow-soft border border-gray-100 p-6"
              >
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Benefits & Perks</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {company.benefits.map((benefit) => (
                    <div key={benefit} className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3.5 h-3.5 text-green-600" />
                      </div>
                      <span className="text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl shadow-soft border border-gray-100 p-6"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h3>
              <div className="space-y-4">
                {company.email && (
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Email</div>
                      <a href={`mailto:${company.email}`} className="text-primary-600 hover:underline">
                        {company.email}
                      </a>
                    </div>
                  </div>
                )}
                {company.contactNumber && (
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Phone</div>
                      <a href={`tel:${company.contactNumber}`} className="text-gray-900 hover:text-primary-600">
                        {company.contactNumber}
                      </a>
                    </div>
                  </div>
                )}
                {company.address && (
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Address</div>
                      <div className="text-gray-900">{company.address}</div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-gradient-to-br from-primary-600 to-primary-700 rounded-xl p-6 text-white"
            >
              <h3 className="text-lg font-semibold mb-2">Interested in this company?</h3>
              <p className="text-primary-100 text-sm mb-4">
                Visit their careers page to explore open positions and apply.
              </p>
              {company.careerPage && (
                <a href={company.careerPage} target="_blank" rel="noopener noreferrer">
                  <Button className="w-full bg-white text-primary-700 hover:bg-gray-100" icon={ExternalLink}>
                    View Open Positions
                  </Button>
                </a>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CompanyDetailSkeleton() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-gray-900 to-primary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <LoadingSkeleton className="h-5 w-32 mb-6 bg-white/20" />
          <div className="flex flex-col md:flex-row md:items-start gap-6">
            <LoadingSkeleton className="w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-white/20" />
            <div className="flex-1">
              <LoadingSkeleton className="h-8 w-64 mb-3 bg-white/20" />
              <LoadingSkeleton className="h-4 w-full max-w-xl mb-2 bg-white/20" />
              <LoadingSkeleton className="h-4 w-3/4 mb-4 bg-white/20" />
              <div className="flex gap-4">
                <LoadingSkeleton className="h-5 w-24 bg-white/20" />
                <LoadingSkeleton className="h-5 w-24 bg-white/20" />
                <LoadingSkeleton className="h-5 w-32 bg-white/20" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-xl shadow-soft border border-gray-100 p-6">
              <LoadingSkeleton className="h-6 w-48 mb-4" />
              <LoadingSkeleton className="h-4 w-full mb-2" />
              <LoadingSkeleton className="h-4 w-full mb-2" />
              <LoadingSkeleton className="h-4 w-3/4" />
            </div>
          </div>
          <div>
            <div className="bg-white rounded-xl shadow-soft border border-gray-100 p-6">
              <LoadingSkeleton className="h-6 w-40 mb-4" />
              <div className="space-y-4">
                <LoadingSkeleton className="h-12 w-full" />
                <LoadingSkeleton className="h-12 w-full" />
                <LoadingSkeleton className="h-12 w-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
