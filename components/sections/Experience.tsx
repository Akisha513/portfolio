import SectionHeading from '@/components/ui/SectionHeading';
import { experiences } from '@/data/resume';
import { MapPin, Calendar } from 'lucide-react';

export default function Experience() {
  return (
    <section
      id='experience'
      className='section-base'
      style={{ backgroundColor: 'var(--bg-primary)' }}
    >
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <SectionHeading
          label='Experience'
          title='Career Timeline'
          subtitle='8+ years building production software — from engineer to team lead.'
        />

        <div className='relative max-w-3xl'>
          {/* Vertical spine */}
          <div
            className='absolute left-4 top-0 bottom-0 w-px'
            style={{
              background:
                'linear-gradient(to bottom, var(--accent), var(--accent)80, transparent)',
            }}
            aria-hidden
          />

          <div className='space-y-12 pl-14'>
            {experiences.map((exp, idx) => (
              <article
                key={exp.company}
                className='relative'
                id={`exp-${idx}`}
                aria-label={`${exp.role} at ${exp.company}`}
              >
                {/* Dot */}
                <div
                  className='absolute -left-10 top-1 w-3 h-3 rounded-full border-2 ring-4 ring-inset'
                  style={{
                    backgroundColor: 'var(--accent)',
                    borderColor: 'var(--bg-primary)',
                    boxShadow: '0 0 0 16px var(--bg-primary)',
                  }}
                  aria-hidden
                />

                {/* Card */}
                <div className='glass-card rounded-2xl p-6 group'>
                  {/* Header */}
                  <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4'>
                    <div>
                      <h3
                        className='text-lg font-bold'
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {exp.role}
                      </h3>
                      <p
                        className='text-sm font-semibold mt-0.5'
                        style={{ color: 'var(--accent)' }}
                      >
                        {exp.company}
                      </p>
                    </div>

                    <div className='flex flex-col sm:items-end gap-1'>
                      <div
                        className='inline-flex items-center gap-1.5 text-xs'
                        style={{ color: 'var(--text-muted)' }}
                      >
                        <Calendar size={12} />
                        {exp.period}
                      </div>
                      <div
                        className='inline-flex items-center gap-1.5 text-xs'
                        style={{ color: 'var(--text-muted)' }}
                      >
                        <MapPin size={12} />
                        {exp.location}
                      </div>
                    </div>
                  </div>

                  {/* Highlights */}
                  <ul className='space-y-2'>
                    {exp.highlights.map((point) => (
                      <li
                        key={point}
                        className='flex items-start gap-2.5 text-sm leading-relaxed'
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        <span
                          className='mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 transition-colors'
                          style={{ backgroundColor: 'var(--accent)' }}
                          aria-hidden
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}

            {/* Education */}
            <article
              className='relative'
              id='education'
              aria-label='Education: Bachelor of Engineering'
            >
              <div
                className='absolute -left-10 top-1 w-3 h-3 rounded-full border-2'
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  borderColor: 'var(--border)',
                }}
                aria-hidden
              />
              <div
                className='rounded-2xl border p-6'
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--bg-secondary)',
                }}
              >
                <div className='flex items-center gap-2 mb-1'>
                  <span
                    className='text-xs font-semibold uppercase tracking-widest'
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Education
                  </span>
                </div>
                <h3
                  className='text-base font-bold'
                  style={{ color: 'var(--text-primary)' }}
                >
                  B.E. Electronics & Communication Engineering
                </h3>
                <p
                  className='text-sm mt-0.5'
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Mar Ephraem College of Engineering, Anna University
                </p>
                <p
                  className='text-xs mt-1'
                  style={{ color: 'var(--text-muted)' }}
                >
                  Graduated 2017
                </p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
