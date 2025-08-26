import { useState, useEffect } from 'react';

/**
 * Hook to track which section is currently in view
 * @param sectionIds Array of section IDs to track
 * @param options Intersection Observer options
 * @returns The ID of the currently active section
 */
export function useScrollSpy(sectionIds: string[], options?: IntersectionObserverInit) {
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          },
          {
            threshold: 0.3,
            rootMargin: '-20% 0px -70% 0px',
            ...options,
          }
        );
        observer.observe(element);
        observers.push(observer);
      }
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, [sectionIds, options]);

  return activeSection;
}