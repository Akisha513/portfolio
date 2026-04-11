'use client';

import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

// const LinkedinIcon = () => (
//   <svg
//     viewBox='0 0 24 24'
//     width='18'
//     height='18'
//     fill='currentColor'
//     aria-hidden='true'
//   >
//     <path d='M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z' />
//     <rect x='2' y='9' width='4' height='12' />
//     <circle cx='4' cy='4' r='2' />
//   </svg>
// );

// const GithubIcon = () => (
//   <svg
//     viewBox='0 0 24 24'
//     width='18'
//     height='18'
//     fill='currentColor'
//     aria-hidden='true'
//   >
//     <path d='M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z' />
//   </svg>
// );
import { personalInfo } from '@/data/resume';
import GithubIcon from '../ui/GithubIcon';
import { LinkedInIcon } from '../ui/LinkedInIcon';

const roles = [
  'Lead Frontend Engineer',
  'React & Next.js Specialist',
  'Full-Stack Architect',
  'Engineering Team Lead',
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (typing) {
      if (displayed.length < current.length) {
        timeout = setTimeout(() => {
          setDisplayed(current.slice(0, displayed.length + 1));
        }, 60);
      } else {
        timeout = setTimeout(() => setTyping(false), 2000);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => {
          setDisplayed(displayed.slice(0, -1));
        }, 35);
      } else {
        setRoleIndex((i) => (i + 1) % roles.length);
        setTyping(true);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayed, typing, roleIndex]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id='hero'
      className='relative min-h-screen flex items-center justify-center overflow-hidden'
      style={{ backgroundColor: 'var(--bg-primary)' }}
    >
      {/* Background orbs */}
      <div
        className='absolute top-1/4 -left-32 w-[480px] h-[480px] rounded-full opacity-20 blur-3xl pointer-events-none'
        style={{
          background:
            'radial-gradient(circle, var(--hero-gradient-from), transparent)',
        }}
        aria-hidden
      />
      <div
        className='absolute bottom-1/4 -right-32 w-[400px] h-[400px] rounded-full opacity-15 blur-3xl pointer-events-none'
        style={{
          background:
            'radial-gradient(circle, var(--hero-gradient-to), transparent)',
        }}
        aria-hidden
      />

      {/* Grid pattern */}
      <div
        className='absolute inset-0 opacity-[0.03] pointer-events-none'
        style={{
          backgroundImage:
            'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
        aria-hidden
      />

      <div className='relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center'>
        {/* Eyebrow */}
        <div
          className='inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs font-semibold tracking-widest uppercase mb-8 animate-fade-in'
          style={{
            borderColor: 'var(--accent)',
            color: 'var(--accent)',
            backgroundColor: 'var(--accent)1a',
          }}
        >
          <span className='w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse' />
          Available for Senior Roles
        </div>

        {/* Name */}
        <h1
          className='text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight mb-6 animate-slide-up'
          style={{
            color: 'var(--text-primary)',
            animationDelay: '0.1s',
            animationFillMode: 'both',
          }}
        >
          <span className='gradient-text'>{personalInfo.name}</span>
        </h1>

        {/* Typewriter */}
        <div
          className='h-10 md:h-12 flex items-center justify-center mb-6'
          style={{ animationDelay: '0.2s', animationFillMode: 'both' }}
        >
          <p
            className='text-xl md:text-2xl font-semibold font-mono'
            style={{ color: 'var(--text-secondary)' }}
            aria-label={`Role: ${roles[roleIndex]}`}
          >
            <span>{displayed}</span>
            <span
              className='inline-block w-0.5 h-6 ml-1 animate-pulse'
              style={{
                backgroundColor: 'var(--accent)',
                verticalAlign: 'middle',
              }}
            />
          </p>
        </div>

        {/* Tagline */}
        <p
          className='text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-12 animate-slide-up'
          style={{
            color: 'var(--text-secondary)',
            animationDelay: '0.3s',
            animationFillMode: 'both',
          }}
        >
          {personalInfo.tagline}
        </p>

        {/* Stats row */}
        <div
          className='flex flex-wrap items-center justify-center gap-8 mb-12 animate-fade-in'
          style={{ animationDelay: '0.4s', animationFillMode: 'both' }}
        >
          {[
            { value: '8+', label: 'Years Exp.' },
            { value: '3+', label: 'Teams Led' },
            { value: '6+', label: 'Products Built' },
          ].map(({ value, label }) => (
            <div key={label} className='text-center'>
              <div className='text-3xl font-black gradient-text'>{value}</div>
              <div
                className='text-xs font-medium mt-1'
                style={{ color: 'var(--text-muted)' }}
              >
                {label}
              </div>
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div
          className='flex flex-wrap items-center justify-center gap-4 animate-slide-up'
          style={{ animationDelay: '0.5s', animationFillMode: 'both' }}
        >
          <button
            onClick={() => scrollTo('projects')}
            className='group inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all hover:opacity-90 active:scale-95 shadow-lg'
            style={{ background: 'var(--accent)', color: '#fff' }}
            id='hero-view-projects'
            aria-label='View my projects'
          >
            View Projects
            <ArrowRight
              size={16}
              className='transition-transform group-hover:translate-x-1'
            />
          </button>

          <button
            onClick={() => scrollTo('contact')}
            className='inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all border hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-95'
            style={{
              borderColor: 'var(--border)',
              color: 'var(--text-secondary)',
            }}
            id='hero-contact-me'
            aria-label='Contact Akisha Mary'
          >
            Contact Me
          </button>
        </div>

        {/* Social links */}
        <div
          className='flex items-center justify-center gap-4 mt-10 animate-fade-in'
          style={{ animationDelay: '0.6s', animationFillMode: 'both' }}
        >
          <a
            href={personalInfo.github}
            target='_blank'
            rel='noopener noreferrer'
            aria-label='GitHub Profile'
            className='p-2.5 rounded-xl border transition-all hover:border-[var(--accent)] hover:text-[var(--accent)]'
            style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}
          >
            <GithubIcon />
          </a>
          <a
            href={personalInfo.linkedin}
            target='_blank'
            rel='noopener noreferrer'
            aria-label='LinkedIn Profile'
            className='p-2.5 rounded-xl border transition-all hover:border-[var(--accent)] hover:text-[var(--accent)]'
            style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}
          >
            <LinkedInIcon />
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      {/* <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs" style={{ color: "var(--text-muted)" }}>Scroll</span>
        <div
          className="w-5 h-8 rounded-full border-2 flex items-start justify-center pt-1.5"
          style={{ borderColor: "var(--border)" }}
        >
          <div
            className="w-1 h-2 rounded-full animate-bounce"
            style={{ backgroundColor: "var(--accent)" }}
          />
        </div>
      </div> */}
    </section>
  );
}
