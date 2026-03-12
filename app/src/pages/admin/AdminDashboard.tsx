import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Briefcase, Users, FileText, TrendingUp, ArrowRight, Plus } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';

interface Stats {
  totalJobs: number;
  activeJobs: number;
  closedJobs: number;
  totalApplications: number;
  applicationsByStatus: { _id: string; count: number }[];
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [stats, setStats] = useState<Stats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) { navigate('/login'); return; }
    if (user?.role !== 'admin') { navigate('/jobs'); return; }
    fetchStats();
  }, [isAuthenticated, user]);

  const fetchStats = async () => {
    try {
      const response = await api.getJobStats();
      // backend returns stats object directly
      setStats(response);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-hbl-green"></div></div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-hbl-light-green/30 to-white py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-hbl-text-dark mb-2">Admin Dashboard</h1>
            <p className="text-hbl-text-gray">Manage jobs and applications</p>
          </div>
          <Button onClick={() => navigate('/admin/jobs/new')} className="bg-hbl-green hover:bg-hbl-dark-green text-white font-semibold px-6 py-3 rounded-xl">
            <Plus className="w-5 h-5 mr-2" /> Post New Job
          </Button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Jobs',        value: stats?.totalJobs        ?? 0, icon: Briefcase,   bg: 'bg-hbl-light-green', color: 'text-hbl-green' },
            { label: 'Active Jobs',       value: stats?.activeJobs       ?? 0, icon: TrendingUp,  bg: 'bg-green-100',       color: 'text-green-600' },
            { label: 'Total Applications',value: stats?.totalApplications?? 0, icon: FileText,    bg: 'bg-blue-100',        color: 'text-blue-600' },
            { label: 'Closed Jobs',       value: stats?.closedJobs       ?? 0, icon: Users,       bg: 'bg-purple-100',      color: 'text-purple-600' },
          ].map(({ label, value, icon: Icon, bg, color }) => (
            <div key={label} className="bg-white rounded-2xl shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 ${bg} rounded-xl flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 ${color}`} />
                </div>
                <span className="text-sm text-hbl-text-gray">{label}</span>
              </div>
              <p className="text-3xl font-bold text-hbl-text-dark">{value}</p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl shadow-md p-6 cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate('/admin/jobs')}>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-hbl-text-dark mb-2">Manage Jobs</h3>
                <p className="text-hbl-text-gray">View, edit, and delete job postings</p>
              </div>
              <ArrowRight className="w-6 h-6 text-hbl-green" />
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-md p-6 cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate('/admin/applications')}>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-hbl-text-dark mb-2">Review Applications</h3>
                <p className="text-hbl-text-gray">Review and manage candidate applications</p>
              </div>
              <ArrowRight className="w-6 h-6 text-hbl-green" />
            </div>
          </div>
        </div>

        {stats?.applicationsByStatus && stats.applicationsByStatus.length > 0 && (
          <div className="mt-8 bg-white rounded-2xl shadow-md p-6">
            <h3 className="text-xl font-bold text-hbl-text-dark mb-4">Applications by Status</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {stats.applicationsByStatus.map((item) => (
                <div key={item._id} className="text-center p-4 bg-hbl-bg-light rounded-xl">
                  <p className="text-2xl font-bold text-hbl-green">{item.count}</p>
                  <p className="text-sm text-hbl-text-gray capitalize">{item._id}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}