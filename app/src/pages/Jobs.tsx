import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, MapPin, Briefcase, Clock, DollarSign, ArrowRight } from 'lucide-react';
import api from '../services/api';

interface Job {
  _id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  salary: { min: number; max: number; currency: string };
  description: string;
  requirements: string[];
  skills: string[];
  deadline: string;
  applicationsCount: number;
  createdAt: string;
}

export default function Jobs() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [filteredJobs, setFilteredJobs] = useState<Job[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [departments, setDepartments] = useState<string[]>([]);
  const navigate = useNavigate();

  useEffect(() => { fetchJobs(); fetchDepartments(); }, []);
  useEffect(() => { filterJobs(); }, [searchQuery, selectedDepartment, jobs]);

  const fetchJobs = async () => {
    try {
      const response = await api.getJobs();
      // backend returns { jobs: [...] }
      const list = response.jobs ?? [];
      setJobs(list);
      setFilteredJobs(list);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchDepartments = async () => {
    try {
      const response = await api.getDepartments();
      setDepartments(response.departments ?? []);
    } catch (error) {
      console.error('Error fetching departments:', error);
    }
  };

  const filterJobs = () => {
    let filtered = jobs;
    if (searchQuery) {
      filtered = filtered.filter(job =>
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.location.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    if (selectedDepartment) {
      filtered = filtered.filter(job => job.department === selectedDepartment);
    }
    setFilteredJobs(filtered);
  };

  const formatSalary = (min: number, max: number, currency: string) =>
    `${currency} ${min.toLocaleString()} - ${max.toLocaleString()}`;

  const formatDate = (dateString: string) =>
    new Date(dateString).toLocaleDateString('en-PK', { year: 'numeric', month: 'short', day: 'numeric' });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-hbl-green"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-hbl-light-green/30 to-white py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 bg-hbl-light-green text-hbl-green text-sm font-semibold rounded-full uppercase tracking-wide mb-4">
            Careers at HBL
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-hbl-text-dark mb-4">
            Find Your <span className="text-gradient">Dream Job</span>
          </h1>
          <p className="text-lg text-hbl-text-gray max-w-2xl mx-auto">
            Join Pakistan's leading bank and build a rewarding career with endless opportunities
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-hbl-text-gray" />
              <Input
                type="text"
                placeholder="Search jobs by title, department, or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 py-6 text-lg border-hbl-border focus:border-hbl-green focus:ring-hbl-green"
              />
            </div>
            <div className="md:w-64">
              <select
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                className="w-full h-14 px-4 rounded-lg border border-hbl-border focus:border-hbl-green outline-none"
              >
                <option value="">All Departments</option>
                {departments.map((dept) => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <p className="text-hbl-text-gray">
            Showing <span className="font-semibold text-hbl-text-dark">{filteredJobs.length}</span> jobs
          </p>
        </div>

        <div className="space-y-6">
          {filteredJobs.length === 0 ? (
            <div className="text-center py-16">
              <Briefcase className="w-16 h-16 text-hbl-border mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-hbl-text-dark mb-2">No jobs found</h3>
              <p className="text-hbl-text-gray">Try adjusting your search criteria</p>
            </div>
          ) : (
            filteredJobs.map((job) => (
              <div
                key={job._id}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6 group cursor-pointer"
                onClick={() => navigate(`/jobs/${job._id}`)}
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold text-hbl-text-dark group-hover:text-hbl-green transition-colors">
                        {job.title}
                      </h3>
                      {job.type && (
                        <Badge className="bg-hbl-light-green text-hbl-green hover:bg-hbl-light-green">
                          {job.type}
                        </Badge>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-hbl-text-gray mb-4">
                      <span className="flex items-center gap-1"><Briefcase className="w-4 h-4" />{job.department}</span>
                      <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{job.location}</span>
                      {job.experience && <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{job.experience}</span>}
                      {job.salary?.min > 0 && (
                        <span className="flex items-center gap-1">
                          <DollarSign className="w-4 h-4" />
                          {formatSalary(job.salary.min, job.salary.max, job.salary.currency)}
                        </span>
                      )}
                    </div>
                    {job.skills?.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {job.skills.slice(0, 4).map((skill) => (
                          <span key={skill} className="px-3 py-1 bg-gray-100 text-hbl-text-dark text-sm rounded-full">{skill}</span>
                        ))}
                        {job.skills.length > 4 && (
                          <span className="px-3 py-1 bg-gray-100 text-hbl-text-gray text-sm rounded-full">+{job.skills.length - 4} more</span>
                        )}
                      </div>
                    )}
                    <div className="flex items-center gap-4 text-sm">
                      {job.deadline && (
                        <span className="text-hbl-text-gray">
                          Deadline: <span className="text-hbl-text-dark font-medium">{formatDate(job.deadline)}</span>
                        </span>
                      )}
                      <span className="text-hbl-text-gray">{job.applicationsCount ?? 0} applicant{job.applicationsCount !== 1 ? 's' : ''}</span>
                    </div>
                  </div>
                  <Button
                    className="bg-hbl-green hover:bg-hbl-dark-green text-white font-semibold px-6 py-3 rounded-xl"
                    onClick={(e) => { e.stopPropagation(); navigate(`/jobs/${job._id}`); }}
                  >
                    View Details <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}