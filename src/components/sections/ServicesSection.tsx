import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Building2, Users, ShoppingCart, Video, TrendingUp, Mail } from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    id: "pme",
    title: "PME & Entreprises",
    description: "Automatisation complète des processus métier, gestion des clients et optimisation des workflows.",
    icon: Building2,
    features: ["CRM automatisé", "Facturation", "Suivi des leads", "Rapports automatiques"],
    color: "bg-blue-500/10 text-blue-600"
  },
  {
    id: "influenceurs",
    title: "Influenceurs",
    description: "Gestion automatisée des partenariats, planning de contenu et analyse de performance.",
    icon: TrendingUp,
    features: ["Planning contenu", "Gestion partenariats", "Analytics", "Engagement automatique"],
    color: "bg-purple-500/10 text-purple-600"
  },
  {
    id: "creators",
    title: "Créateurs de contenu",
    description: "Publication automatique multi-plateforme, gestion communauté et monétisation optimisée.",
    icon: Video,
    features: ["Publication auto", "Gestion communauté", "Monétisation", "Cross-posting"],
    color: "bg-green-500/10 text-green-600"
  },
  {
    id: "ecommerce",
    title: "E-commerce",
    description: "Automatisation des ventes, gestion stock, marketing et relation client pour maximiser les profits.",
    icon: ShoppingCart,
    features: ["Gestion stock", "Marketing auto", "Support client", "Upselling"],
    color: "bg-orange-500/10 text-orange-600"
  },
  {
    id: "marketing",
    title: "Marketing Digital",
    description: "Campagnes automatisées, lead nurturing et conversion optimization pour tous secteurs.",
    icon: Mail,
    features: ["Email marketing", "Lead scoring", "Retargeting", "A/B testing"],
    color: "bg-pink-500/10 text-pink-600"
  },
  {
    id: "consulting",
    title: "Consulting & Formation",
    description: "Automatisation des processus de formation, gestion clients et delivery de services.",
    icon: Users,
    features: ["Gestion formation", "Suivi clients", "Delivery auto", "Feedback loop"],
    color: "bg-indigo-500/10 text-indigo-600"
  }
];

const ServicesSection = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold">
            Des automatisations prêtes à l'emploi pour{" "}
            <span className="bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
              chaque secteur
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Choisissez votre domaine d'activité et découvrez nos templates d'automatisation personnalisés pour votre business.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Card key={service.id} className="card-gradient border-0 shadow-soft hover:shadow-medium transition-all duration-300 hover:-translate-y-1 group">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-lg ${service.color} flex items-center justify-center mb-4`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl group-hover:text-cyan-300 transition-colors">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-sm">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button 
                    variant="outline" 
                    className="w-full group-hover:border-cyan-400 group-hover:text-cyan-300 text-white border-white transition-colors"
                    asChild
                  >
                    <Link to={`/services/${service.id}`}>
                      Découvrir
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button variant="hero" size="xl" asChild>
            <Link to="/services">
              Voir tous les services
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;