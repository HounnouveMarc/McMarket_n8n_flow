import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, Users, ShoppingCart, Video, TrendingUp, Mail, ArrowRight, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

const servicesData = [
  {
    id: "pme",
    title: "PME & Entreprises",
    description: "Automatisez vos processus métier pour une efficacité maximale",
    icon: Building2,
    features: [
      "CRM automatisé avec suivi des leads",
      "Facturation et devis automatiques", 
      "Gestion des stocks en temps réel",
      "Rapports de performance automatiques",
      "Workflow de validation des documents",
      "Notifications d'échéances importantes"
    ],
    useCases: [
      "Suivi automatique des prospects",
      "Génération de factures récurrentes",
      "Alertes de rupture de stock",
      "Onboarding client automatisé"
    ],
    price: "À partir de 49€/mois",
    color: "bg-blue-500/10 text-blue-600"
  },
  {
    id: "influenceurs", 
    title: "Influenceurs",
    description: "Optimisez votre présence en ligne et vos partenariats",
    icon: TrendingUp,
    features: [
      "Planification de contenu multi-plateforme",
      "Gestion automatisée des partenariats",
      "Analytics et reporting de performance",
      "Engagement automatique avec la communauté",
      "Suivi des mentions et hashtags",
      "Génération de media kits automatique"
    ],
    useCases: [
      "Publication simultanée Instagram/TikTok/YouTube",
      "Suivi des KPIs de performance",
      "Gestion des collaborations marques",
      "Réponses automatiques aux DMs"
    ],
    price: "À partir de 39€/mois",
    color: "bg-purple-500/10 text-purple-600"
  },
  {
    id: "creators",
    title: "Créateurs de contenu",
    description: "Maximisez votre créativité avec l'automatisation",
    icon: Video,
    features: [
      "Publication automatique cross-platform",
      "Gestion de communauté intelligente",
      "Optimisation de la monétisation",
      "Workflow de création de contenu",
      "Backup automatique des créations",
      "Analyse des tendances de contenu"
    ],
    useCases: [
      "Upload automatique sur toutes les plateformes",
      "Modération automatique des commentaires",
      "Optimisation des revenus publicitaires",
      "Archivage automatique des projets"
    ],
    price: "À partir de 29€/mois",
    color: "bg-green-500/10 text-green-600"
  },
  {
    id: "ecommerce",
    title: "E-commerce",
    description: "Automatisez vos ventes et maximisez vos profits",
    icon: ShoppingCart,
    features: [
      "Gestion automatisée des stocks",
      "Marketing automation personnalisé",
      "Support client intelligent",
      "Upselling et cross-selling automatique",
      "Gestion des retours et remboursements",
      "Synchronisation multi-canal"
    ],
    useCases: [
      "Relance panier abandonné",
      "Recommandations produits personnalisées",
      "Gestion automatique des promotions",
      "Suivi automatique des expéditions"
    ],
    price: "À partir de 59€/mois",
    color: "bg-orange-500/10 text-orange-600"
  },
  {
    id: "marketing",
    title: "Marketing Digital",
    description: "Campagnes marketing intelligentes et automatisées",
    icon: Mail,
    features: [
      "Email marketing automation",
      "Lead scoring et nurturing",
      "Retargeting automatique",
      "A/B testing intelligent",
      "Social media automation",
      "ROI tracking en temps réel"
    ],
    useCases: [
      "Séquences d'emails personnalisées",
      "Scoring automatique des prospects",
      "Campagnes publicitaires optimisées",
      "Reporting multi-canal automatique"
    ],
    price: "À partir de 79€/mois",
    color: "bg-pink-500/10 text-pink-600"
  },
  {
    id: "consulting",
    title: "Consulting & Formation",
    description: "Automatisez vos processus de formation et consulting",
    icon: Users,
    features: [
      "Gestion automatisée des formations",
      "Suivi personnalisé des clients",
      "Delivery automatique de contenu",
      "Système de feedback intelligent",
      "Facturation et planning automatique",
      "Reporting de progression"
    ],
    useCases: [
      "Onboarding automatique des apprenants",
      "Suivi de progression personnalisé",
      "Génération automatique de certificats",
      "Planification intelligente des sessions"
    ],
    price: "À partir de 69€/mois",
    color: "bg-indigo-500/10 text-indigo-600"
  }
];

const Services = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-primary/5 to-primary-glow/5">
          <div className="container">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <h1 className="text-4xl lg:text-6xl font-bold">
                Choisissez votre{" "}
                <span className="bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                  solution d'automatisation
                </span>
              </h1>
              <p className="text-xl text-muted-foreground">
                Des templates prêts à l'emploi, personnalisés pour votre secteur d'activité. 
                Déployement en moins de 24h avec support inclus.
              </p>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-8">
              {servicesData.map((service) => {
                const Icon = service.icon;
                return (
                  <Card key={service.id} className="card-gradient border-0 shadow-soft hover:shadow-medium transition-all duration-300 hover:-translate-y-1 group">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className={`w-12 h-12 rounded-lg ${service.color} flex items-center justify-center`}>
                          <Icon className="h-6 w-6" />
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-muted-foreground">À partir de</div>
                          <div className="font-bold text-primary">{service.price}</div>
                        </div>
                      </div>
                      <CardTitle className="text-2xl group-hover:text-primary transition-colors">
                        {service.title}
                      </CardTitle>
                      <CardDescription className="text-muted-foreground">
                        {service.description}
                      </CardDescription>
                    </CardHeader>
                    
                    <CardContent className="space-y-6">
                      {/* Features */}
                      <div>
                        <h4 className="font-semibold mb-3">Fonctionnalités incluses :</h4>
                        <div className="grid grid-cols-1 gap-2">
                          {service.features.map((feature, index) => (
                            <div key={index} className="flex items-center text-sm">
                              <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                              {feature}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Use Cases */}
                      <div>
                        <h4 className="font-semibold mb-3">Cas d'usage typiques :</h4>
                        <div className="space-y-1">
                          {service.useCases.map((useCase, index) => (
                            <div key={index} className="flex items-center text-sm text-muted-foreground">
                              <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3 flex-shrink-0"></div>
                              {useCase}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* CTA Button */}
                      <Button 
                        variant="hero" 
                        className="w-full group"
                        asChild
                      >
                        <Link to={`/service/${service.id}`}>
                          Choisir cette solution
                          <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-20 bg-muted/30">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h2 className="text-3xl font-bold">
                Besoin d'une solution{" "}
                <span className="bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                  sur mesure
                </span>{" "}
                ?
              </h2>
              <p className="text-xl text-muted-foreground">
                Notre équipe peut créer des automatisations personnalisées pour vos besoins spécifiques.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="hero" size="lg" asChild>
                  <Link to="/contact">Demander un devis personnalisé</Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/demo">Planifier une démo</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Services;