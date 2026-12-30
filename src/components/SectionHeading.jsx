import React, { useEffect, useRef, useState } from 'react';

export default function SectionHeading({
  title,
  subtitle,
  align = 'left',
  className = '',
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isCenter = align === 'center';

  return (
    <div
      ref={ref}
      className={`${isCenter ? 'text-center mx-auto' : 'text-left'} ${className}`}
    >
      <div
        className="transition-all duration-700 ease-out"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(16px)',
        }}
      >
        <h2 className="font-heading md-section-title text-[#F5F3EE] mb-2.5">
          {title}
        </h2>

        {/* Orange underline drawing in */}
        <div
          className={`h-[3px] w-16 bg-[#F2994A] rounded-full mb-3.5 transition-transform duration-700 ease-out origin-left ${
            isCenter ? 'mx-auto origin-center' : ''
          }`}
          style={{
            transform: visible ? 'scaleX(1)' : 'scaleX(0)',
          }}
        />

        {subtitle && (
          <p className="text-base sm:text-lg text-[#F5F3EE]/85 leading-relaxed max-w-2xl mx-auto">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
