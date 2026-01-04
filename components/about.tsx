"use client";

import { useEffect, useRef, useState } from "react";

export default function About() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`py-20 lg:py-32 transition-opacity duration-700 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-square rounded-lg overflow-hidden bg-secondary">
            <img
              src="/modern-learning-center-interior.jpg"
              alt="About our learning center"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance">
              About Us
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Founded in 2015, EduSpace has been at the forefront of offline
              education, providing quality learning experiences to over 10,000
              students. Our state-of-the-art facilities and dedicated
              instructors create an environment where students thrive.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We believe in personalized attention, hands-on practice, and
              building strong fundamentals. Our curriculum is designed to meet
              industry standards while fostering creativity and critical
              thinking.
            </p>
            <div className="grid grid-cols-3 gap-6 pt-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-foreground">10K+</div>
                <div className="text-sm text-muted-foreground mt-1">
                  Students
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-foreground">50+</div>
                <div className="text-sm text-muted-foreground mt-1">
                  Courses
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-foreground">98%</div>
                <div className="text-sm text-muted-foreground mt-1">
                  Success Rate
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
