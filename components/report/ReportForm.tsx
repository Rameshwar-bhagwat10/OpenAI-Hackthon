'use client';

import { useState } from 'react';
import { CheckCircle } from 'lucide-react';
import Card, { CardBody } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Select from '@/components/ui/Select';
import Textarea from '@/components/ui/Textarea';
import LocationField from './LocationField';
import ImageUploader from './ImageUploader';
import { useToast } from '@/components/ui/ToastProvider';

const hazardOptions = [
  { value: 'flooding', label: 'Flooding' },
  { value: 'high-waves', label: 'High Waves' },
  { value: 'storm-surge', label: 'Storm Surge' },
  { value: 'abnormal-tide', label: 'Abnormal Tide' },
  { value: 'coastal-erosion', label: 'Coastal Erosion' },
  { value: 'other', label: 'Other' },
];

interface FormData {
  hazardType: string;
  description: string;
  location: { lat: number; lng: number } | null;
  image: File | null;
}

interface FormErrors {
  hazardType?: string;
  description?: string;
  location?: string;
}

export default function ReportForm() {
  const { success } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    hazardType: '',
    description: '',
    location: null,
    image: null,
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.hazardType) {
      newErrors.hazardType = 'Please select a hazard type';
    }
    if (!formData.description.trim()) {
      newErrors.description = 'Please describe the hazard';
    } else if (formData.description.trim().length < 10) {
      newErrors.description = 'Description must be at least 10 characters';
    }
    if (!formData.location) {
      newErrors.location = 'Please provide your location';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setIsSuccess(true);
    success('Report submitted successfully!');
  };

  const handleReset = () => {
    setFormData({
      hazardType: '',
      description: '',
      location: null,
      image: null,
    });
    setErrors({});
    setIsSuccess(false);
  };

  if (isSuccess) {
    return (
      <Card>
        <CardBody className="p-8 text-center">
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-emerald-600" />
          </div>
          <h2 className="text-2xl font-bold text-text-primary mb-3">
            Report Submitted!
          </h2>
          <p className="text-text-muted mb-6 max-w-md mx-auto">
            Thank you for helping keep the community safe. Our AI is processing your report and authorities will be notified.
          </p>
          <Button variant="primary" size="lg" onClick={handleReset}>
            Submit Another Report
          </Button>
        </CardBody>
      </Card>
    );
  }

  return (
    <Card>
      <CardBody className="p-6 md:p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Hazard Type */}
          <Select
            label="Hazard Type"
            options={hazardOptions}
            placeholder="Select hazard type"
            value={formData.hazardType}
            onChange={(e) => setFormData({ ...formData, hazardType: e.target.value })}
            error={errors.hazardType}
            disabled={isSubmitting}
            required
          />

          {/* Description */}
          <div>
            <Textarea
              label="Description"
              placeholder="Describe what you are seeing (any language)..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              error={errors.description}
              helperText="You can write in your local language. Our AI will translate it."
              disabled={isSubmitting}
              rows={4}
              autoResize
              required
            />
            <div className="mt-1 text-right text-xs text-text-muted">
              {formData.description.length} characters
            </div>
          </div>

          {/* Location */}
          <LocationField
            value={formData.location}
            onChange={(location) => setFormData({ ...formData, location })}
            error={errors.location}
          />

          {/* Image Upload */}
          <ImageUploader
            value={formData.image}
            onChange={(image) => setFormData({ ...formData, image })}
          />

          {/* Submit Button */}
          <div className="pt-4">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              isLoading={isSubmitting}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Submitting your report...' : 'Submit Report'}
            </Button>
          </div>

          {isSubmitting && (
            <p className="text-center text-sm text-text-muted">
              Please wait while we process your report...
            </p>
          )}
        </form>
      </CardBody>
    </Card>
  );
}
