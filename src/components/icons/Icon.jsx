import React from 'react'

/**
 * Enhanced Icon Component
 * @param {Element} icon - The Icon component (Lucide, HeroIcons, etc.)
 * @param {string} size - Tailwind size classes (Supports Responsive)
 * @param {string} className - Additional styling (Colors, Margins, etc.)
 */
function Icon({ icon: IconComponent, size = "size-5", className = "" }) {
  if (!IconComponent) return null;

  return (
    <IconComponent
      size={size}
      className={`
        ${size}
        ${className} 
        shrink-0 
        transition-all duration-300 
        inline-block
      `}
    />
  )
}

export default Icon