import { Section } from "@/components/ui/section";
import { Card, CardContent } from "@/components/ui/card";
import { Users, BookOpen, Briefcase, Heart } from "lucide-react";

const Impact = () => {
  const stats = [
    {
      icon: Users,
      number: "500+",
      label: "Families Supported",
      description: "Providing essential support to vulnerable families"
    },
    {
      icon: BookOpen,
      number: "200+",
      label: "Children in Education",
      description: "Educational materials and financial assistance provided"
    },
    {
      icon: Briefcase,
      number: "150+",
      label: "Women Trained",
      description: "Skills training and job readiness programs completed"
    },
    {
      icon: Heart,
      number: "50+",
      label: "Community Sessions",
      description: "Awareness sessions on women's empowerment conducted"
    }
  ];

  return (
    <Section className="bg-primary text-white">
      <div className="text-center mb-16">
        <h2 className="text-4xl sm:text-5xl font-bold mb-6">
          Our Impact
        </h2>
        <div className="w-24 h-1 bg-secondary mx-auto mb-8"></div>
        <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto">
          Together, we're creating lasting change in communities across Peshawar, 
          one family at a time.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, index) => (
          <Card key={index} className="border-white/20 bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 group">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 mx-auto mb-6 bg-secondary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <stat.icon className="h-8 w-8 text-primary" />
              </div>
              
              <div className="text-4xl sm:text-5xl font-bold text-secondary mb-2">
                {stat.number}
              </div>
              
              <h3 className="text-xl font-semibold mb-3 text-white">
                {stat.label}
              </h3>
              
              <p className="text-primary-foreground/80 text-sm leading-relaxed">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-16 text-center">
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 sm:p-12 max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold mb-6">Creating Sustainable Change</h3>
          <p className="text-lg text-primary-foreground/90 leading-relaxed">
            Our work extends beyond immediate relief. We focus on building long-term capacity, 
            creating sustainable job opportunities, and fostering community-led development 
            that empowers women and children to break cycles of poverty through education and skills.
          </p>
        </div>
      </div>
    </Section>
  );
};

export default Impact;