import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { 
  Search, 
  MapPin, 
  Briefcase, 
  Building2, 
  TrendingUp, 
  Users,
  ArrowRight,
  Sparkles,
  Target,
  Globe
} from 'lucide-react';
import Button from '../components/UI/Button';
import CompanyCard from '../components/Company/CompanyCard';
import { useFeaturedCompanies, useStats, useFilters } from '../hooks/useCompanies';
import { LoadingSkeleton } from '../components/UI/LoadingSpinner';

export default function HomePage() {
  const { data: featuredData, isLoading: featuredLoading } = useFeaturedCompanies();
  const { data: stats, isLoading: statsLoading } = useStats();
  const { data: filters, isLoading: filtersLoading } = useFilters();

  return (
    <div className="min-h-screen">
      <HeroSection />
      <StatsSection stats={stats} isLoading={statsLoading} />
      <FeaturedCompanies 
        companies={featuredData?.companies} 
        isLoading={featuredLoading} 
      />
      <CitiesSection cities={filters?.cities} isLoading={filtersLoading} />
      <DomainsSection domains={filters?.domains} isLoading={filtersLoading} />
      <CTASection />
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-primary-900 text-white">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-40" />
      
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full mb-8 backdrop-blur-sm border border-white/10"
          >
            <Sparkles className="w-4 h-4 text-yellow-400" />
            <span className="text-sm font-medium">Discover Your Dream Company</span>
          </motion.div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Find the Perfect Company
            <br />
            <span className="bg-gradient-to-r from-primary-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              For Your Career
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Search and discover companies by city and domain. Connect with opportunities that match your skills and aspirations.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/search">
              <Button size="xl" icon={Search} className="shadow-lg shadow-primary-500/25">
                Explore Companies
              </Button>
            </Link>
            <Link href="/search?hiringStatus=actively_hiring">
              <Button variant="secondary" size="xl" icon={TrendingUp} className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                View Hiring Now
              </Button>
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8"
        >
          {[
            { icon: Building2, label: 'Companies', value: '25+' },
            { icon: MapPin, label: 'Cities', value: '6+' },
            { icon: Briefcase, label: 'Domains', value: '15+' },
            { icon: Users, label: 'Opportunities', value: '100+' },
          ].map((stat, index) => (
            <div
              key={stat.label}
              className="text-center p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10"
            >
              <stat.icon className="w-8 h-8 mx-auto mb-2 text-primary-400" />
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function StatsSection({ stats, isLoading }) {
  const statItems = [
    { 
      icon: Building2, 
      label: 'Total Companies', 
      value: stats?.totalCompanies || 0,
      color: 'from-blue-500 to-blue-600' 
    },
    { 
      icon: MapPin, 
      label: 'Cities Covered', 
      value: stats?.totalCities || 0,
      color: 'from-purple-500 to-purple-600' 
    },
    { 
      icon: Briefcase, 
      label: 'Industry Domains', 
      value: stats?.totalDomains || 0,
      color: 'from-green-500 to-green-600' 
    },
    { 
      icon: TrendingUp, 
      label: 'Actively Hiring', 
      value: stats?.activelyHiring || 0,
      color: 'from-orange-500 to-orange-600' 
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {statItems.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group"
            >
              <div className="bg-white rounded-2xl p-6 shadow-soft border border-gray-100 hover:shadow-lg transition-shadow">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4 shadow-lg`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                {isLoading ? (
                  <LoadingSkeleton className="h-8 w-16 mb-1" />
                ) : (
                  <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                )}
                <div className="text-gray-500">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedCompanies({ companies, isLoading }) {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Featured Companies
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover top companies that are actively hiring and looking for talented individuals like you.
          </p>
        </motion.div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl shadow-soft border border-gray-100 p-6">
                <div className="flex items-start justify-between mb-4">
                  <LoadingSkeleton className="w-14 h-14 rounded-xl" />
                  <LoadingSkeleton className="w-24 h-6 rounded-full" />
                </div>
                <LoadingSkeleton className="h-6 w-3/4 mb-2" />
                <LoadingSkeleton className="h-4 w-full mb-1" />
                <LoadingSkeleton className="h-4 w-2/3" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {companies?.map((company, index) => (
              <CompanyCard key={company.id} company={company} index={index} />
            ))}
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <Link href="/search">
            <Button variant="primary" size="lg" icon={ArrowRight} iconPosition="right">
              View All Companies
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function CitiesSection({ cities = [], isLoading }) {
  const cityIcons = {
    'Bangalore': '🏙️',
    'Mumbai': '🌆',
    'Delhi': '🏛️',
    'Hyderabad': '🕌',
    'Chennai': '🏖️',
    'Pune': '🌄',
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 text-primary-700 rounded-full mb-4">
            <Globe className="w-4 h-4" />
            <span className="text-sm font-medium">Explore by Location</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Browse by City
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find opportunities in your preferred city. We cover major tech hubs across India.
          </p>
        </motion.div>

        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[...Array(6)].map((_, i) => (
              <LoadingSkeleton key={i} className="h-24 rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {cities.map((city, index) => (
              <motion.div
                key={city}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <Link href={`/search?city=${city}`}>
                  <a className="block p-6 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-100 hover:border-primary-200 hover:shadow-lg transition-all text-center group">
                    <span className="text-3xl mb-2 block">{cityIcons[city] || '🏙️'}</span>
                    <span className="font-medium text-gray-900 group-hover:text-primary-600 transition-colors">
                      {city}
                    </span>
                  </a>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function DomainsSection({ domains = [], isLoading }) {
  const domainIcons = {
    'Technology': '💻',
    'Finance': '💰',
    'Healthcare': '🏥',
    'Education': '📚',
    'E-commerce': '🛒',
    'Media': '📺',
    'Energy': '⚡',
    'Logistics': '🚚',
    'Insurance': '🛡️',
    'Gaming': '🎮',
    'Travel': '✈️',
    'Agriculture': '🌾',
    'Real Estate': '🏠',
    'Sports': '⚽',
    'Legal': '⚖️',
    'Transportation': '🚗',
    'Food & Beverage': '🍔',
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-full mb-4">
            <Target className="w-4 h-4" />
            <span className="text-sm font-medium">Explore by Industry</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Browse by Domain
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find companies in your preferred industry. From tech to healthcare, we've got you covered.
          </p>
        </motion.div>

        {isLoading ? (
          <div className="flex flex-wrap justify-center gap-3">
            {[...Array(12)].map((_, i) => (
              <LoadingSkeleton key={i} className="h-10 w-32 rounded-full" />
            ))}
          </div>
        ) : (
          <div className="flex flex-wrap justify-center gap-3">
            {domains.map((domain, index) => (
              <motion.div
                key={domain}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
              >
                <Link href={`/search?domain=${domain}`}>
                  <a className="inline-flex items-center gap-2 px-5 py-2.5 bg-white rounded-full border border-gray-200 hover:border-primary-300 hover:bg-primary-50 hover:shadow-md transition-all group">
                    <span>{domainIcons[domain] || '💼'}</span>
                    <span className="font-medium text-gray-700 group-hover:text-primary-700">
                      {domain}
                    </span>
                  </a>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Find Your Next Opportunity?
          </h2>
          <p className="text-lg text-primary-100 max-w-2xl mx-auto mb-8">
            Start exploring companies today and take the first step towards your dream career.
          </p>
          <Link href="/search">
            <Button 
              size="xl" 
              className="bg-white text-primary-700 hover:bg-gray-100 shadow-lg" 
              icon={Search}
            >
              Start Your Search
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
