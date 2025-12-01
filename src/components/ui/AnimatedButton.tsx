import React, { useState } from 'react';
import { motion, AnimatePresence, type MotionProps } from 'motion/react';
import { LucideIcon } from 'lucide-react';

type AnimatedButtonProps = {
  children: React.ReactNode;
  variant?: 'primary' | 'outline';
  className?: string;
  icon?: LucideIcon;
  iconPosition?: 'left' | 'right';
  glowColor?: string;
  disabled?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
} & Omit<MotionProps, 'children'>;

export const AnimatedButton: React.FC<AnimatedButtonProps> = ({
  children,
  variant = 'primary',
  className = '',
  icon: Icon,
  iconPosition = 'right',
  glowColor = 'rgba(255, 0, 128, 0.5)',
  disabled,
  onClick,
  type = 'button',
  ...props
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const isPrimary = variant === 'primary';
  
  const baseClasses = "relative overflow-hidden font-bold";
  
  const variantClasses = isPrimary
    ? "bg-primary text-background"
    : "bg-transparent text-primary border border-border";

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${baseClasses} ${variantClasses} ${className}`}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileTap={{ scale: 0.95 }}
      animate={{
        boxShadow: isHovered ? `0 0 30px ${glowColor}` : '0 0 0px transparent',
        borderColor: isHovered && !isPrimary ? '#ff0080' : undefined,
      }}
      transition={{ duration: 0.3 }}
      {...props}
    >
      {/* Pink Swipe Layer */}
      <motion.div 
        className="absolute inset-0 bg-[#ff0080]"
        initial={{ x: '-101%' }}
        animate={{ x: isHovered ? '0%' : '-101%' }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
      />
      
      {/* Content Layer */}
      <div className="relative z-10 flex items-center justify-center gap-2">
         <AnimatePresence>
           {Icon && iconPosition === 'left' && (
             <motion.span
               initial={{ color: isPrimary ? 'var(--bg-color)' : 'var(--text-primary)' }}
               animate={{ 
                 color: isHovered 
                   ? (isPrimary ? 'var(--text-primary)' : 'var(--bg-color)') 
                   : (isPrimary ? 'var(--bg-color)' : 'var(--text-primary)')
               }}
               transition={{ duration: 0.3, delay: 0.1 }}
             >
               <Icon size={18} />
             </motion.span>
           )}
         </AnimatePresence>
         
         <motion.span 
            className="bg-clip-text text-transparent bg-[length:200%_100%]"
            initial={{ backgroundPosition: 'right' }}
            animate={{ backgroundPosition: isHovered ? 'left' : 'right' }}
            transition={{ duration: 0.3, delay: 0.1 }}
            style={{
                backgroundImage: isPrimary
                    ? 'linear-gradient(to right, var(--text-primary) 50%, var(--bg-color) 50%)' 
                    : 'linear-gradient(to right, var(--bg-color) 50%, var(--text-primary) 50%)'
            }}
         >
            {children}
         </motion.span>

         <AnimatePresence>
           {Icon && iconPosition === 'right' && (
             <motion.span
               initial={{ color: isPrimary ? 'var(--bg-color)' : 'var(--text-primary)' }}
               animate={{ 
                 color: isHovered 
                   ? (isPrimary ? 'var(--text-primary)' : 'var(--bg-color)') 
                   : (isPrimary ? 'var(--bg-color)' : 'var(--text-primary)')
               }}
               transition={{ duration: 0.3, delay: 0.1 }}
             >
               <Icon size={18} />
             </motion.span>
           )}
         </AnimatePresence>
      </div>
    </motion.button>
  );
};
