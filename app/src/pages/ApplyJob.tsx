import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Briefcase, MapPin, CheckCircle, AlertCircle } from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../contexts/AuthContext';

interface Job { _id: string; title: string; department: string; location: string; }

export default function ApplyJob() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const [job, setJob] = useState<Job | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    coverLetter: '',
    expectedSalary: '',
    noticePeriod: '1 Month',
  });

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: `/jobs/${id}/apply` } });
      return;
    }
    if (id) fetchJob();
  }, [id, isAuthenticated]);

  const fetchJob = async () => {
    try {
      const response = await api.getJob(id!);
      setJob(response.job); // ✅ backend returns { job }
    } catch (error) {
      console.error('Error fetching job:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    try {
      await api.applyForJob({
        jobId: id!,
        coverLetter: formData.coverLetter,
        expectedSalary: formData.expectedSalary ? parseInt(formData.expectedSalary) : undefined,
        noticePeriod: formData.noticePeriod,
      });
      setSubmitSuccess(true);
    } catch (err: any) {
      setError(err.message || 'Failed to submit application');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-hbl-green"></div>
      </div>
    );
  }

  if (submitSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-hbl-light-green/30 to-white py-24">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-white rounded-3xl shadow-lg p-12 text-center">
            <div className="w-20 h-20 bg-hbl-light-green rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-hbl-green" />
            </div>
            <h2 className="text-3xl font-bold text-hbl-text-dark mb-4">Application Submitted!</h2>
            <p className="text-hbl-text-gray mb-8">
              Thank you for applying to {job?.title}. We'll review your application shortly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={() => navigate('/my-applications')} className="bg-hbl-green hover:bg-hbl-dark-green text-white font-semibold px-8 py-3 rounded-xl">
                View My Applications
              </Button>
              <Button variant="outline" onClick={() => navigate('/jobs')} className="border-hbl-green text-hbl-green hover:bg-hbl-light-green">
                Browse More Jobs
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-hbl-light-green/30 to-white py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <button onClick={() => navigate(`/jobs/${id}`)} className="flex items-center gap-2 text-hbl-text-gray hover:text-hbl-green transition-colors mb-6">
          <ArrowLeft className="w-5 h-5" /> Back to Job Details
        </button>

        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h1 className="text-2xl font-bold text-hbl-text-dark mb-2">Apply for {job?.title}</h1>
          <div className="flex items-center gap-4 text-hbl-text-gray">
            <span className="flex items-center gap-1"><Briefcase className="w-4 h-4" />{job?.department}</span>
            <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{job?.location}</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-8">
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3 text-red-600">
              <AlertCircle className="w-5 h-5" />{error}
            </div>
          )}

          <div className="mb-6">
            <Label htmlFor="coverLetter" className="text-lg font-semibold text-hbl-text-dark mb-4 block">Cover Letter</Label>
            <Textarea
              id="coverLetter"
              value={formData.coverLetter}
              onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
              placeholder="Tell us why you're a great fit for this position..."
              className="min-h-[150px]"
              maxLength={2000}
            />
            <p className="text-sm text-hbl-text-gray mt-2">{formData.coverLetter.length}/2000 characters</p>
          </div>

          <div className="mb-6">
            <Label htmlFor="expectedSalary" className="text-lg font-semibold text-hbl-text-dark mb-4 block">Expected Salary (PKR)</Label>
            <Input
              id="expectedSalary"
              type="number"
              value={formData.expectedSalary}
              onChange={(e) => setFormData({ ...formData, expectedSalary: e.target.value })}
              placeholder="e.g., 100000"
              className="py-3"
            />
          </div>

          <div className="mb-8">
            <Label htmlFor="noticePeriod" className="text-lg font-semibold text-hbl-text-dark mb-4 block">Notice Period</Label>
            <select
              id="noticePeriod"
              value={formData.noticePeriod}
              onChange={(e) => setFormData({ ...formData, noticePeriod: e.target.value })}
              className="w-full h-12 px-4 rounded-lg border border-hbl-border focus:border-hbl-green outline-none"
            >
              <option value="Immediate">Immediate</option>
              <option value="15 Days">15 Days</option>
              <option value="1 Month">1 Month</option>
              <option value="2 Months">2 Months</option>
              <option value="3 Months">3 Months</option>
            </select>
          </div>

          <Button type="submit" size="lg" disabled={isSubmitting} className="w-full bg-hbl-green hover:bg-hbl-dark-green text-white font-semibold py-4 rounded-xl">
            {isSubmitting ? (
              <><div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>Submitting...</>
            ) : 'Submit Application'}
          </Button>
        </form>
      </div>
    </div>
  );
}