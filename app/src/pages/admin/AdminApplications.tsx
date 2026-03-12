import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Briefcase, User, Calendar, ArrowLeft, CheckCircle, XCircle, Loader, Clock, Star } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';

interface Application {
  _id: string;
  job:       { _id: string; title: string; department: string };
  applicant: { _id: string; name: string; email: string; phone?: string };
  status: 'pending' | 'reviewing' | 'shortlisted' | 'rejected' | 'hired';
  expectedSalary: number;
  noticePeriod: string;
  coverLetter: string;
  createdAt: string;
  notes: string;
}

const statusConfig = {
  pending:     { color: 'bg-yellow-100 text-yellow-700', icon: Clock,       label: 'Pending' },
  reviewing:   { color: 'bg-blue-100 text-blue-700',    icon: Loader,      label: 'Reviewing' },
  shortlisted: { color: 'bg-green-100 text-green-700',  icon: Star,        label: 'Shortlisted' },
  rejected:    { color: 'bg-red-100 text-red-700',      icon: XCircle,     label: 'Rejected' },
  hired:       { color: 'bg-hbl-light-green text-hbl-green', icon: CheckCircle, label: 'Hired' },
};

export default function AdminApplications() {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [applications, setApplications] = useState<Application[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedStatus, setSelectedStatus] = useState('');

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'admin') { navigate('/login'); return; }
    fetchApplications();
  }, [isAuthenticated, user, selectedStatus]);

  const fetchApplications = async () => {
    try {
      const params: Record<string, string> = selectedStatus ? { status: selectedStatus } : {};
      const response = await api.getAllApplications(params);
      // backend returns array directly
      setApplications(Array.isArray(response) ? response : []);
    } catch (error) {
      console.error('Error fetching applications:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      await api.updateApplicationStatus(id, newStatus, '');
      fetchApplications();
    } catch (error) {
      console.error('Error updating status:', error);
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
            <h1 className="text-3xl font-bold text-hbl-text-dark">Review Applications</h1>
          </div>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="h-12 px-4 rounded-lg border border-hbl-border focus:border-hbl-green outline-none"
          >
            <option value="">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="reviewing">Reviewing</option>
            <option value="shortlisted">Shortlisted</option>
            <option value="rejected">Rejected</option>
            <option value="hired">Hired</option>
          </select>
        </div>

        <div className="space-y-6">
          {applications.length === 0 ? (
            <div className="bg-white rounded-3xl shadow-lg p-12 text-center">
              <Briefcase className="w-16 h-16 text-hbl-border mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-hbl-text-dark mb-2">No applications found</h3>
              <p className="text-hbl-text-gray">Applications will appear here when candidates apply</p>
            </div>
          ) : (
            applications.map((application) => {
              const status = statusConfig[application.status] ?? statusConfig.pending;
              const StatusIcon = status.icon;
              return (
                <div key={application._id} className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-bold text-hbl-text-dark">{application.applicant.name}</h3>
                        <Badge className={status.color}>
                          <StatusIcon className="w-3 h-3 mr-1" />{status.label}
                        </Badge>
                      </div>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-hbl-text-gray mb-3">
                        <span className="flex items-center gap-1"><Briefcase className="w-4 h-4" />{application.job.title}</span>
                        <span className="flex items-center gap-1"><User className="w-4 h-4" />{application.job.department}</span>
                        <span className="flex items-center gap-1"><Calendar className="w-4 h-4" />Applied: {formatDate(application.createdAt)}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-4 text-sm">
                        <span className="text-hbl-text-gray">Email: <span className="text-hbl-text-dark">{application.applicant.email}</span></span>
                        {application.applicant.phone && (
                          <span className="text-hbl-text-gray">Phone: <span className="text-hbl-text-dark">{application.applicant.phone}</span></span>
                        )}
                        {application.expectedSalary && (
                          <span className="text-hbl-text-gray">Expected: <span className="text-hbl-text-dark">PKR {application.expectedSalary.toLocaleString()}</span></span>
                        )}
                        {application.noticePeriod && (
                          <span className="text-hbl-text-gray">Notice: <span className="text-hbl-text-dark">{application.noticePeriod}</span></span>
                        )}
                      </div>
                      {application.coverLetter && (
                        <p className="mt-3 text-sm text-hbl-text-gray italic line-clamp-2">"{application.coverLetter}"</p>
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      <select
                        value={application.status}
                        onChange={(e) => handleStatusChange(application._id, e.target.value)}
                        className="h-10 px-3 rounded-lg border border-hbl-border focus:border-hbl-green outline-none text-sm"
                      >
                        <option value="pending">Pending</option>
                        <option value="reviewing">Reviewing</option>
                        <option value="shortlisted">Shortlisted</option>
                        <option value="rejected">Rejected</option>
                        <option value="hired">Hired</option>
                      </select>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}