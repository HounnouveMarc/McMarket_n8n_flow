import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Marie Dubois",
    role: "Fondatrice, Boutique Mode",
    content: "Grâce à n8nFlow, j'ai automatisé 80% de ma gestion e-commerce. Plus de temps pour me concentrer sur mes créations !",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
  },
  {
    name: "Alexandre Martin",
    role: "Influenceur Tech, 100k followers",
    content: "La programmation automatique de mes posts et l'analyse de performance m'ont fait gagner 15h par semaine. Incroyable !",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
  },
  {
    name: "Sophie Laurent",
    role: "CEO, StartupTech",
    content: "L'automatisation de notre CRM et du suivi client nous a permis d'augmenter nos ventes de 40% en 3 mois.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
  },
  {
    name: "Thomas Bernard",
    role: "Consultant Marketing",
    content: "Les templates n8n sont parfaits pour mes clients. Je peux maintenant proposer des solutions d'automatisation en quelques clics.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
  },
  {
    name: "Emma Rousseau",
    role: "Créatrice de contenu",
    content: "Mes workflows de publication multi-plateforme marchent à merveille. Plus de stress, tout est automatisé !",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face"
  },
  {
    name: "Paul Moreau",
    role: "Directeur Commercial",
    content: "L'automatisation des leads et du suivi commercial a révolutionné notre approche. ROI immédiat !",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face"
  }
];

const TestimonialsSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold">
            Ils ont{" "}
            <span className="bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
              transformé
            </span>{" "}
            leur business
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Découvrez comment nos clients ont automatisé leurs processus et multiplié leur productivité.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="card-gradient border-0 shadow-soft hover:shadow-medium transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-6">
                {/* Quote Icon */}
                <Quote className="h-8 w-8 text-primary/30 mb-4" />
                
                {/* Content */}
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>
                
                {/* Rating */}
                <div className="flex space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                
                {/* Author */}
                <div className="flex items-center space-x-3">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold text-sm">{testimonial.name}</div>
                    <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-16 pt-16 border-t border-border/50">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">98%</div>
            <div className="text-sm text-muted-foreground">Satisfaction client</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">500+</div>
            <div className="text-sm text-muted-foreground">Automatisations créées</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">15h</div>
            <div className="text-sm text-muted-foreground">Économisées/semaine</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">40%</div>
            <div className="text-sm text-muted-foreground">Croissance moyenne</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;