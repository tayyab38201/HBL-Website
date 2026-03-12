import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Briefcase, MapPin, Calendar, Clock, ArrowRight, FileText, CheckCircle, XCircle, Loader } from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../contexts/AuthContext';

interface Application {
  _id: string;
  job: { _id: string; title: string; department: string; location: string; type: string; salary: { min: number; max: number; currency: string }; deadline: string };
  status: 'pending' | 'reviewing' | 'shortlisted' | 'rejected' | 'hired';
  coverLetter: string;
  expectedSalary: number;
  noticePeriod: string;
  createdAt: string;
}

const statusConfig = {
  pending:     { color: 'bg-yellow-100 text-yellow-700', icon: Clock,        label: 'Pending' },
  reviewing:   { color: 'bg-blue-100 text-blue-700',    icon: Loader,       label: 'Under Review' },
  shortlisted: { color: 'bg-green-100 text-green-700',  icon: CheckCircle,  label: 'Shortlisted' },
  rejected:    { color: 'bg-red-100 text-red-700',      icon: XCircle,      label: 'Not Selected' },
  hired:       { color: 'bg-hbl-light-green text-hbl-green', icon: CheckCircle, label: 'Hired' },
};

export default function MyApplications() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [applications, setApplications] = useState<Application[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) { navigate('/login', { state: { from: '/my-applications' } }); return; }
    fetchApplications();
  }, [isAuthenticated]);

  const fetchApplications = async () => {
    try {
      const response = await api.getMyApplications();
      // backend returns array directly
      setApplications(Array.isArray(response) ? response : []);
    } catch (error) {
      console.error('Error fetching applications:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString: string) =>
    new Date(dateString).toLocaleDateString('en-PK', { year: 'numeric', month: 'short', day: 'numeric' });

  const handleWithdraw = async (id: string) => {
    if (!confirm('Are you sure you want to withdraw this application?')) return;
    try {
      await api.withdrawApplication(id);
      fetchApplications();
    } catch (error) {
      console.error('Error withdrawing application:', error);
    }
  };

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-hbl-green"></div></div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-hbl-light-green/30 to-white py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-hbl-text-dark mb-2">My Applications</h1>
          <p className="text-hbl-text-gray">Track the status of your job applications</p>
        </div>

        {applications.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-lg p-12 text-center">
            <FileText className="w-16 h-16 text-hbl-border mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-hbl-text-dark mb-2">No applications yet</h3>
            <p className="text-hbl-text-gray mb-6">You haven't applied for any jobs yet.</p>
            <Button onClick={() => navigate('/jobs')} className="bg-hbl-green hover:bg-hbl-dark-green text-white font-semibold px-8 py-3 rounded-xl">
              Browse Jobs <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        ) : (
          <div className="space-y-6">
            {applications.map((application) => {
              const status = statusConfig[application.status] ?? statusConfig.pending;
              const StatusIcon = status.icon;
              return (
                <div key={application._id} className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-bold text-hbl-text-dark hover:text-hbl-green cursor-pointer transition-colors"
                            onClick={() => navigate(`/jobs/${application.job._id}`)}>
                          {application.job.title}
                        </h3>
                        <Badge className={status.color}>
                          <StatusIcon className="w-3 h-3 mr-1" />{status.label}
                        </Badge>
                      </div>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-hbl-text-gray mb-4">
                        <span className="flex items-center gap-1"><Briefcase className="w-4 h-4" />{application.job.department}</span>
                        <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{application.job.location}</span>
                        <span className="flex items-center gap-1"><Calendar className="w-4 h-4" />Applied: {formatDate(application.createdAt)}</span>
                      </div>
                      {application.expectedSalary && (
                        <p className="text-sm text-hbl-text-gray mb-2">
                          Expected Salary: {application.job.salary?.currency} {application.expectedSalary.toLocaleString()}
                        </p>
                      )}
                      {application.noticePeriod && (
                        <p className="text-sm text-hbl-text-gray">Notice Period: {application.noticePeriod}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      <Button variant="outline" onClick={() => navigate(`/jobs/${application.job._id}`)} className="border-hbl-green text-hbl-green hover:bg-hbl-light-green">
                        View Job
                      </Button>
                      {application.status === 'pending' && (
                        <Button variant="outline" onClick={() => handleWithdraw(application._id)} className="border-red-300 text-red-600 hover:bg-red-50">
                          Withdraw
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}