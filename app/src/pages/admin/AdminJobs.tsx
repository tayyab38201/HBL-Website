import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Briefcase, MapPin, Calendar, Users, ArrowLeft, Plus, Edit, Trash2, Eye } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';

interface Job {
  _id: string; title: string; department: string; location: string;
  type: string; isActive: boolean; deadline: string; createdAt: string;
}

export default function AdminJobs() {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'admin') { navigate('/login'); return; }
    fetchJobs();
  }, [isAuthenticated, user]);

  const fetchJobs = async () => {
    try {
      const response = await api.getJobs();
      setJobs(response.jobs ?? []); // ✅ backend returns { jobs }
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this job?')) return;
    try {
      await api.deleteJob(id);
      fetchJobs();
    } catch (error) {
      console.error('Error deleting job:', error);
    }
  };

  const formatDate = (dateString: string) =>
    new Date(dateString).toLocaleDateString('en-PK', { year: 'numeric', month: 'short', day: 'numeric' });

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-hbl-green"></div></div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-hbl-light-green/30 to-white py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <button onClick={() => navigate('/admin')} className="flex items-center gap-2 text-hbl-text-gray hover:text-hbl-green transition-colors mb-2">
              <ArrowLeft className="w-4 h-4" /> Back to Dashboard
            </button>
            <h1 className="text-3xl font-bold text-hbl-text-dark">Manage Jobs</h1>
          </div>
          <Button onClick={() => navigate('/admin/jobs/new')} className="bg-hbl-green hover:bg-hbl-dark-green text-white font-semibold px-6 py-3 rounded-xl">
            <Plus className="w-5 h-5 mr-2" /> Post New Job
          </Button>
        </div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {jobs.length === 0 ? (
            <div className="p-12 text-center">
              <Briefcase className="w-16 h-16 text-hbl-border mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-hbl-text-dark mb-2">No jobs posted yet</h3>
              <Button onClick={() => navigate('/admin/jobs/new')} className="bg-hbl-green hover:bg-hbl-dark-green text-white mt-4">
                <Plus className="w-4 h-4 mr-2" /> Post Job
              </Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-hbl-bg-light">
                  <tr>
                    {['Job Title', 'Department', 'Location', 'Status', 'Deadline', 'Actions'].map(h => (
                      <th key={h} className="px-6 py-4 text-left text-sm font-semibold text-hbl-text-dark">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-hbl-border">
                  {jobs.map((job) => (
                    <tr key={job._id} className="hover:bg-hbl-bg-light/50">
                      <td className="px-6 py-4">
                        <p className="font-semibold text-hbl-text-dark">{job.title}</p>
                        {job.type && <p className="text-sm text-hbl-text-gray">{job.type}</p>}
                      </td>
                      <td className="px-6 py-4 text-hbl-text-gray">{job.department}</td>
                      <td className="px-6 py-4 text-hbl-text-gray">
                        <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{job.location}</span>
                      </td>
                      <td className="px-6 py-4">
                        <Badge className={job.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}>
                          {job.isActive ? 'Active' : 'Inactive'}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-hbl-text-gray">
                        {job.deadline ? (
                          <span className="flex items-center gap-1"><Calendar className="w-4 h-4" />{formatDate(job.deadline)}</span>
                        ) : '—'}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button onClick={() => navigate(`/jobs/${job._id}`)} className="p-2 text-hbl-green hover:bg-hbl-light-green rounded-lg transition-colors" title="View">
                            <Eye className="w-4 h-4" />
                          </button>
                          <button onClick={() => navigate(`/admin/jobs/${job._id}/edit`)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Edit">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button onClick={() => handleDelete(job._id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}