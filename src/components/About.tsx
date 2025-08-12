import { Section } from "@/components/ui/section";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Users, Briefcase, Heart } from "lucide-react";

const About = () => {
  const coreValues = [
    {
      icon: BookOpen,
      title: "Education First",
      description: "Recognizing education as a fundamental right and powerful tool for change"
    },
    {
      icon: Users,
      title: "Community Empowerment",
      description: "Building informed communities where women and children can thrive"
    },
    {
      icon: Briefcase,
      title: "Economic Opportunities",
      description: "Creating job opportunities and skills training for sustainable livelihoods"
    },
    {
      icon: Heart,
      title: "Compassionate Support",
      description: "Providing essential support to vulnerable families and marginalized groups"
    }
  ];

  return (
    <Section variant="warm">
      <div className="text-center mb-16">
        <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
          About She Leads
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-8"></div>
        <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
          The She Leads Welfare Organization Peshawar is dedicated to promoting education, 
          providing skills training and job opportunities among underprivileged and vulnerable communities.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        {coreValues.map((value, index) => (
          <Card key={index} className="h-full border-0 shadow-soft hover:shadow-glow transition-all duration-300 group">
            <CardContent className="p-8 text-center h-full flex flex-col">
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <value.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-foreground">
                {value.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed flex-grow">
                {value.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-8 sm:p-12 shadow-soft">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold text-foreground mb-6">Our Mission</h3>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Through educational and economic initiatives, we promote peace, the importance of law and order, 
            and socio-economic sustainable community development. By empowering communities through learning 
            and training, She Leads Welfare Organization Peshawar fosters grassroots movements that contribute 
            to lasting social transformation.
          </p>
        </div>
      </div>
    </Section>
  );
};

export default About;