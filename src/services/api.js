const API_BASE = '/api';

export async function fetchCompanies(params = {}) {
  const searchParams = new URLSearchParams();
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '' && value !== 'all') {
      searchParams.append(key, value);
    }
  });
  
  const response = await fetch(`${API_BASE}/companies?${searchParams}`);
  if (!response.ok) {
    throw new Error('Failed to fetch companies');
  }
  return response.json();
}

export async function fetchFeaturedCompanies() {
  const response = await fetch(`${API_BASE}/companies/featured`);
  if (!response.ok) {
    throw new Error('Failed to fetch featured companies');
  }
  return response.json();
}

export async function fetchCompanyById(id) {
  const response = await fetch(`${API_BASE}/companies/${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch company details');
  }
  return response.json();
}

export async function fetchFilters() {
  const response = await fetch(`${API_BASE}/filters`);
  if (!response.ok) {
    throw new Error('Failed to fetch filters');
  }
  return response.json();
}

export async function fetchStats() {
  const response = await fetch(`${API_BASE}/stats`);
  if (!response.ok) {
    throw new Error('Failed to fetch stats');
  }
  return response.json();
}
