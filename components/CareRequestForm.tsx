import React, { useState } from 'react';
import { CareRequest, AppView } from '../types';
import { Button } from './Button';
import { CheckCircle2 } from 'lucide-react';

interface CareRequestFormProps {
  type: 'SPECIALIZED' | 'STANDARD';
  onBack: () => void;
}

export const CareRequestForm: React.FC<CareRequestFormProps> = ({ type, onBack }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState<CareRequest>({
    parentName: '',
    contactNumber: '',
    childName: '',
    childAge: '',
    needsDescription: '',
    serviceType: type,
    dateRequired: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (isSubmitted) {
    return (
      <div className="max-w-2xl mx-auto p-8 bg-white rounded-2xl shadow-sm border border-slate-100 text-center animate-in fade-in zoom-in duration-500">
        <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-6">
          <CheckCircle2 className="h-10 w-10 text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Request Received!</h2>
        <p className="text-slate-600 mb-8">
          Thank you, {formData.parentName}. We have received your request for {type === 'SPECIALIZED' ? 'specialized care' : 'standard childcare'}. 
          One of our care coordinators will contact you at {formData.contactNumber} within 2 hours.
        </p>
        <Button onClick={onBack} variant="primary">Return Home</Button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
      <div className={`px-8 py-6 ${type === 'SPECIALIZED' ? 'bg-rose-50' : 'bg-sky-50'} border-b border-slate-100`}>
        <h2 className="text-2xl font-bold text-slate-800">
          {type === 'SPECIALIZED' ? 'Request Specialized Care' : 'Book Childcare'}
        </h2>
        <p className="text-slate-600 mt-1">
          {type === 'SPECIALIZED' 
            ? 'Professional support for children with ASD and special needs.' 
            : 'Trusted supervision for your peace of mind while you work.'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="p-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Parent/Guardian Name</label>
            <input
              required
              name="parentName"
              value={formData.parentName}
              onChange={handleChange}
              type="text"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
              placeholder="John Doe"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Contact Number</label>
            <input
              required
              name="contactNumber"
              value={formData.contactNumber}
              onChange={handleChange}
              type="tel"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
              placeholder="(555) 000-0000"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Child's Name</label>
            <input
              required
              name="childName"
              value={formData.childName}
              onChange={handleChange}
              type="text"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
              placeholder="Child's Name"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Child's Age</label>
            <input
              required
              name="childAge"
              value={formData.childAge}
              onChange={handleChange}
              type="number"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
              placeholder="Age"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Date & Time Required</label>
          <input
            required
            name="dateRequired"
            value={formData.dateRequired}
            onChange={handleChange}
            type="datetime-local"
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">
            {type === 'SPECIALIZED' ? 'Specific Needs / Diagnosis' : 'Additional Notes / Allergies'}
          </label>
          <textarea
            required
            name="needsDescription"
            value={formData.needsDescription}
            onChange={handleChange}
            rows={4}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all resize-none"
            placeholder={type === 'SPECIALIZED' ? "Please describe specific needs, triggers, or routines..." : "Any dietary restrictions, favorite activities, etc..."}
          />
        </div>

        <div className="pt-4 flex gap-4">
          <Button type="button" variant="secondary" onClick={onBack} className="flex-1">
            Cancel
          </Button>
          <Button type="submit" variant="primary" className="flex-1">
            Submit Request
          </Button>
        </div>
      </form>
    </div>
  );
};