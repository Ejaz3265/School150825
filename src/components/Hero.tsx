import { Button } from "@/components/ui/button";
import { ArrowRight, Heart } from "lucide-react";
import heroImage from "@/assets/hero-education.jpg";
import { Link } from "react-router-dom"; // ✅ Add this import

const Hero = () => {
  return (
    <div className="relative min-h-screen flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Women and children learning together in Pakistan"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/75 to-primary/60"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-6">
            <img 
              src="/lovable-uploads/5a6e3f5b-00f7-47c3-9cd9-413c3c535505.png" 
              alt="She Leads Welfare Organization Peshawar Logo"
              className="h-20 w-auto"
            />
          </div>
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6 text-shadow-lg">
            Empowering Communities
            <span className="block text-secondary">Through Education and Skilled Training</span>
          </h1>
          
          <p className="text-xl sm:text-2xl leading-relaxed mb-8 text-primary-foreground/90">
            Dedicated to promoting education, providing skills training, and creating job opportunities for underprivileged communities in KPK.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            {/* ✅ Wrap button with Link and close properly */}
            <Link to="/contact">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-6 group">
                Support Our Mission
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6 text-white border-white/30 hover:bg-white/10">
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
