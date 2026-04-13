import { Mail } from 'lucide-react';
import { personalInfo } from '@/data/resume';
import GithubIcon from '../ui/GithubIcon';
import { LinkedInIcon } from '../ui/LinkedInIcon';

const socials = [
  { icon: GithubIcon, href: personalInfo.github, label: 'GitHub' },
  { icon: LinkedInIcon, href: personalInfo.linkedin, label: 'LinkedIn' },
  { icon: Mail, href: `mailto:${personalInfo.email}`, label: 'Email' },
];

export default function Footer() {
  return (
    <footer
      className='border-t py-10'
      style={{
        borderColor: 'var(--border)',
        backgroundColor: 'var(--bg-secondary)',
      }}
    >
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex flex-col md:flex-row items-center justify-between gap-6'>
          <div>
            <p
              className='text-sm font-medium'
              style={{ color: 'var(--text-secondary)' }}
            >
              © {new Date().getFullYear()}{' '}
              <span style={{ color: 'var(--accent)' }}>
                {personalInfo.name}
              </span>
              . Built with Next.js & Tailwind CSS.
            </p>
          </div>

          <div className='flex items-center gap-4'>
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target='_blank'
                rel='noopener noreferrer'
                aria-label={label}
                className='p-2 rounded-lg transition-all hover:bg-[var(--bg-card)] hover:text-[var(--accent)]'
                style={{ color: 'var(--text-muted)' }}
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
