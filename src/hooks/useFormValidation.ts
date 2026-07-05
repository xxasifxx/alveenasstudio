import { useState, useCallback, useEffect } from 'react';

export interface ValidationRule {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  custom?: (value: string) => boolean;
  mobileOptimized?: boolean; // Mobile-specific validation behavior
}

export interface ValidationRules {
  [key: string]: ValidationRule;
}

export interface ValidationErrors {
  [key: string]: string;
}

export interface CulturalValidationMessages {
  [key: string]: {
    required: string;
    minLength: string;
    maxLength: string;
    pattern: string;
    custom: string;
  };
}

// Culturally warm validation messages for South Asian families
const culturalMessages: CulturalValidationMessages = {
  name: {
    required: "We'd love to know what to call you! Please share your beautiful name with us.",
    minLength: "Your name seems a bit short - could you share your full name so we can address you properly?",
    maxLength: "That's quite a distinguished name! Could you perhaps use a shorter version for our forms?",
    pattern: "Please use only letters and spaces in your name - we want to make sure we pronounce it correctly!",
    custom: "We want to make sure we have your name just right - could you check the spelling?"
  },
  email: {
    required: "We'll need your email to send you beautiful previews of your photos! Please share it with us.",
    minLength: "That email seems a bit short - could you double-check it for us?",
    maxLength: "That's quite a long email address! Could you verify it's correct?",
    pattern: "We want to make sure we can reach you! Please check that your email format is correct (like name@example.com).",
    custom: "Let's make sure we can send you those precious memories - please verify your email address."
  },
  phone: {
    required: "We'd love to call you to discuss your special day! Please share your phone number.",
    minLength: "That phone number seems a bit short - could you include the full number with area code?",
    maxLength: "That's quite a long number! Could you check if it includes any extra digits?",
    pattern: "Please use a valid Pakistani phone format like +92 327 532 4081 or 0300 1234567.",
    custom: "We want to make sure we can reach you for your consultation - please verify your phone number."
  },
  eventType: {
    required: "We're excited to learn about your celebration! Please let us know what type of photography you need.",
    minLength: "",
    maxLength: "",
    pattern: "",
    custom: "Please select the type of photography that best matches your special occasion."
  },
  eventDate: {
    required: "When is your special day? We'd love to mark our calendars!",
    minLength: "",
    maxLength: "",
    pattern: "Please select a valid date for your event.",
    custom: "Please choose a date that works for your celebration."
  },
  budget: {
    required: "Understanding your budget helps us create the perfect package for your family.",
    minLength: "",
    maxLength: "",
    pattern: "",
    custom: "Please select a budget range that feels comfortable for your family."
  },
  notes: {
    required: "We'd love to hear about your vision! Please share some details about your special day.",
    minLength: "Could you tell us a bit more about your vision? Even a few more words would help us understand better.",
    maxLength: "We love hearing all the details, but could you summarize your main points for us?",
    pattern: "",
    custom: "Please share your thoughts about your special celebration with us."
  }
};

