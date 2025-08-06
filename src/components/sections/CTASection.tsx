import { Button } from "@/components/ui/button";
import { ArrowRight, Zap } from "lucide-react";
import { Link } from "react-router-dom";

const CTASection = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-primary via-primary-hover to-primary-glow relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-white/5 rounded-full blur-2xl"></div>
      
      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Icon */}
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
              <Zap className="h-8 w-8 text-white" />
            </div>
          </div>

          {/* Title */}
          <h2 className="text-3xl lg:text-5xl font-bold text-white">
            Prêt à révolutionner votre{" "}
            <span className="underline decoration-white/30">
              productivité
            </span>{" "}
            ?
          </h2>

          {/* Description */}
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Rejoignez les 500+ entrepreneurs qui ont déjà automatisé leurs tâches et multiplié leur efficacité grâce à n8nFlow.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="glass" 
              size="xl" 
              className="group shadow-glow backdrop-blur-md"
              asChild
            >
              <Link to="/services">
                Créer mon premier flow
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button 
              variant="outline" 
              size="xl" 
              className="bg-white text-primary border-white hover:bg-white/90"
              asChild
            >
              <Link to="/demo">
                Demander une démo gratuite
              </Link>
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="pt-8 border-t border-white/20">
            <p className="text-white/70 text-sm mb-4">
              Démarrage en moins de 5 minutes • Support inclus • Sans engagement
            </p>
            <div className="flex justify-center space-x-8 text-white/60 text-sm">
              <span>✓ 30 jours d'essai</span>
              <span>✓ Support premium</span>
              <span>✓ Templates inclus</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;