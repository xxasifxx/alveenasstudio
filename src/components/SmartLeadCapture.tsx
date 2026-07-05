import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Calendar, Heart, Camera, Users, Star, AlertCircle, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LeadCaptureContent, personalizedContentTemplates } from '@/content/LeadCaptureContent';
import { useFormValidation, commonValidationRules } from '@/hooks/useFormValidation';
import { sendInquiryEmail } from '@/services/emailService';
import { useToast } from '@/hooks/use-toast';

interface LeadCaptureProps {
  userLocation?: string;
  referralSource?: string;
  culturalContext?: string;
  content?: LeadCaptureContent;
}

const SmartLeadCapture: React.FC<LeadCaptureProps> = ({ 
  userLocation = 'Gujranwala', 
  referralSource = 'direct',
  culturalContext = 'South Asian',
  content
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    eventDate: '',
    budget: '',
    location: userLocation,
    notes: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  // Form validation with cultural messaging
  const {
    errors,
    touched,
    validateForm,
    validateSingleField,
    setFieldTouched,
    getFieldError,
    isFieldValid
  } = useFormValidation(commonValidationRules);

  // Use provided content or fallback to default
  const leadCaptureData = content || {
    eventTypes: [
      { value: 'wedding', label: 'Wedding Photography', icon: Heart },
      { value: 'engagement', label: 'Engagement Session', icon: Star },
      { value: 'family', label: 'Family Portraits', icon: Users },
      { value: 'commercial', label: 'Commercial/Corporate', icon: Camera }
    ],
    budgetRanges: ['Modest investment', 'Standard investment', 'Premium investment', 'Bespoke investment'],
    formLabels: {
      name: 'Full Name *',
      email: 'Email *',
      phone: 'Phone Number *',
      eventDate: 'Event Date',
      eventType: 'Type of Photography *',
      budget: 'Budget Range',
      notes: 'Tell us about your vision',
      submit: 'Get Your Personalized Quote'
    },
    placeholders: {
      name: 'Your full name',
      email: 'your.email@example.com',
      phone: '+92 327 532 4081',
      notes: 'Describe your event, style preferences, special requirements...',
      budget: 'Select your budget range'
    },
    responseMessage: "We'll respond within 24 hours with a personalized proposal tailored to your needs",
    culturalSpecializationsTitle: "Our Cultural Specializations",
    locationServiceText: "Serving {location} and surrounding areas"
  };

  const [personalizedContent, setPersonalizedContent] = useState({
    greeting: '',
    serviceRecommendations: [],
    localInsights: '',
    culturalSpecializations: []
  });

  useEffect(() => {
    // Generate personalized content based on user context
    const generatePersonalizedContent = () => {
      const locationKey = userLocation.toLowerCase().includes('gujranwala') ? 'gujranwala' : 'other';
      const culturalKey = culturalContext === 'South Asian' ? 'southAsian' : 'default';

      const greeting = personalizedContentTemplates.greetings[locationKey as keyof typeof personalizedContentTemplates.greetings] || 
                      personalizedContentTemplates.greetings.default;
      
      const localInsights = locationKey === 'gujranwala' 
        ? personalizedContentTemplates.localInsights.gujranwala
        : personalizedContentTemplates.localInsights.other.replace('{location}', userLocation);
      
      const serviceRecommendations = personalizedContentTemplates.serviceRecommendations[locationKey as keyof typeof personalizedContentTemplates.serviceRecommendations] || 
                                   personalizedContentTemplates.serviceRecommendations.default;
      
      const culturalSpecializations = personalizedContentTemplates.culturalSpecializations[culturalKey as keyof typeof personalizedContentTemplates.culturalSpecializations] || 
                                    personalizedContentTemplates.culturalSpecializations.default;

      setPersonalizedContent({
        greeting,
        serviceRecommendations,
        localInsights,
        culturalSpecializations
      });
    };

    generatePersonalizedContent();
  }, [userLocation, culturalContext]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    const isValid = validateForm(formData);
    if (!isValid) {
      // Focus on first error field
      const firstErrorField = Object.keys(errors)[0];
      if (firstErrorField && formRef.current) {
        const errorElement = formRef.current.querySelector(`[name="${firstErrorField}"]`) as HTMLElement;
        errorElement?.focus();
      }
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Send email using EmailJS
      const emailData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        eventType: formData.eventType,
        eventDate: formData.eventDate,
        budget: formData.budget,
        message: formData.notes,
        source: `Smart Lead Capture - ${referralSource}`,
        packageDetails: `Location: ${userLocation}, Cultural Context: ${culturalContext}`
      };

      const result = await sendInquiryEmail(emailData);
      
      if (result.success) {
        setSubmitStatus('success');
        toast({
          title: "Inquiry Sent Successfully! ✨",
          description: result.message,
        });
        
        // Reset form on success
        setFormData({
          name: '',
          email: '',
          phone: '',
          eventType: '',
          eventDate: '',
          budget: '',
          location: userLocation,
          notes: ''
        });
      } else {
        throw new Error(result.message);
      }
      
      // Announce success to screen readers
      if (statusRef.current) {
        statusRef.current.focus();
      }
      
    } catch (error) {
      setSubmitStatus('error');
      console.error('Form submission error:', error);
      
      toast({
        title: "Submission Error",
        description: "Please try WhatsApp or call directly for immediate assistance.",
        variant: "destructive",
        action: (
          <Button
            onClick={() => {
              const message = encodeURIComponent(`Hi! I tried to submit an inquiry form but it failed. Here are my details:\n\nName: ${formData.name}\nPhone: ${formData.phone}\nEvent: ${formData.eventType}\nDate: ${formData.eventDate}\n\nPlease contact me to discuss photography services.`);
              window.open(`https://wa.me/923275324081?text=${message}`, '_blank');
            }}
            variant="outline"
            size="sm"
          >
            WhatsApp Now
          </Button>
        )
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFieldChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    if (touched[name]) {
      validateSingleField(name, value);
    }
  };

  const handleFieldBlur = (name: string, value: string) => {
    setFieldTouched(name);
    validateSingleField(name, value);
  };

  // eventTypes and budgetRanges now come from leadCaptureData

  return (
    <div className="bg-gradient-to-br from-yellow-400/10 to-yellow-600/10 p-8 rounded-3xl border border-yellow-400/20 relative overflow-hidden">
      {/* Ornate decorations */}
      <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-yellow-400/40"></div>
      <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-yellow-400/40"></div>
      <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-yellow-400/40"></div>
      <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-yellow-400/40"></div>

      <div className="relative">
        {/* Personalized header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-ballet gold-text-gradient mb-4">{personalizedContent.greeting}</h2>
          {personalizedContent.localInsights && (
            <p className="text-gray-300 italic mb-4">{personalizedContent.localInsights}</p>
          )}
          <div className="flex items-center justify-center text-yellow-400 mb-4">
            <MapPin className="w-5 h-5 mr-2" />
            <span>{leadCaptureData.locationServiceText.replace('{location}', userLocation)}</span>
          </div>
        </div>

        {/* Cultural specializations */}
        {personalizedContent.culturalSpecializations.length > 0 && (
          <div className="mb-8">
            <h3 className="text-xl font-playfair text-yellow-400 mb-4 text-center">{leadCaptureData.culturalSpecializationsTitle}</h3>
            <div className="grid md:grid-cols-2 gap-3">
              {personalizedContent.culturalSpecializations.map((spec, index) => (
                <div key={index} className="bg-gray-800/30 p-3 rounded-lg border border-yellow-400/20 text-center">
                  <span className="text-gray-300">{spec}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Lead capture form */}
        <form 
          ref={formRef}
          onSubmit={handleSubmit} 
          className="space-y-6"
          noValidate
          aria-label="Sacred Moments Photography Consultation Form"
        >
          {/* Personal Information Section */}
          <fieldset className="space-y-6">
            <legend className="sr-only">Personal Information</legend>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label 
                  htmlFor="name-input"
                  className="block text-yellow-400 font-semibold mb-2"
                >
                  {leadCaptureData.formLabels.name}
                </label>
                <input
                  id="name-input"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => handleFieldChange('name', e.target.value)}
                  onBlur={(e) => handleFieldBlur('name', e.target.value)}
                  className={`w-full p-3 bg-gray-800/50 border rounded-lg text-white placeholder-gray-400 ornate-focus transition-all ${
                    getFieldError('name') ? 'border-red-400' : 'border-gray-600'
                  }`}
                  placeholder={leadCaptureData.placeholders.name}
                  aria-invalid={!isFieldValid('name')}
                  aria-describedby={getFieldError('name') ? 'name-error' : undefined}
                />
                {getFieldError('name') && (
                  <div id="name-error" className="form-error" role="alert">
                    <AlertCircle className="w-4 h-4" />
                    {getFieldError('name')}
                  </div>
                )}
              </div>
              <div>
                <label 
                  htmlFor="email-input"
                  className="block text-yellow-400 font-semibold mb-2"
                >
                  {leadCaptureData.formLabels.email}
                </label>
                <input
                  id="email-input"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => handleFieldChange('email', e.target.value)}
                  onBlur={(e) => handleFieldBlur('email', e.target.value)}
                  className={`w-full p-3 bg-gray-800/50 border rounded-lg text-white placeholder-gray-400 ornate-focus transition-all ${
                    getFieldError('email') ? 'border-red-400' : 'border-gray-600'
                  }`}
                  placeholder={leadCaptureData.placeholders.email}
                  aria-invalid={!isFieldValid('email')}
                  aria-describedby={getFieldError('email') ? 'email-error' : undefined}
                />
                {getFieldError('email') && (
                  <div id="email-error" className="form-error" role="alert">
                    <AlertCircle className="w-4 h-4" />
                    {getFieldError('email')}
                  </div>
                )}
              </div>
            </div>
          </fieldset>

          {/* Contact Information Section */}
          <fieldset className="space-y-6">
            <legend className="sr-only">Contact Information</legend>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label 
                  htmlFor="phone-input"
                  className="block text-yellow-400 font-semibold mb-2"
                >
                  {leadCaptureData.formLabels.phone}
                </label>
                <input
                  id="phone-input"
                  name="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => handleFieldChange('phone', e.target.value)}
                  onBlur={(e) => handleFieldBlur('phone', e.target.value)}
                  className={`w-full p-3 bg-gray-800/50 border rounded-lg text-white placeholder-gray-400 ornate-focus transition-all ${
                    getFieldError('phone') ? 'border-red-400' : 'border-gray-600'
                  }`}
                  placeholder={leadCaptureData.placeholders.phone}
                  aria-invalid={!isFieldValid('phone')}
                  aria-describedby={getFieldError('phone') ? 'phone-error' : undefined}
                />
                {getFieldError('phone') && (
                  <div id="phone-error" className="form-error" role="alert">
                    <AlertCircle className="w-4 h-4" />
                    {getFieldError('phone')}
                  </div>
                )}
              </div>
              <div>
                <label 
                  htmlFor="eventDate-input"
                  className="block text-yellow-400 font-semibold mb-2"
                >
                  {leadCaptureData.formLabels.eventDate}
                </label>
                <input
                  id="eventDate-input"
                  name="eventDate"
                  type="date"
                  value={formData.eventDate}
                  onChange={(e) => handleFieldChange('eventDate', e.target.value)}
                  onBlur={(e) => handleFieldBlur('eventDate', e.target.value)}
                  className={`w-full p-3 bg-gray-800/50 border rounded-lg text-white ornate-focus transition-all ${
                    getFieldError('eventDate') ? 'border-red-400' : 'border-gray-600'
                  }`}
                  aria-invalid={!isFieldValid('eventDate')}
                  aria-describedby={getFieldError('eventDate') ? 'eventDate-error' : undefined}
                />
                {getFieldError('eventDate') && (
                  <div id="eventDate-error" className="form-error" role="alert">
                    <AlertCircle className="w-4 h-4" />
                    {getFieldError('eventDate')}
                  </div>
                )}
              </div>
            </div>
          </fieldset>

          {/* Event Type Selection */}
          <fieldset className="space-y-4">
            <legend className="block text-yellow-400 font-semibold mb-2">
              {leadCaptureData.formLabels.eventType}
            </legend>
            <div 
              className="grid md:grid-cols-3 gap-3"
              role="radiogroup"
              aria-labelledby="eventType-legend"
              aria-required="true"
            >
              {leadCaptureData.eventTypes.map((type) => {
                const Icon = type.icon;
                const isSelected = formData.eventType === type.value;
                return (
                  <label
                    key={type.value}
                    className={`p-4 rounded-lg border transition-all cursor-pointer accessible-focus ${
                      isSelected
                        ? 'border-yellow-400 bg-yellow-400/20 text-yellow-400'
                        : 'border-gray-600 bg-gray-800/30 text-gray-300 hover:border-yellow-400/50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="eventType"
                      value={type.value}
                      checked={isSelected}
                      onChange={(e) => handleFieldChange('eventType', e.target.value)}
                      onBlur={(e) => handleFieldBlur('eventType', e.target.value)}
                      className="sr-only"
                      aria-describedby={`eventType-${type.value}-description`}
                    />
                    <div className="flex flex-col items-start">
                      <Icon className="w-5 h-5 mb-2" aria-hidden="true" />
                      <div className="text-sm font-medium">{type.label}</div>
                      <div id={`eventType-${type.value}-description`} className="sr-only">
                        Select {type.label} for your celebration photography
                      </div>
                    </div>
                    {isSelected && (
                      <div className="absolute top-2 right-2">
                        <CheckCircle className="w-4 h-4 text-yellow-400" aria-hidden="true" />
                      </div>
                    )}
                  </label>
                );
              })}
            </div>
            {getFieldError('eventType') && (
              <div id="eventType-error" className="form-error" role="alert">
                <AlertCircle className="w-4 h-4" />
                {getFieldError('eventType')}
              </div>
            )}
          </fieldset>

          {/* Budget Selection */}
          <div>
            <label 
              htmlFor="budget-select"
              className="block text-yellow-400 font-semibold mb-2"
            >
              {leadCaptureData.formLabels.budget}
            </label>
            <select
              id="budget-select"
              name="budget"
              value={formData.budget}
              onChange={(e) => handleFieldChange('budget', e.target.value)}
              onBlur={(e) => handleFieldBlur('budget', e.target.value)}
              className={`w-full p-3 bg-gray-800/50 border rounded-lg text-white ornate-focus transition-all ${
                getFieldError('budget') ? 'border-red-400' : 'border-gray-600'
              }`}
              aria-invalid={!isFieldValid('budget')}
              aria-describedby={getFieldError('budget') ? 'budget-error' : 'budget-help'}
            >
              <option value="">{leadCaptureData.placeholders.budget}</option>
              {leadCaptureData.budgetRanges.map((range) => (
                <option key={range} value={range}>{range}</option>
              ))}
            </select>
            <div id="budget-help" className="text-gray-400 text-sm mt-1">
              This helps us recommend the perfect package for your family
            </div>
            {getFieldError('budget') && (
              <div id="budget-error" className="form-error" role="alert">
                <AlertCircle className="w-4 h-4" />
                {getFieldError('budget')}
              </div>
            )}
          </div>

          {/* Vision and Notes */}
          <div>
            <label 
              htmlFor="notes-textarea"
              className="block text-yellow-400 font-semibold mb-2"
            >
              {leadCaptureData.formLabels.notes}
            </label>
            <textarea
              id="notes-textarea"
              name="notes"
              value={formData.notes}
              onChange={(e) => handleFieldChange('notes', e.target.value)}
              onBlur={(e) => handleFieldBlur('notes', e.target.value)}
              rows={4}
              className={`w-full p-3 bg-gray-800/50 border rounded-lg text-white placeholder-gray-400 ornate-focus transition-all ${
                getFieldError('notes') ? 'border-red-400' : 'border-gray-600'
              }`}
              placeholder={leadCaptureData.placeholders.notes}
              aria-invalid={!isFieldValid('notes')}
              aria-describedby={getFieldError('notes') ? 'notes-error' : 'notes-help'}
            />
            <div id="notes-help" className="text-gray-400 text-sm mt-1">
              Share your dreams, traditions, and special moments you want us to capture
            </div>
            {getFieldError('notes') && (
              <div id="notes-error" className="form-error" role="alert">
                <AlertCircle className="w-4 h-4" />
                {getFieldError('notes')}
              </div>
            )}
          </div>

          <Button 
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black font-semibold py-4 text-lg accessible-button disabled:opacity-50 disabled:cursor-not-allowed"
            aria-describedby="submit-help"
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-black mr-2"></div>
                Preparing Your Sacred Moments...
              </>
            ) : (
              leadCaptureData.formLabels.submit
            )}
          </Button>
        </form>

        {/* Form Status Messages */}
        <div 
          ref={statusRef}
          className="text-center mt-6"
          role="status"
          aria-live="polite"
          tabIndex={-1}
        >
          {submitStatus === 'success' && (
            <div className="form-success text-center">
              <CheckCircle className="w-6 h-6 mx-auto mb-2" />
              <div className="text-lg font-semibold">Your Journey Begins! ✨</div>
              <div className="text-gray-300 mt-2">
                Thank you for trusting us with your precious moments. We'll reach out within 24 hours 
                with a personalized proposal crafted just for your family's celebration.
              </div>
            </div>
          )}
          
          {submitStatus === 'error' && (
            <div className="form-error text-center">
              <AlertCircle className="w-6 h-6 mx-auto mb-2" />
              <div className="text-lg font-semibold">We're Having a Small Issue</div>
              <div className="text-gray-300 mt-2">
                Don't worry - your information is safe! Please try again, or feel free to call us directly. 
                We're here to help make your celebration perfect.
              </div>
            </div>
          )}
          
          {submitStatus === 'idle' && (
            <div className="text-gray-400 text-sm" id="submit-help">
              {leadCaptureData.responseMessage}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SmartLeadCapture;
