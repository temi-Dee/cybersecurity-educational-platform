"use client"

import { CheckCircle, Users, Trophy, Globe } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function AboutSection() {
  const stats = [
    { icon: Users, value: "50,000+", label: "Students Trained" },
    { icon: Trophy, value: "95%", label: "Certification Rate" },
    { icon: Globe, value: "120+", label: "Countries Served" },
    { icon: CheckCircle, value: "500+", label: "Enterprise Clients" },
  ]

  const features = [
    "Industry-leading curriculum developed by cybersecurity experts",
    "Hands-on learning with real-world scenarios and simulations",
    "Flexible learning paths for all skill levels and career goals",
    "Continuous updates to address emerging threats and technologies",
    "24/7 support and mentorship from certified professionals",
    "Integration with leading cybersecurity tools and platforms",
  ]

  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
              Leading the Future of Cybersecurity Education
            </h2>
            <p className="text-lg text-muted-foreground mb-8 text-pretty">
              CyberGuard Academy is the premier destination for cybersecurity education, trusted by professionals and
              organizations worldwide. Our mission is to build a more secure digital world through comprehensive,
              accessible, and cutting-edge training.
            </p>

            <div className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <Card
                key={stat.label}
                className="text-center p-6 hover:shadow-lg transition-all duration-300 float-animation"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <CardContent className="p-0">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="text-3xl font-bold text-foreground mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
