"use client";

import { useEffect, useRef, useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What courses do you offer?",
    answer:
      "We offer a wide range of courses including Web Development, Data Science, Digital Marketing, Graphic Design, and more. Each course is designed to provide comprehensive knowledge from basics to advanced levels with practical projects.",
  },
  {
    question: "What are the batch timings?",
    answer:
      "We offer flexible batch timings including morning batches (9 AM - 12 PM), afternoon batches (2 PM - 5 PM), and weekend batches (10 AM - 4 PM on Saturdays and Sundays). You can choose the timing that best fits your schedule.",
  },
  {
    question: "Do you provide placement assistance?",
    answer:
      "Yes, we provide comprehensive placement assistance including resume building, interview preparation, mock interviews, and connections with our hiring partners. Our dedicated placement team works closely with students to help them achieve their career goals.",
  },
];

export default function FaqSection() {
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
      id="faq"
      ref={sectionRef}
      className={`py-20 lg:py-32 bg-muted transition-opacity duration-700 ${
        isVisible ? "animate-fade-in-up" : "opacity-0"
      }`}
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground">
            Find answers to common questions about our learning center
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border border-border rounded-lg bg-card px-6"
            >
              <AccordionTrigger className="text-left hover:no-underline py-6">
                <span className="text-lg font-medium pr-4">{faq.question}</span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
