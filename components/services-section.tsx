"use client"

import { Shield, Users, BookOpen, Award, Lock, Zap } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function ServicesSection() {
  const services = [
    {
      icon: Shield,
      title: "Threat Detection",
      description: "Learn advanced techniques for identifying and mitigating cybersecurity threats in real-time.",
      features: ["Real-time monitoring", "AI-powered analysis", "Incident response"],
    },
    {
      icon: Lock,
      title: "Security Architecture",
      description: "Master the design and implementation of robust security frameworks and architectures.",
      features: ["Zero-trust models", "Network security", "Cloud security"],
    },
    {
      icon: Users,
      title: "Team Training",
      description: "Comprehensive training programs designed for teams and enterprise organizations.",
      features: ["Custom curricula", "Progress tracking", "Certification paths"],
    },
    {
      icon: BookOpen,
      title: "Certification Prep",
      description: "Prepare for industry-leading cybersecurity certifications with expert guidance.",
      features: ["CISSP preparation", "CEH training", "CompTIA Security+"],
    },
    {
      icon: Zap,
      title: "Hands-on Labs",
      description: "Practice cybersecurity skills in safe, simulated environments with real-world scenarios.",
      features: ["Virtual labs", "Capture the flag", "Penetration testing"],
    },
    {
      icon: Award,
      title: "Expert Mentorship",
      description: "Get personalized guidance from industry experts and cybersecurity professionals.",
      features: ["1-on-1 sessions", "Career guidance", "Industry insights"],
    },
  ]

  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Comprehensive Cybersecurity Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            From beginner fundamentals to advanced threat hunting, our platform offers everything you need to excel in
            cybersecurity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={service.title}
              className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-2 float-animation border-border/50"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl font-semibold text-card-foreground">{service.title}</CardTitle>
                <CardDescription className="text-muted-foreground">{service.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
