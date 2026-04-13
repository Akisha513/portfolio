import { Mail, Phone, ArrowUpRight } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { personalInfo } from '@/data/resume';
import GithubIcon from '../ui/GithubIcon';

const LinkedinIcon = () => (
  <svg
    viewBox='0 0 24 24'
    width='18'
    height='18'
    fill='currentColor'
    aria-hidden='true'
  >
    <path d='M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z' />
    <rect x='2' y='9' width='4' height='12' />
    <circle cx='4' cy='4' r='2' />
  </svg>
);

const contactLinks = [
  {
    icon: Mail,
    label: 'Email',
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    description: 'Best for project enquiries',
    id: 'contact-email',
  },
  {
    icon: LinkedinIcon,
    label: 'LinkedIn',
    value: 'linkedin.com/in/akisha-mary',
    href: personalInfo.linkedin,
    description: 'Connect professionally',
    id: 'contact-linkedin',
  },
  {
    icon: GithubIcon,
    label: 'GitHub',
    value: 'github.com/akisha-mary',
    href: personalInfo.github,
    description: 'Explore my code',
    id: 'contact-github',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone}`,
    description: 'Quick conversation',
    id: 'contact-phone',
  },
];

export default function Contact() {
  return (
    <section
      id='contact'
      className='section-base'
      style={{ backgroundColor: 'var(--bg-primary)' }}
    >
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <SectionHeading
          label='Contact'
          title="Let's Build Something Great"
          subtitle="I'm currently open to senior frontend / fullstack roles at product companies. Reach out — I'd love to connect."
          centered
        />

        {/* Main CTA card */}
        <div
          className='relative rounded-3xl p-8 sm:p-12 mb-10 overflow-hidden text-center max-w-2xl mx-auto'
          style={{
            background:
              'linear-gradient(135deg, var(--hero-gradient-from), var(--hero-gradient-to))',
          }}
        >
          {/* Decorative orbs */}
          <div
            className='absolute top-0 right-0 w-40 h-40 rounded-full blur-3xl opacity-20 bg-white pointer-events-none'
            aria-hidden
          />
          <div
            className='absolute bottom-0 left-0 w-32 h-32 rounded-full blur-3xl opacity-20 bg-white pointer-events-none'
            aria-hidden
          />

          <p className='relative z-10 text-white/80 text-sm font-semibold uppercase tracking-widest mb-3'>
            Available for opportunities
          </p>
          <h3 className='relative z-10 text-3xl sm:text-4xl font-black text-white mb-6'>
            Let&apos;s talk.
          </h3>
          <a
            href={`mailto:${personalInfo.email}`}
            className='relative z-10 inline-flex items-center gap-2 bg-white px-6 py-3 rounded-xl text-sm font-bold transition-all hover:opacity-90 active:scale-95'
            style={{ color: 'var(--hero-gradient-from)' }}
            id='contact-cta-email'
          >
            Send me an email
            <ArrowUpRight size={16} />
          </a>
        </div>

        {/* Contact links grid */}
        <div className='grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto'>
          {contactLinks.map(
            ({ icon: Icon, label, value, href, description, id }) => (
              <a
                key={id}
                id={id}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={
                  href.startsWith('http') ? 'noopener noreferrer' : undefined
                }
                className='glass-card rounded-2xl p-5 flex flex-col gap-3 transition-all group'
                aria-label={`${label}: ${value}`}
              >
                <div
                  className='w-10 h-10 rounded-xl flex items-center justify-center transition-colors group-hover:bg-[var(--accent)] group-hover:text-white'
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    color: 'var(--accent)',
                  }}
                >
                  <Icon />
                </div>
                <div>
                  <p
                    className='text-xs font-semibold uppercase tracking-widest mb-0.5'
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {label}
                  </p>
                  <p
                    className='text-sm font-medium break-all'
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {value}
                  </p>
                  <p
                    className='text-xs mt-1'
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {description}
                  </p>
                </div>
              </a>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
