// Centralized icon system - only import what we actually use
// This reduces bundle size by avoiding importing the entire lucide-react library

export {
  Users,
  Heart,
  Star,
  ChevronRight,
  Camera,
  TrendingUp,
  X,
  Check,
  Calendar,
  Target,
  MapPin,
  Eye,
  DollarSign,
  Circle,
  ChevronLeft,
  MessageCircle,
  Crown,
  ChevronDown,
  Award,
  Zap,
  Share2,
  Search,
  Play,
  Phone,
  MoreHorizontal,
  Mail,
  Instagram,
  Plus,
  PanelLeft,
  Menu,
  GripVertical,
  GraduationCap,
  Globe,
  Gift,
  Filter,
  Dot,
  Clock,
  ChevronUp,
  Building,
  Briefcase,
  Brain,
  ArrowRight,
  ArrowLeft,
  Plane,
  Home,
  Sunset,
  Video,
} from 'lucide-react';

// Icon size constants for consistency
export const ICON_SIZES = {
  xs: 12,
  sm: 16,
  md: 20,
  lg: 24,
  xl: 32,
} as const;

export type IconSize = keyof typeof ICON_SIZES;