export const useFormValidation = (rules: ValidationRules) => {
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});

  const validateField = useCallback((name: string, value: string): string => {
    const rule = rules[name];
    if (!rule) return '';

    const messages = culturalMessages[name] || culturalMessages.name;

    // Required validation
    if (rule.required && (!value || value.trim() === '')) {
      return messages.required;
    }

    // Skip other validations if field is empty and not required
    if (!value || value.trim() === '') {
      return '';
    }

    // Min length validation
    if (rule.minLength && value.length < rule.minLength) {
      return messages.minLength;
    }

    // Max length validation
    if (rule.maxLength && value.length > rule.maxLength) {
      return messages.maxLength;
    }

    // Pattern validation
    if (rule.pattern && !rule.pattern.test(value)) {
      return messages.pattern;
    }

    // Custom validation
    if (rule.custom && !rule.custom(value)) {
      return messages.custom;
    }

    return '';
  }, [rules]);

  const validateForm = useCallback((formData: { [key: string]: string }): boolean => {
    const newErrors: ValidationErrors = {};
    let isValid = true;

    Object.keys(rules).forEach(fieldName => {
      const error = validateField(fieldName, formData[fieldName] || '');
      if (error) {
        newErrors[fieldName] = error;
        isValid = false;
      }
    });

    setErrors(newErrors);
    return isValid;
  }, [rules, validateField]);

  const validateSingleField = useCallback((name: string, value: string) => {
    const error = validateField(name, value);
    setErrors(prev => ({
      ...prev,
      [name]: error
    }));
    return error === '';
  }, [validateField]);

  const setFieldTouched = useCallback((name: string) => {
    setTouched(prev => ({
      ...prev,
      [name]: true
    }));
  }, []);

  const clearErrors = useCallback(() => {
    setErrors({});
    setTouched({});
  }, []);

  const getFieldError = useCallback((name: string): string => {
    return touched[name] ? errors[name] || '' : '';
  }, [errors, touched]);

  const isFieldValid = useCallback((name: string): boolean => {
    return !errors[name];
  }, [errors]);

  // Mobile-specific utilities
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Mobile-optimized error display (shorter, more concise messages)
  const getMobileError = useCallback((name: string): string => {
    const error = getFieldError(name);
    if (!error || !isMobile) return error;
    
    // Provide shorter error messages for mobile
    const mobileMessages: { [key: string]: string } = {
      "We'd love to know what to call you! Please share your beautiful name with us.": "Please enter your name",
      "We'll need your email to send you beautiful previews of your photos! Please share it with us.": "Please enter your email",
      "We'd love to call you to discuss your special day! Please share your phone number.": "Please enter your phone number",
      "Please use a valid Pakistani phone format like +92 327 532 4081 or 0300 1234567.": "Invalid phone format",
      "We want to make sure we can reach you! Please check that your email format is correct (like name@example.com).": "Invalid email format"
    };
    
    return mobileMessages[error] || error;
  }, [getFieldError, isMobile]);

  // Mobile-specific validation timing (less aggressive on mobile)
  const validateWithMobileDelay = useCallback((name: string, value: string) => {
    if (isMobile) {
      // Add slight delay for mobile to avoid aggressive validation during typing
      setTimeout(() => validateSingleField(name, value), 500);
    } else {
      validateSingleField(name, value);
    }
  }, [isMobile, validateSingleField]);

  return {
    errors,
    touched,
    validateForm,
    validateSingleField,
    setFieldTouched,
    clearErrors,
    getFieldError,
    isFieldValid,
    // Mobile-specific enhancements
    isMobile,
    getMobileError,
    validateWithMobileDelay
  };
};

// Common validation patterns
export const validationPatterns = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  phone: /^(\+92|0)?[0-9]{10}$/,
  name: /^[a-zA-Z\s\u0600-\u06FF\u0750-\u077F]+$/, // Includes Arabic/Urdu characters
};

// Common validation rules with mobile optimization
export const commonValidationRules: ValidationRules = {
  name: {
    required: true,
    minLength: 2,
    maxLength: 50,
    pattern: validationPatterns.name,
    mobileOptimized: true
  },
  email: {
    required: true,
    pattern: validationPatterns.email,
    mobileOptimized: true
  },
  phone: {
    required: true,
    pattern: validationPatterns.phone,
    mobileOptimized: true
  },
  eventType: {
    required: true,
    mobileOptimized: true
  },
  notes: {
    minLength: 10,
    maxLength: 500,
    mobileOptimized: true
  }
};

// Mobile-specific validation rules (more lenient for mobile UX)
export const mobileValidationRules: ValidationRules = {
  name: {
    required: true,
    minLength: 1, // More lenient on mobile
    maxLength: 50,
    pattern: validationPatterns.name,
    mobileOptimized: true
  },
  email: {
    required: true,
    pattern: validationPatterns.email,
    mobileOptimized: true
  },
  phone: {
    required: true,
    pattern: /^(\+92|0)?[0-9]{10,11}$/, // Slightly more flexible for mobile
    mobileOptimized: true
  },
  eventType: {
    required: true,
    mobileOptimized: true
  },
  notes: {
    minLength: 5, // Shorter minimum for mobile
    maxLength: 300, // Shorter maximum for mobile
    mobileOptimized: true
  }
};
