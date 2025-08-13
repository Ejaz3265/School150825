import { Section } from "@/components/ui/section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Heart, ArrowRight } from "lucide-react";

const Contact = () => {
  return (
    <Section variant="warm">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
            Get Involved
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mb-8"></div>
          
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            Join us in our mission to empower communities through education and create 
            lasting change. Your support makes a real difference in the lives of women 
            and children in Peshawar.
          </p>

          <div className="space-y-6 mb-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center flex-shrink-0">
                <MapPin className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Location</h3>
                <p className="text-muted-foreground">House # D23, Street #07, Police Housing Colony, Nasir Bagh Road, Peshawar, Pakistan</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center flex-shrink-0">
                <Mail className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Email</h3>
                <p className="text-muted-foreground">sheleads.w.org@gmail.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center flex-shrink-0">
                <Phone className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Phone</h3>
                <p className="text-muted-foreground">+92 334 5454683</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="group">
              <Heart className="mr-2 h-5 w-5" fill="currentColor" />
              Donate Now
            </Button>
            <Button variant="outline" size="lg" className="group">
              Volunteer With Us
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>

        <div>
          <Card className="border-0 shadow-soft">
            <CardHeader className="text-center pb-4">
              <CardTitle className="text-2xl text-foreground">Ways to Support</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-6 bg-gradient-to-br from-primary/5 to-accent/5 rounded-xl">
                <h3 className="text-lg font-semibold text-foreground mb-3">Monthly Sponsorship</h3>
                <p className="text-muted-foreground mb-4">Sponsor a child's education or support a family with regular monthly contributions.</p>
                <Button variant="outline" size="sm">Learn More</Button>
              </div>

              <div className="p-6 bg-gradient-to-br from-secondary/10 to-primary/5 rounded-xl">
                <h3 className="text-lg font-semibold text-foreground mb-3">Volunteer Opportunities</h3>
                <p className="text-muted-foreground mb-4">Join our community sessions, help with training programs, or support administrative tasks.</p>
                <Button variant="outline" size="sm">Get Involved</Button>
              </div>

              <div className="p-6 bg-gradient-to-br from-accent/10 to-secondary/5 rounded-xl">
                <h3 className="text-lg font-semibold text-foreground mb-3">Corporate Partnerships</h3>
                <p className="text-muted-foreground mb-4">Partner with us to create job opportunities and fund skills training programs.</p>
                <Button variant="outline" size="sm">Partner With Us</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Section>
  );
};

export default Contact;