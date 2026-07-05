import emailjs from '@emailjs/browser';

// EmailJS configuration
const EMAILJS_SERVICE_ID = 'service_weddingphotos';
const EMAILJS_TEMPLATE_ID = 'template_inquiry';
const EMAILJS_PUBLIC_KEY = 'CmYpEVB4kRKewdBwR';

// Initialize EmailJS
emailjs.init(EMAILJS_PUBLIC_KEY);

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate?: string;
  budget?: string;
  message: string;
  packageDetails?: string;
  source?: string;
}

export interface EmailResponse {
  success: boolean;
  message: string;
  error?: any;
}

/**
 * Send photography inquiry email using EmailJS
 * @param formData Contact form data
 * @returns Promise with success status and message
 */
export const sendInquiryEmail = async (formData: ContactFormData): Promise<EmailResponse> => {
  try {
    // Prepare email template parameters
    const templateParams = {
      to_name: 'Alveena Asif',
      to_email: 'ooasifoo@gmail.com',
      from_name: formData.name,
      from_email: formData.email,
      phone: formData.phone,
      event_type: formData.eventType,
      event_date: formData.eventDate || 'Not specified',
      budget: formData.budget || 'Not specified',
      message: formData.message,
      package_details: formData.packageDetails || 'Standard inquiry',
      source: formData.source || 'Website contact form',
      inquiry_date: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    console.log('Sending email with params:', templateParams);

    const result = await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      templateParams
    );

    console.log('Email sent successfully:', result);

    return {
      success: true,
      message: 'Your inquiry has been sent successfully! We\'ll respond within 24 hours.'
    };

  } catch (error) {
    console.error('Failed to send email:', error);
    
    return {
      success: false,
      message: 'Failed to send email. Please try WhatsApp or call directly.',
      error
    };
  }
};

/**
 * Send auto-reply confirmation email to customer
 * @param customerEmail Customer's email address
 * @param customerName Customer's name
 * @returns Promise with success status
 */
export const sendAutoReply = async (customerEmail: string, customerName: string): Promise<boolean> => {
  try {
    const templateParams = {
      to_email: customerEmail,
      to_name: customerName,
      photographer_name: 'Alveena Asif',
      response_time: '24 hours',
      whatsapp_number: '+92 327 532 4081',
      instagram: '@alveenaasif'
    };

    await emailjs.send(
      EMAILJS_SERVICE_ID,
      'template_auto_reply',
      templateParams
    );

    return true;
  } catch (error) {
    console.error('Failed to send auto-reply:', error);
    return false;
  }
};