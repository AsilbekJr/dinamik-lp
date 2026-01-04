"use client";

import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  Users,
  Clock,
  Award,
  Laptop,
  HeartHandshake,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: BookOpen,
    title: "Comprehensive Curriculum",
    description:
      "Well-structured courses covering fundamentals to advanced topics with practical projects.",
  },
  {
    icon: Users,
    title: "Expert Instructors",
    description:
      "Learn from industry professionals with real-world experience and teaching excellence.",
  },
  {
    icon: Clock,
    title: "Flexible Timings",
    description:
      "Multiple batch options including weekday and weekend classes to fit your schedule.",
  },
  {
    icon: Award,
    title: "Certification",
    description:
      "Receive industry-recognized certificates upon successful course completion.",
  },
  {
    icon: Laptop,
    title: "Modern Facilities",
    description:
      "State-of-the-art classrooms equipped with latest technology and learning resources.",
  },
  {
    icon: HeartHandshake,
    title: "Career Support",
    description:
      "Job placement assistance, resume building, and interview preparation guidance.",
  },
];

export default function Features() {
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
      id="features"
      ref={sectionRef}
      className={`py-20 lg:py-32 bg-muted transition-opacity duration-700 ${
        isVisible ? "animate-fade-in-up" : "opacity-0"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance mb-4">
            Why Choose Us
          </h2>
          <p className="text-lg text-muted-foreground">
            Discover what makes our learning center the best choice for your
            educational journey
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="border-border bg-card hover:shadow-lg transition-shadow"
            >
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                  <feature.icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold tracking-tight">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
