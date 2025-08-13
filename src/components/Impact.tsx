import { Section } from "@/components/ui/section";
import { Card, CardContent } from "@/components/ui/card";
import { Users, BookOpen, Briefcase, Heart } from "lucide-react";

const Impact = () => {
  const targets = [
    {
      icon: Users,
      number: "5-10",
      label: "Families Support",
      description: "Target families to receive comprehensive support services"
    },
    {
      icon: BookOpen,
      number: "30-50",
      label: "Children in Education",
      description: "Children to receive educational materials and financial assistance"
    },
    {
      icon: Briefcase,
      number: "30-50",
      label: "Women to be Trained",
      description: "Women to complete skills training and job readiness programs"
    },
    {
      icon: Heart,
      number: "5-10",
      label: "Community Sessions",
      description: "Community awareness sessions on women's empowerment"
    }
  ];

  return (
    <Section className="bg-primary text-white">
      <div className="text-center mb-16">
        <h2 className="text-4xl sm:text-5xl font-bold mb-6">
          Our 2026 Targets
        </h2>
        <div className="w-24 h-1 bg-secondary mx-auto mb-8"></div>
        <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto">
          Our ambitious goals for 2026 to expand our reach and create even greater 
          impact in communities across Peshawar.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {targets.map((target, index) => (
          <Card key={index} className="border-white/20 bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 group">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 mx-auto mb-6 bg-secondary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <target.icon className="h-8 w-8 text-primary" />
              </div>
              
              <div className="text-4xl sm:text-5xl font-bold text-secondary mb-2">
                {target.number}
              </div>
              
              <h3 className="text-xl font-semibold mb-3 text-white">
                {target.label}
              </h3>
              
              <p className="text-primary-foreground/80 text-sm leading-relaxed">
                {target.description}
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