const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

class ApiService {
  private baseURL: string;

  constructor() {
    this.baseURL = API_URL;
  }

  private getHeaders(): Record<string, string> {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    const token = localStorage.getItem('token');
    if (token) headers['Authorization'] = `Bearer ${token}`;
    return headers;
  }

  private async request(endpoint: string, options: any = {}): Promise<any> {
    const url = `${this.baseURL}${endpoint}`;
    const config: any = {
      ...options,
      headers: { ...this.getHeaders(), ...(options.headers || {}) },
    };
    if (options.body && typeof options.body === 'object') {
      config.body = JSON.stringify(options.body);
    }
    const response = await fetch(url, config);
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || data.message || 'Something went wrong');
    }
    return data;
  }

  // ─── Auth ──────────────────────────────────────────────────────────────────
  async register(userData: { name: string; email: string; password: string; phone?: string }) {
    return this.request('/auth/register', { method: 'POST', body: userData });
  }

  async login(credentials: { email: string; password: string }) {
    return this.request('/auth/login', { method: 'POST', body: credentials });
  }

  async getMe() {
    return this.request('/auth/me');
  }

  async updateProfile(profileData: any) {
    return this.request('/auth/profile', { method: 'PUT', body: profileData });
  }

  // ─── Jobs ──────────────────────────────────────────────────────────────────
  async getJobs(params: Record<string, string> = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/jobs${queryString ? '?' + queryString : ''}`);
    // returns { jobs: [...] }
  }

  async getJob(id: string) {
    return this.request(`/jobs/${id}`);
    // returns { job: {...} }
  }

  async createJob(jobData: any) {
    return this.request('/jobs', { method: 'POST', body: jobData });
  }

  async updateJob(id: string, jobData: any) {
    return this.request(`/jobs/${id}`, { method: 'PUT', body: jobData });
  }

  async deleteJob(id: string) {
    return this.request(`/jobs/${id}`, { method: 'DELETE' });
  }

  async getJobStats() {
    return this.request('/jobs/stats');
    // returns { totalJobs, activeJobs, closedJobs, totalApplications, applicationsByStatus }
  }

  async getDepartments() {
    return this.request('/jobs/departments');
    // returns { departments: [...] }
  }

  // ─── Applications ──────────────────────────────────────────────────────────
  async applyForJob(applicationData: {
    jobId: string;
    coverLetter?: string;
    expectedSalary?: number;
    noticePeriod?: string;
  }) {
    // Send as JSON (no file upload needed for basic apply)
    return this.request('/applications', { method: 'POST', body: applicationData });
  }

  async getMyApplications() {
    return this.request('/applications/my-applications');
    // returns array directly
  }

  async getAllApplications(params: Record<string, string> = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/applications${queryString ? '?' + queryString : ''}`);
    // returns array directly
  }

  async getApplication(id: string) {
    return this.request(`/applications/${id}`);
  }

  async updateApplicationStatus(id: string, status: string, notes: string) {
    return this.request(`/applications/${id}/status`, { method: 'PUT', body: { status, notes } });
  }

  async withdrawApplication(id: string) {
    return this.request(`/applications/${id}`, { method: 'DELETE' });
  }
}

export default new ApiService();