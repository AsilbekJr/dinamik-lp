"use client";

import { useEffect, useRef, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Software Developer",
    image: "/professional-woman-portrait.png",
    content:
      "EduSpace transformed my career. The instructors are incredibly knowledgeable and the hands-on approach helped me land my dream job within 3 months of completing the course.",
  },
  {
    name: "Michael Chen",
    role: "Data Analyst",
    image: "/professional-man-portrait.png",
    content:
      "The best investment I made in my education. The curriculum is up-to-date with industry standards and the personalized attention from instructors made all the difference.",
  },
  {
    name: "Priya Sharma",
    role: "UX Designer",
    image: "/professional-woman-smiling-portrait.png",
    content:
      "I loved the collaborative learning environment. The practical projects and career support helped me build a strong portfolio and transition into design successfully.",
  },
];

export default function Testimonials() {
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
      id="testimonials"
      ref={sectionRef}
      className={`py-20 lg:py-32 transition-opacity duration-700 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance mb-4">
            Student Success Stories
          </h2>
          <p className="text-lg text-muted-foreground">
            Hear from our students who have transformed their careers with
            EduSpace
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-border bg-card">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.name}
                    />
                    <AvatarFallback>
                      {testimonial.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {testimonial.content}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
