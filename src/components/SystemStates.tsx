import React from 'react';
import { AlertTriangle, CheckCircle, Info, Heart, Camera, Star, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SystemStateProps {
  type: 'error' | 'success' | 'info' | 'warning';
  title: string;
  message: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  culturalContext?: 'wedding' | 'celebration' | 'family' | 'general';
}

const getIconAndColors = (type: SystemStateProps['type']) => {
  switch (type) {
    case 'error':
      return {
        icon: AlertTriangle,
        iconColor: 'text-red-400',
        borderColor: 'border-red-400/30',
        bgGradient: 'from-red-900/20 via-black to-black',
      };
    case 'success':
      return {
        icon: CheckCircle,
        iconColor: 'text-green-400',
        borderColor: 'border-green-400/30',
        bgGradient: 'from-green-900/20 via-black to-black',
      };
    case 'warning':
      return {
        icon: AlertTriangle,
        iconColor: 'text-yellow-400',
        borderColor: 'border-yellow-400/30',
        bgGradient: 'from-yellow-900/20 via-black to-black',
      };
    case 'info':
    default:
      return {
        icon: Info,
        iconColor: 'text-blue-400',
        borderColor: 'border-blue-400/30',
        bgGradient: 'from-blue-900/20 via-black to-black',
      };
  }
};

const getCulturalDecorations = (context: SystemStateProps['culturalContext']) => {
  switch (context) {
    case 'wedding':
      return {
        decorativeIcon: Heart,
        pattern: 'cultural-pattern',
        message: 'Every love story deserves to be captured perfectly',
      };
    case 'celebration':
      return {
        decorativeIcon: Star,
        pattern: 'cultural-pattern',
        message: 'Celebrations are meant to be remembered forever',
      };
    case 'family':
      return {
        decorativeIcon: Camera,
        pattern: 'cultural-pattern',
        message: 'Family moments are the most precious treasures',
      };
    default:
      return {
        decorativeIcon: Sparkles,
        pattern: '',
        message: 'Your story matters to us',
      };
  }
};

export const SystemState: React.FC<SystemStateProps> = ({
  type,
  title,
  message,
  action,
  culturalContext = 'general',
}) => {
  const { icon: Icon, iconColor, borderColor, bgGradient } = getIconAndColors(type);
  const { decorativeIcon: DecorativeIcon, pattern, message: culturalMessage } = getCulturalDecorations(culturalContext);

  return (
    <div className={`relative p-8 rounded-lg bg-gradient-to-br ${bgGradient} ornate-border ${pattern} max-w-md mx-auto`}>
      {/* Decorative corner elements */}
      <div className="absolute -top-1 -left-1 w-4 h-4 border-l-2 border-t-2 border-yellow-400/40"></div>
      <div className="absolute -top-1 -right-1 w-4 h-4 border-r-2 border-t-2 border-yellow-400/40"></div>
      <div className="absolute -bottom-1 -left-1 w-4 h-4 border-l-2 border-b-2 border-yellow-400/40"></div>
      <div className="absolute -bottom-1 -right-1 w-4 h-4 border-r-2 border-b-2 border-yellow-400/40"></div>

      <div className="text-center space-y-4">
        {/* Main icon with decorative elements */}
        <div className="relative inline-flex items-center justify-center">
          <div className={`w-16 h-16 rounded-full bg-gradient-to-br from-gray-800 to-gray-900 ${borderColor} border-2 flex items-center justify-center`}>
            <Icon className={`w-8 h-8 ${iconColor}`} />
          </div>
          
          {/* Cultural decorative icon */}
          <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-yellow-400/20 flex items-center justify-center">
            <DecorativeIcon className="w-3 h-3 text-yellow-400" />
          </div>
        </div>

        {/* Title with ornate styling */}
        <h3 className="text-xl font-ballet gold-text-gradient relative">
          {title}
          <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-16 h-0.5 bg-gradient-to-r from-transparent via-yellow-400/60 to-transparent"></div>
        </h3>

        {/* Main message */}
        <p className="text-gray-300 font-playfair leading-relaxed">
          {message}
        </p>

        {/* Cultural context message */}
        {culturalContext !== 'general' && (
          <p className="text-sm text-yellow-400/80 font-playfair italic">
            {culturalMessage}
          </p>
        )}

        {/* Action button */}
        {action && (
          <div className="pt-2">
            <Button
              variant="ornate-outline"
              size="sm"
              onClick={action.onClick}
              className="font-playfair"
            >
              {action.label}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

// Specialized components for common use cases
export const WeddingError: React.FC<{
  title?: string;
  message?: string;
  onRetry?: () => void;
}> = ({
  title = "A moment of patience, please",
  message = "We're having trouble loading your beautiful memories. Let's try again together.",
  onRetry,
}) => (
  <SystemState
    type="error"
    title={title}
    message={message}
    culturalContext="wedding"
    action={onRetry ? { label: "Try Again", onClick: onRetry } : undefined}
  />
);

export const CelebrationSuccess: React.FC<{
  title?: string;
  message?: string;
  onContinue?: () => void;
}> = ({
  title = "Beautiful! Your story continues",
  message = "Your precious moments have been saved successfully. Every celebration deserves to be remembered.",
  onContinue,
}) => (
  <SystemState
    type="success"
    title={title}
    message={message}
    culturalContext="celebration"
    action={onContinue ? { label: "Continue", onClick: onContinue } : undefined}
  />
);

export const FamilyInfo: React.FC<{
  title?: string;
  message?: string;
  onAcknowledge?: () => void;
}> = ({
  title = "A gentle reminder",
  message = "Family moments are precious. We're here to help you preserve every smile, every laugh, every loving glance.",
  onAcknowledge,
}) => (
  <SystemState
    type="info"
    title={title}
    message={message}
    culturalContext="family"
    action={onAcknowledge ? { label: "I Understand", onClick: onAcknowledge } : undefined}
  />
);

// Loading state with cultural warmth
export const CulturalLoadingMessage: React.FC<{
  context?: 'wedding' | 'celebration' | 'family';
  customMessage?: string;
}> = ({ context = 'wedding', customMessage }) => {
  const messages = {
    wedding: "Preparing your love story with care...",
    celebration: "Gathering your joyful moments...",
    family: "Collecting your precious family memories...",
  };

  return (
    <div className="text-center py-8">
      <div className="relative inline-block mb-4">
        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-400 animate-spin ornate-border-deluxe">
          <div className="absolute inset-1 rounded-full bg-black flex items-center justify-center">
            <Heart className="w-5 h-5 text-yellow-400" />
          </div>
        </div>
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400/40 rounded-full animate-pulse"></div>
      </div>
      
      <p className="text-gray-700 font-playfair italic">
        {customMessage || messages[context]}
      </p>
    </div>
  );
};

