"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    title: "Transform Your Learning Journey",
    description:
      "Join our comprehensive offline learning center and unlock your full potential with expert instructors and personalized curriculum.",
    image: "/students-learning-in-modern-classroom.jpg",
  },
  {
    title: "Expert Instructors, Real Results",
    description:
      "Learn from industry professionals with years of teaching experience. Get hands-on training and mentorship that makes a difference.",
    image: "/teacher-helping-students-with-laptop.jpg",
  },
  {
    title: "Flexible Schedules, Your Pace",
    description:
      "Choose from morning, afternoon, or weekend batches. We work around your schedule to make learning accessible for everyone.",
    image: "/diverse-students-studying.png",
  },
];

export default function Carousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative bg-muted overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="relative">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`transition-opacity duration-700 ${
                index === currentSlide
                  ? "opacity-100"
                  : "opacity-0 absolute inset-0"
              }`}
            >
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-balance">
                    {slide.title}
                  </h1>
                  <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
                    {slide.description}
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <Button size="lg" asChild>
                      <a href="#contact">Enroll Now</a>
                    </Button>
                    <Button size="lg" variant="outline" asChild>
                      <a href="#about">Learn More</a>
                    </Button>
                  </div>
                </div>
                <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-secondary">
                  <Image
                    src={slide.image || "/placeholder.svg"}
                    alt={slide.title}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          ))}

          {/* Navigation Arrows */}
          <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between pointer-events-none">
            <Button
              variant="outline"
              size="icon"
              className="pointer-events-auto bg-background/80 backdrop-blur -ml-4 lg:-ml-12"
              onClick={prevSlide}
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="pointer-events-auto bg-background/80 backdrop-blur -mr-4 lg:-mr-12"
              onClick={nextSlide}
              aria-label="Next slide"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>

          {/* Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {slides.map((_, index) => (
              <button
                key={index}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentSlide ? "bg-primary w-8" : "bg-border"
                }`}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
