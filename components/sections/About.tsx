'use client';

import { Code2, Layers, Users, Zap } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { aboutSummary, personalInfo } from '@/data/resume';

const strengths = [
  {
    icon: Layers,
    title: 'Frontend Architecture',
    description:
      'Designing scalable component systems, state management patterns, and performance-first UI architecture.',
  },
  {
    icon: Code2,
    title: 'React & Next.js Expert',
    description:
      'Deep expertise across the React ecosystem — hooks, context, Redux, Zustand, React Query, SSR, and beyond.',
  },
  {
    icon: Zap,
    title: 'Performance Engineering',
    description:
      'From bundle splits to render optimizations — writing code that ships fast and stays fast at scale.',
  },
  {
    icon: Users,
    title: 'Engineering Leadership',
    description:
      'Led teams, defined best practices, mentored engineers, and driven delivery across multi-team product initiatives.',
  },
];

export default function About() {
  return (
    <section
      id='about'
      className='section-base'
      style={{ backgroundColor: 'var(--bg-secondary)' }}
    >
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='grid lg:grid-cols-2 gap-16 items-start'>
          {/* Left: Avatar + quick facts */}
          <div className='flex flex-col items-center lg:items-start gap-8'>
            {/* Avatar */}
            <div className='relative'>
              <div
                className='w-48 h-48 rounded-3xl flex items-center justify-center text-6xl font-black shadow-2xl'
                style={{
                  background:
                    'linear-gradient(135deg, var(--hero-gradient-from), var(--hero-gradient-to))',
                  color: '#fff',
                }}
                aria-label='Akisha Mary initials'
              >
                AM
              </div>
              {/* Status badge */}
              <div
                className='absolute -bottom-3 -right-3 flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-semibold'
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border)',
                  color: 'var(--text-secondary)',
                }}
              >
                <span className='w-2 h-2 rounded-full bg-emerald-400 animate-pulse' />
                Open to Work
              </div>
            </div>

            {/* Quick facts */}
            <div
              className='w-full rounded-2xl border p-6 space-y-4'
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border)',
              }}
            >
              <h3
                className='text-sm font-semibold uppercase tracking-widest'
                style={{ color: 'var(--text-muted)' }}
              >
                Quick Facts
              </h3>
              {[
                { label: 'Experience', value: '8+ Years' },
                { label: 'Current Role', value: 'Lead Engineer @ QBurst' },
                { label: 'Core Stack', value: 'React · Next.js · TypeScript' },
                {
                  label: 'Domain',
                  value: 'Product Companies · SaaS · Healthcare',
                },
                { label: 'Location', value: personalInfo.location },
              ].map(({ label, value }) => (
                <div key={label} className='flex justify-between items-center'>
                  <span
                    className='text-sm'
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {label}
                  </span>
                  <span
                    className='text-sm font-medium text-right'
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Summary + strengths */}
          <div>
            <SectionHeading
              label='About Me'
              title='Engineering Excellence, Delivered.'
              subtitle={aboutSummary}
            />
          </div>
        </div>
        <div>
          <div className='grid sm:grid-cols-2 gap-4 mt-8'>
            {strengths.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className='glass-card p-5 rounded-2xl group cursor-default'
              >
                <div
                  className='w-10 h-10 rounded-xl flex items-center justify-center mb-3 transition-colors group-hover:bg-[var(--accent)] group-hover:text-white'
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    color: 'var(--accent)',
                  }}
                >
                  <Icon size={18} />
                </div>
                <h4
                  className='text-sm font-semibold mb-1.5'
                  style={{ color: 'var(--text-primary)' }}
                >
                  {title}
                </h4>
                <p
                  className='text-xs leading-relaxed'
                  style={{ color: 'var(--text-muted)' }}
                >
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
