interface LogoProps {
    width?: number | string;
    height?: number | string;
    className?: string;
}

export default function Logo({ width = 160, height = 80, className }: LogoProps) {
    return (
        <svg
            width={width}
            height={height}
            viewBox="0 0 680 340"
            role="img"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
        >
            <title>Akisha web developer personal brand logo</title>
            <desc>
                Elegant personal brand logo for Akisha featuring her name framed by
                HTML bracket symbols and a golden underline flourish, representing web
                development
            </desc>

            <defs>
                <marker
                    id="arrow"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                >
                    <path
                        d="M2 1L8 5L2 9"
                        fill="none"
                        stroke="context-stroke"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </marker>
                <style>{`
          .logo-name-text {
            font-family: Georgia, 'Times New Roman', serif;
            font-size: 64px;
            font-weight: 400;
            fill: var(--text-primary);
            letter-spacing: 12px;
            transition: fill 0.3s ease;
          }
          .logo-bracket {
            font-family: 'Courier New', Courier, monospace;
            font-size: 80px;
            font-weight: 400;
            fill: var(--accent);
            transition: fill 0.3s ease;
          }
          .logo-slash {
            font-family: 'Courier New', Courier, monospace;
            font-size: 80px;
            font-weight: 400;
            fill: var(--accent-2);
            opacity: 0.5;
            transition: fill 0.3s ease;
          }
        `}</style>
            </defs>

            {/* Opening bracket */}
            <text x="108" y="208" className="logo-bracket">&lt;</text>

            {/* Name */}
            <text x="340" y="202" textAnchor="middle" className="logo-name-text">
                AKISHA
            </text>

            {/* Closing bracket with slash */}
            <text x="538" y="208" className="logo-bracket">/&gt;</text>

            {/* Decorative rule with diamond */}
            <line x1="160" y1="226" x2="300" y2="226" stroke="var(--accent)" strokeWidth="0.8" style={{ transition: 'stroke 0.3s ease' }} />
            <polygon points="340,219 347,226 340,233 333,226" fill="var(--accent)" style={{ transition: 'fill 0.3s ease' }} />
            <line x1="380" y1="226" x2="520" y2="226" stroke="var(--accent)" strokeWidth="0.8" style={{ transition: 'stroke 0.3s ease' }} />

            {/* Top thin rule */}
            <line x1="200" y1="148" x2="480" y2="148" stroke="var(--border)" strokeWidth="0.5" style={{ transition: 'stroke 0.3s ease' }} />
        </svg>
    );
}
