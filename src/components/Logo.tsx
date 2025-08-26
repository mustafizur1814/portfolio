import { motion } from 'framer-motion';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  animated?: boolean;
}

/**
 * Custom logo component with animations
 */
export function Logo({ size = 'md', className = '', animated = true }: LogoProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16'
  };

  const logoVariants = {
    initial: { scale: 0, rotate: -180 },
    animate: { 
      scale: 1, 
      rotate: 0,
      transition: {
        type: "spring",
        stiffness: 260,
        damping: 20,
        duration: 0.8
      }
    },
    hover: {
      scale: 1.1,
      rotate: 5,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10
      }
    }
  };

  const LogoSVG = () => (
    <svg
      viewBox="0 0 100 100"
      className={`${sizeClasses[size]} ${className}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer circle with gradient */}
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="50%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="2" dy="2" stdDeviation="3" floodOpacity="0.3"/>
        </filter>
      </defs>
      
      {/* Background circle */}
      <circle
        cx="50"
        cy="50"
        r="45"
        fill="url(#logoGradient)"
        filter="url(#shadow)"
      />
      
      {/* Inner design - representing network/connectivity */}
      <g fill="white" opacity="0.9">
        {/* Central node */}
        <circle cx="50" cy="50" r="6" />
        
        {/* Network nodes */}
        <circle cx="30" cy="30" r="4" />
        <circle cx="70" cy="30" r="4" />
        <circle cx="30" cy="70" r="4" />
        <circle cx="70" cy="70" r="4" />
        
        {/* Connection lines */}
        <line x1="50" y1="50" x2="30" y2="30" stroke="white" strokeWidth="2" opacity="0.7" />
        <line x1="50" y1="50" x2="70" y2="30" stroke="white" strokeWidth="2" opacity="0.7" />
        <line x1="50" y1="50" x2="30" y2="70" stroke="white" strokeWidth="2" opacity="0.7" />
        <line x1="50" y1="50" x2="70" y2="70" stroke="white" strokeWidth="2" opacity="0.7" />
        
        {/* Letters M R */}
        <text x="35" y="25" fontSize="12" fontWeight="bold" textAnchor="middle">M</text>
        <text x="65" y="25" fontSize="12" fontWeight="bold" textAnchor="middle">R</text>
      </g>
      
      {/* Pulse animation ring */}
      <circle
        cx="50"
        cy="50"
        r="48"
        fill="none"
        stroke="url(#logoGradient)"
        strokeWidth="1"
        opacity="0.6"
      >
        {animated && (
          <animate
            attributeName="r"
            values="45;50;45"
            dur="2s"
            repeatCount="indefinite"
          />
        )}
        {animated && (
          <animate
            attributeName="opacity"
            values="0.6;0.2;0.6"
            dur="2s"
            repeatCount="indefinite"
          />
        )}
      </circle>
    </svg>
  );

  if (animated) {
    return (
      <motion.div
        variants={logoVariants}
        initial="initial"
        animate="animate"
        whileHover="hover"
        className="inline-block cursor-pointer"
      >
        <LogoSVG />
      </motion.div>
    );
  }

  return <LogoSVG />;
}