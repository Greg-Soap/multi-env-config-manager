import type { LucideIcon } from 'lucide-react'
import { Cloud, Shield, Zap, Globe, Lock, CheckCircle2 } from 'lucide-react'

export interface Feature {
  icon: LucideIcon
  title: string
  description: string
}

export interface PricingPlan {
  name: string
  price: string
  period: string
  features: string[]
  popular: boolean
}

export interface Testimonial {
  name: string
  role: string
  content: string
  rating: number
}

export const features: Feature[] = [
  {
    icon: Cloud,
    title: 'Cloud Storage',
    description: 'Store and sync your files across all devices with unlimited cloud storage.',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'Bank-level encryption and security protocols to keep your data safe.',
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Real-time synchronization with blazing fast upload and download speeds.',
  },
  {
    icon: Globe,
    title: 'Global Access',
    description: 'Access your files from anywhere in the world, on any device.',
  },
  {
    icon: Lock,
    title: 'Privacy First',
    description: 'Your data is encrypted end-to-end. We never access your files.',
  },
  {
    icon: CheckCircle2,
    title: 'Reliable Backup',
    description: 'Automatic backups ensure you never lose your important files.',
  },
]

export const plans: PricingPlan[] = [
  {
    name: 'Starter',
    price: '$9',
    period: '/month',
    features: ['100 GB Storage', '5 Devices', 'Basic Support', 'File Sharing'],
    popular: false,
  },
  {
    name: 'Professional',
    price: '$19',
    period: '/month',
    features: ['1 TB Storage', 'Unlimited Devices', 'Priority Support', 'Advanced Sharing', 'Version History'],
    popular: true,
  },
  {
    name: 'Enterprise',
    price: '$49',
    period: '/month',
    features: ['10 TB Storage', 'Unlimited Devices', '24/7 Support', 'Team Collaboration', 'Admin Controls', 'Custom Integration'],
    popular: false,
  },
]

export const testimonials: Testimonial[] = [
  {
    name: 'Sarah Johnson',
    role: 'CEO, TechStart Inc.',
    content: 'CloudSync Pro has transformed how our team collaborates. The real-time sync is incredible!',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    role: 'Freelance Designer',
    content: 'As a designer, I need fast access to my files everywhere. CloudSync Pro delivers perfectly.',
    rating: 5,
  },
  {
    name: 'Emily Rodriguez',
    role: 'Marketing Director',
    content: 'The security features give us peace of mind. Highly recommended for businesses.',
    rating: 5,
  },
]

export const howItWorksSteps = [
  { step: '1', title: 'Sign Up', description: 'Create your free account in less than a minute' },
  { step: '2', title: 'Upload Files', description: 'Drag and drop your files or sync existing folders' },
  { step: '3', title: 'Access Anywhere', description: 'Your files are automatically synced across all devices' },
]

