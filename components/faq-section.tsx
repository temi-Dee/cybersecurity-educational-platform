"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function FAQSection() {
  const faqs = [
    {
      question: "What cybersecurity certifications can I prepare for?",
      answer:
        "Our platform offers comprehensive preparation for major certifications including CISSP, CEH, CompTIA Security+, CISM, CISA, and many others. Each certification track includes practice exams, study materials, and expert guidance.",
    },
    {
      question: "Do you offer hands-on practical training?",
      answer:
        "Yes! We provide extensive hands-on labs, virtual environments, and real-world simulations. Students can practice penetration testing, incident response, and threat analysis in safe, controlled environments.",
    },
    {
      question: "Is the training suitable for beginners?",
      answer:
        "Absolutely. We offer learning paths for all levels, from complete beginners to advanced professionals. Our adaptive curriculum adjusts to your current knowledge level and career goals.",
    },
    {
      question: "What kind of support do you provide?",
      answer:
        "We offer 24/7 technical support, expert mentorship, career guidance, and access to our community of cybersecurity professionals. Premium plans include 1-on-1 sessions with industry experts.",
    },
    {
      question: "How often is the content updated?",
      answer:
        "Our content is continuously updated to reflect the latest threats, technologies, and industry best practices. We release new modules monthly and update existing content based on emerging cybersecurity trends.",
    },
    {
      question: "Do you offer enterprise training solutions?",
      answer:
        "Yes, we provide customized enterprise training programs, team management tools, progress tracking, and bulk licensing options. Contact our enterprise team for tailored solutions.",
    },
  ]

  return (
    <section id="faq" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Get answers to common questions about our cybersecurity training platform and services.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border border-border rounded-lg px-6 bg-card"
              >
                <AccordionTrigger className="text-left hover:no-underline py-6">
                  <span className="text-lg font-medium text-card-foreground pr-4">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
