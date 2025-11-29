import type { LucideIcon } from 'lucide-react'
import { Shield, Zap, Heart, Globe } from 'lucide-react'

export interface Value {
  icon: LucideIcon
  title: string
  description: string
}

export interface TeamMember {
  name: string
  role: string
  bio: string
}

export interface Milestone {
  year: string
  event: string
}

export interface Stat {
  label: string
  value: string
}

export const values: Value[] = [
  {
    icon: Shield,
    title: 'Security First',
    description: 'We prioritize the security and privacy of your data above everything else.',
  },
  {
    icon: Zap,
    title: 'Innovation',
    description: 'Constantly pushing boundaries to deliver cutting-edge cloud storage solutions.',
  },
  {
    icon: Heart,
    title: 'User-Centric',
    description: 'Every feature we build starts with understanding our users\' needs.',
  },
  {
    icon: Globe,
    title: 'Global Reach',
    description: 'Serving customers worldwide with reliable infrastructure and support.',
  },
]

export const team: TeamMember[] = [
  {
    name: 'Alex Thompson',
    role: 'CEO & Founder',
    bio: '10+ years in cloud infrastructure and enterprise software.',
  },
  {
    name: 'Maria Garcia',
    role: 'CTO',
    bio: 'Expert in distributed systems and security architecture.',
  },
  {
    name: 'David Kim',
    role: 'Head of Product',
    bio: 'Passionate about creating intuitive user experiences.',
  },
  {
    name: 'Sarah Johnson',
    role: 'Head of Engineering',
    bio: 'Building scalable systems that millions can rely on.',
  },
]

export const milestones: Milestone[] = [
  { year: '2020', event: 'Company Founded' },
  { year: '2021', event: 'First 10,000 Users' },
  { year: '2022', event: 'Enterprise Features Launched' },
  { year: '2023', event: '100,000+ Active Users' },
  { year: '2024', event: 'Global Expansion' },
]

export const stats: Stat[] = [
  { label: 'Active Users', value: '100K+' },
  { label: 'Files Stored', value: '1B+' },
  { label: 'Countries', value: '50+' },
  { label: 'Uptime', value: '99.9%' },
]

