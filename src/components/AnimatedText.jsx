import React, { useEffect, useRef, useState } from 'react';

export default function AnimatedText({
  text,
  highlightWords = [],
  className = '',
}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const lines = text.split('\n');

  return (
    <span
      ref={ref}
      className={`inline-block transition-all duration-700 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      } ${className}`}
    >
      {lines.map((line, lineIdx) => (
        <span key={lineIdx} className="block">
          {line.split(' ').map((word, wordIdx) => {
            const clean = word.replace(/[^a-zA-Z0-9]/g, '');
            const isHighlighted = highlightWords.includes(clean);
            return (
              <span
                key={wordIdx}
                className={isHighlighted ? 'text-[#D96B43]' : undefined}
              >
                {word}
                {wordIdx < line.split(' ').length - 1 ? ' ' : ''}
              </span>
            );
          })}
        </span>
      ))}
    </span>
  );
}
