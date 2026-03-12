import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Briefcase, Clock, Calendar, Users, ArrowLeft, CheckCircle } from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../contexts/AuthContext';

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
  responsibilities: string[];
  benefits: string[];
  skills: string[];
  deadline: string;
  applicationsCount: number;
  createdAt: string;
}

export default function JobDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [job, setJob] = useState<Job | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasApplied, setHasApplied] = useState(false);

  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    if (id) { fetchJob(); checkIfApplied(); }
  }, [id]);

  const fetchJob = async () => {
    try {
      const response = await api.getJob(id!);
      setJob(response.job);
    } catch (error) {
      console.error('Error fetching job:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const checkIfApplied = async () => {
    if (!isAuthenticated) return;
    try {
      const applications = await api.getMyApplications();
      const applied = (applications ?? []).some((app: any) => app.job?._id === id || app.job === id);
      setHasApplied(applied);
    } catch (error) {
      console.error('Error checking application:', error);
    }
  };

  const formatSalary = (min: number, max: number, currency: string) =>
    `${currency} ${min.toLocaleString()} - ${max.toLocaleString()}`;

  const formatDate = (dateString: string) =>
    new Date(dateString).toLocaleDateString('en-PK', { year: 'numeric', month: 'long', day: 'numeric' });

  const isDeadlinePassed = (deadline: string) => new Date(deadline) < new Date();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-hbl-green"></div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-hbl-text-dark mb-2">Job not found</h2>
          <Button onClick={() => navigate('/jobs')} className="mt-4">Back to Jobs</Button>
        </div>
      </div>
    );
  }

  const deadlinePassed = job.deadline ? isDeadlinePassed(job.deadline) : false;

  return (
    <div className="min-h-screen bg-gradient-to-b from-hbl-light-green/30 to-white py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <button onClick={() => navigate('/jobs')} className="flex items-center gap-2 text-hbl-text-gray hover:text-hbl-green transition-colors mb-6">
          <ArrowLeft className="w-5 h-5" /> Back to Jobs
        </button>

        <div className="bg-white rounded-3xl shadow-lg p-8 mb-8">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <h1 className="text-3xl sm:text-4xl font-bold text-hbl-text-dark">{job.title}</h1>
                {job.type && <Badge className="bg-hbl-light-green text-hbl-green hover:bg-hbl-light-green">{job.type}</Badge>}
              </div>
              <div className="flex flex-wrap items-center gap-4 text-hbl-text-gray mb-4">
                <span className="flex items-center gap-1"><Briefcase className="w-4 h-4" />{job.department}</span>
                <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{job.location}</span>
                {job.experience && <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{job.experience}</span>}
              </div>
              <div className="flex items-center gap-4 text-sm">
                <span className="flex items-center gap-1 text-hbl-text-gray">
                  <Calendar className="w-4 h-4" /> Posted: {formatDate(job.createdAt)}
                </span>
                <span className="flex items-center gap-1 text-hbl-text-gray">
                  <Users className="w-4 h-4" /> {job.applicationsCount ?? 0} applicant{job.applicationsCount !== 1 ? 's' : ''}
                </span>
              </div>
            </div>

            <div className="flex flex-col items-start md:items-end gap-3">
              {job.salary?.min > 0 && (
                <div className="text-right">
                  <p className="text-sm text-hbl-text-gray">Salary Range</p>
                  <p className="text-2xl font-bold text-hbl-green">
                    {formatSalary(job.salary.min, job.salary.max, job.salary.currency)}
                  </p>
                </div>
              )}
              {job.deadline && (
                <div className="text-right">
                  <p className="text-sm text-hbl-text-gray">Application Deadline</p>
                  <p className={`font-semibold ${deadlinePassed ? 'text-red-500' : 'text-hbl-text-dark'}`}>
                    {formatDate(job.deadline)}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Apply section — admin ke liye nahi dikhega */}
          {!isAdmin && (
            <div className="mt-8 pt-6 border-t border-hbl-border">
              {hasApplied ? (
                <div className="flex items-center gap-2 text-hbl-green">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-semibold">You have already applied for this position</span>
                </div>
              ) : deadlinePassed ? (
                <div className="flex items-center gap-2 text-red-500">
                  <Calendar className="w-5 h-5" />
                  <span className="font-semibold">Application deadline has passed</span>
                </div>
              ) : (
                <Button
                  size="lg"
                  className="bg-hbl-green hover:bg-hbl-dark-green text-white font-semibold px-8 py-6 rounded-xl"
                  onClick={() => navigate(`/jobs/${job._id}/apply`)}
                >
                  Apply Now
                </Button>
              )}
            </div>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {job.description && (
              <div className="bg-white rounded-2xl shadow-md p-6">
                <h2 className="text-xl font-bold text-hbl-text-dark mb-4">Job Description</h2>
                <p className="text-hbl-text-gray leading-relaxed whitespace-pre-line">{job.description}</p>
              </div>
            )}
            {job.responsibilities?.length > 0 && (
              <div className="bg-white rounded-2xl shadow-md p-6">
                <h2 className="text-xl font-bold text-hbl-text-dark mb-4">Key Responsibilities</h2>
                <ul className="space-y-3">
                  {job.responsibilities.map((resp, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-hbl-green mt-0.5 flex-shrink-0" />
                      <span className="text-hbl-text-gray">{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {job.requirements?.length > 0 && (
              <div className="bg-white rounded-2xl shadow-md p-6">
                <h2 className="text-xl font-bold text-hbl-text-dark mb-4">Requirements</h2>
                <ul className="space-y-3">
                  {job.requirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-hbl-green mt-0.5 flex-shrink-0" />
                      <span className="text-hbl-text-gray">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="space-y-6">
            {job.skills?.length > 0 && (
              <div className="bg-white rounded-2xl shadow-md p-6">
                <h3 className="text-lg font-bold text-hbl-text-dark mb-4">Required Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {job.skills.map((skill) => (
                    <span key={skill} className="px-3 py-1.5 bg-hbl-light-green text-hbl-green text-sm font-medium rounded-full">{skill}</span>
                  ))}
                </div>
              </div>
            )}
            {job.benefits?.length > 0 && (
              <div className="bg-white rounded-2xl shadow-md p-6">
                <h3 className="text-lg font-bold text-hbl-text-dark mb-4">Benefits</h3>
                <ul className="space-y-3">
                  {job.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-hbl-green mt-0.5 flex-shrink-0" />
                      <span className="text-hbl-text-gray">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}