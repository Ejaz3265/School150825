import { Section } from "@/components/ui/section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GraduationCap, Hammer, Users2, HandHeart } from "lucide-react";
import skillsImage from "@/assets/skills-training.jpg";
import childrenImage from "@/assets/children-education.jpg";

const Programs = () => {
  const programs = [
    {
      icon: GraduationCap,
      title: "Educational Support",
      description: "Providing essential educational materials like school uniforms, bags, pencils, and shoes to help children from low-income families continue their studies with dignity.",
      image: childrenImage,
      features: ["School supplies", "Financial assistance", "Educational materials", "Community support"]
    },
    {
      icon: Hammer,
      title: "Skills Training",
      description: "Comprehensive skills training programs designed to fulfill job requirements and prepare women for meaningful employment opportunities.",
      image: skillsImage,
      features: ["Vocational training", "Job readiness", "Certification programs", "Career guidance"]
    },
    {
      icon: Users2,
      title: "Women's Empowerment",
      description: "Community awareness sessions focusing on women's empowerment through education and knowledge sharing to build an informed society.",
      features: ["Leadership development", "Awareness sessions", "Community building", "Knowledge sharing"]
    },
    {
      icon: HandHeart,
      title: "Family Support",
      description: "Financial assistance and essential support for widows, orphans, and economically disadvantaged families to create stable environments for education.",
      features: ["Financial aid", "Food distribution", "Emergency support", "Family stability"]
    }
  ];

  return (
    <Section variant="gradient">
      <div className="text-center mb-16">
        <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
          Our Programs
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-8"></div>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Comprehensive programs designed to empower communities through education, 
          skills development, and sustainable support systems.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {programs.map((program, index) => (
          <Card key={index} className="overflow-hidden border-0 shadow-soft hover:shadow-glow transition-all duration-300 group">
            {program.image && (
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={program.image} 
                  alt={program.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
                <div className="absolute bottom-4 left-6">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                    <program.icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </div>
            )}
            
            <CardHeader className="pb-4">
              {!program.image && (
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mb-4">
                  <program.icon className="h-6 w-6 text-white" />
                </div>
              )}
              <CardTitle className="text-2xl text-foreground">{program.title}</CardTitle>
            </CardHeader>
            
            <CardContent className="pt-0">
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {program.description}
              </p>
              
              <div className="space-y-2 mb-6">
                {program.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-secondary rounded-full"></div>
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>
              
              <Button variant="outline" className="group">
                Learn More
                <GraduationCap className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
};

export default Programs;