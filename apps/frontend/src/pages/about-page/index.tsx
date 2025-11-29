import { SEO } from '@/components/seo'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ShowIf } from '@/components/reusable/show-if'
import { Users, Target, Award, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getRoutePath } from '@/config/get-route-path'
import { values, team, milestones, stats } from './data/about-page-data'

export default function AboutPage() {

  return (
    <>
      <SEO title='About Us - CloudSync Pro' description="Learn about CloudSync Pro, our mission, values, and the team behind the world's most trusted cloud storage platform." />
      
      {/* Hero Section */}
      <section className='relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/10 min-h-screen flex items-center'>
        <div className='container mx-auto px-4 sm:px-6 lg:px-8 py-20'>
          <div className='max-w-4xl mx-auto text-center'>
            <h1 className='text-5xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent'>
              About CloudSync Pro
            </h1>
            <p className='text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto'>
              We're on a mission to make secure, reliable cloud storage accessible to everyone. 
              Founded in 2020, we've grown to serve over 100,000 users worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className='py-20 bg-background'>
        <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='max-w-4xl mx-auto'>
            <div className='text-center mb-12'>
              <Target className='h-16 w-16 text-primary mx-auto mb-4' />
              <h2 className='text-4xl font-bold mb-4'>Our Mission</h2>
            </div>
            <Card className='p-8'>
              <p className='text-lg text-muted-foreground leading-relaxed mb-6'>
                At CloudSync Pro, we believe that everyone deserves secure, reliable, and easy-to-use cloud storage. 
                Our mission is to empower individuals and businesses to store, sync, and share their files with confidence, 
                knowing their data is protected by enterprise-grade security.
              </p>
              <p className='text-lg text-muted-foreground leading-relaxed'>
                We're committed to continuous innovation, putting our users first, and maintaining the highest standards 
                of security and privacy. Every feature we build, every service we offer, is designed with one goal in mind: 
                making file management simple, secure, and seamless.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className='py-20 bg-muted/30'>
        <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='text-center mb-16'>
            <h2 className='text-4xl font-bold mb-4'>Our Values</h2>
            <p className='text-xl text-muted-foreground max-w-2xl mx-auto'>
              The principles that guide everything we do
            </p>
          </div>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto'>
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <Card key={index} className='p-6 text-center hover:shadow-lg transition-shadow'>
                  <div className='flex justify-center mb-4'>
                    <div className='p-3 rounded-lg bg-primary/10'>
                      <Icon className='h-6 w-6 text-primary' />
                    </div>
                  </div>
                  <h3 className='text-xl font-semibold mb-2'>{value.title}</h3>
                  <p className='text-muted-foreground text-sm'>{value.description}</p>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className='py-20 bg-background'>
        <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='text-center mb-16'>
            <Users className='h-16 w-16 text-primary mx-auto mb-4' />
            <h2 className='text-4xl font-bold mb-4'>Meet Our Team</h2>
            <p className='text-xl text-muted-foreground max-w-2xl mx-auto'>
              The passionate people building the future of cloud storage
            </p>
          </div>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto'>
            {team.map((member, index) => (
              <Card key={index} className='p-6 text-center hover:shadow-lg transition-shadow'>
                <div className='w-24 h-24 rounded-full bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center'>
                  <Users className='h-12 w-12 text-primary' />
                </div>
                <h3 className='text-xl font-semibold mb-1'>{member.name}</h3>
                <p className='text-primary mb-3'>{member.role}</p>
                <p className='text-sm text-muted-foreground'>{member.bio}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className='py-20 bg-muted/30'>
        <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='text-center mb-16'>
            <Award className='h-16 w-16 text-primary mx-auto mb-4' />
            <h2 className='text-4xl font-bold mb-4'>Our Journey</h2>
            <p className='text-xl text-muted-foreground max-w-2xl mx-auto'>
              Key milestones in our growth story
            </p>
          </div>
          <div className='max-w-3xl mx-auto'>
            <div className='space-y-8'>
              {milestones.map((milestone, index) => (
                <div key={index} className='flex gap-6'>
                  <div className='flex-shrink-0'>
                    <div className='w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg'>
                      {milestone.year}
                    </div>
                  </div>
                  <Card className='flex-1 p-6'>
                    <h3 className='text-xl font-semibold mb-2'>{milestone.event}</h3>
                    <p className='text-muted-foreground'>
                      A significant milestone in our company's growth and development.
                    </p>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className='py-20 bg-background'>
        <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='grid grid-cols-1 md:grid-cols-4 gap-8 max-w-5xl mx-auto'>
            {stats.map((stat, index) => (
              <Card key={index} className='p-6 text-center'>
                <div className='text-4xl font-bold text-primary mb-2'>{stat.value}</div>
                <div className='text-muted-foreground'>{stat.label}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className='py-20 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground'>
        <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='max-w-3xl mx-auto text-center'>
            <h2 className='text-4xl font-bold mb-4'>Join Us on This Journey</h2>
            <p className='text-xl mb-8 opacity-90'>
              Be part of the future of cloud storage. Start your free trial today.
            </p>
            <div className='flex flex-col sm:flex-row gap-4 justify-center'>
              <Button size='lg' variant='secondary' className='text-lg px-8'>
                Get Started
                <ArrowRight className='ml-2 h-5 w-5' />
              </Button>
              <Button 
                size='lg' 
                variant='outline' 
                className='text-lg px-8 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary'
                asChild
              >
                <Link to={getRoutePath('home')}>Back to Home</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
