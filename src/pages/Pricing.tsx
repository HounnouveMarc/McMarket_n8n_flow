import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Star, Zap, Crown, Rocket } from "lucide-react";
import { Link } from "react-router-dom";

const plans = [
  {
    name: "Gratuit",
    description: "Parfait pour tester et découvrir n8nFlow",
    price: "0€",
    period: "toujours",
    icon: Zap,
    color: "text-gray-600",
    bgColor: "bg-gray-50",
    features: [
      "1 automatisation active",
      "100 exécutions/mois", 
      "Templates de base",
      "Support par email",
      "Documentation complète"
    ],
    limitations: [
      "Fonctionnalités limitées",
      "Pas de support prioritaire"
    ],
    cta: "Commencer gratuitement",
    popular: false
  },
  {
    name: "Pro",
    description: "Idéal pour les entrepreneurs et PME",
    price: "49€",
    period: "mois",
    icon: Star,
    color: "text-primary",
    bgColor: "bg-primary/5",
    features: [
      "10 automatisations actives",
      "5 000 exécutions/mois",
      "Tous les templates premium",
      "Support prioritaire",
      "Intégrations avancées",
      "Analytics détaillées",
      "Backup automatique",
      "Formation vidéo incluse"
    ],
    limitations: [],
    cta: "Démarrer l'essai Pro",
    popular: true
  },
  {
    name: "Entreprise",
    description: "Solution sur mesure pour grandes entreprises",
    price: "Sur devis",
    period: "",
    icon: Crown,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    features: [
      "Automatisations illimitées",
      "Exécutions illimitées",
      "Templates personnalisés",
      "Support dédié 24/7",
      "Déploiement on-premise",
      "Formation sur site",
      "SLA garanti",
      "Intégrations custom"
    ],
    limitations: [],
    cta: "Contacter l'équipe",
    popular: false
  }
];

const addOns = [
  {
    name: "Formation personnalisée",
    description: "Session de formation 1-to-1 avec un expert",
    price: "150€",
    duration: "2h"
  },
  {
    name: "Template sur mesure",
    description: "Création d'un template spécifique à vos besoins",
    price: "300€",
    duration: "Livré en 5-7 jours"
  },
  {
    name: "Migration complète",
    description: "Migration de vos processus existants vers n8n",
    price: "500€",
    duration: "Selon complexité"
  }
];

const Pricing = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-primary/5 to-primary-glow/5">
          <div className="container">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <h1 className="text-4xl lg:text-6xl font-bold">
                Des tarifs{" "}
                <span className="bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                  transparents
                </span>{" "}
                et abordables
              </h1>
              <p className="text-xl text-muted-foreground">
                Choisissez le plan qui correspond à vos besoins. 
                Changez ou annulez à tout moment, sans engagement.
              </p>
              <div className="flex justify-center">
                <div className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
                  <Rocket className="inline h-4 w-4 mr-2" />
                  30 jours d'essai gratuit sur tous les plans
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Plans */}
        <section className="py-20">
          <div className="container">
            <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {plans.map((plan, index) => {
                const Icon = plan.icon;
                return (
                  <Card 
                    key={index} 
                    className={`relative border-0 shadow-soft hover:shadow-medium transition-all duration-300 ${
                      plan.popular 
                        ? 'ring-2 ring-primary shadow-glow scale-105' 
                        : 'hover:-translate-y-1'
                    }`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                        <div className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                          Plus populaire
                        </div>
                      </div>
                    )}
                    
                    <CardHeader className={`text-center ${plan.bgColor} rounded-t-lg`}>
                      <div className={`w-12 h-12 mx-auto rounded-lg bg-white flex items-center justify-center mb-4 ${plan.color}`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <CardTitle className="text-2xl">{plan.name}</CardTitle>
                      <CardDescription className="text-muted-foreground">
                        {plan.description}
                      </CardDescription>
                      <div className="pt-4">
                        <div className="text-4xl font-bold">
                          {plan.price}
                          {plan.period && (
                            <span className="text-lg text-muted-foreground font-normal">
                              /{plan.period}
                            </span>
                          )}
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="p-6 space-y-6">
                      {/* Features */}
                      <div className="space-y-3">
                        {plan.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-center space-x-3">
                            <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                            <span className="text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>

                      {/* Limitations */}
                      {plan.limitations.length > 0 && (
                        <div className="pt-4 border-t border-border/50">
                          <div className="text-sm text-muted-foreground space-y-2">
                            {plan.limitations.map((limitation, limitIndex) => (
                              <div key={limitIndex} className="flex items-center space-x-3">
                                <div className="w-5 h-5 flex items-center justify-center">
                                  <div className="w-1 h-1 bg-muted-foreground rounded-full"></div>
                                </div>
                                <span>{limitation}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* CTA */}
                      <Button 
                        variant={plan.popular ? "hero" : "outline"} 
                        className="w-full"
                        asChild
                      >
                        <Link to={plan.name === "Entreprise" ? "/contact" : "/demo"}>
                          {plan.cta}
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Add-ons */}
        <section className="py-20 bg-muted/30">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <div className="text-center space-y-4 mb-12">
                <h2 className="text-3xl font-bold">Services complémentaires</h2>
                <p className="text-xl text-muted-foreground">
                  Boostez votre expérience avec nos services d'accompagnement
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {addOns.map((addon, index) => (
                  <Card key={index} className="card-gradient border-0 shadow-soft hover:shadow-medium transition-all duration-300 hover:-translate-y-1">
                    <CardHeader>
                      <CardTitle className="text-xl">{addon.name}</CardTitle>
                      <CardDescription>{addon.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-baseline justify-between mb-4">
                        <div className="text-2xl font-bold text-primary">{addon.price}</div>
                        <div className="text-sm text-muted-foreground">{addon.duration}</div>
                      </div>
                      <Button variant="outline" className="w-full" asChild>
                        <Link to="/contact">En savoir plus</Link>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20">
          <div className="container">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-12">Questions fréquentes</h2>
              
              <div className="space-y-6">
                <Card className="card-gradient border-0 shadow-soft">
                  <CardHeader>
                    <CardTitle className="text-lg">Puis-je changer de plan à tout moment ?</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      Oui, vous pouvez changer de plan ou annuler votre abonnement à tout moment. 
                      Les changements prennent effet immédiatement.
                    </p>
                  </CardContent>
                </Card>

                <Card className="card-gradient border-0 shadow-soft">
                  <CardHeader>
                    <CardTitle className="text-lg">Que se passe-t-il si je dépasse mes limites ?</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      Vos automatisations continueront de fonctionner. Nous vous proposerons automatiquement 
                      de passer au plan supérieur pour éviter toute interruption.
                    </p>
                  </CardContent>
                </Card>

                <Card className="card-gradient border-0 shadow-soft">
                  <CardHeader>
                    <CardTitle className="text-lg">Y a-t-il des frais cachés ?</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      Non, nos tarifs sont transparents. Pas de frais de configuration, d'activation ou de résiliation. 
                      Seuls les services complémentaires sont facturés en plus.
                    </p>
                  </CardContent>
                </Card>

                <Card className="card-gradient border-0 shadow-soft">
                  <CardHeader>
                    <CardTitle className="text-lg">Proposez-vous une garantie ?</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      Oui, nous offrons une garantie satisfait ou remboursé de 30 jours sur tous nos plans payants. 
                      Si vous n'êtes pas satisfait, nous vous remboursons intégralement.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-primary via-primary-hover to-primary-glow">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center space-y-6 text-white">
              <h2 className="text-3xl font-bold">
                Prêt à automatiser votre business ?
              </h2>
              <p className="text-xl text-white/90">
                Commencez dès aujourd'hui avec notre essai gratuit de 30 jours.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="glass" size="lg" asChild>
                  <Link to="/demo">Essai gratuit</Link>
                </Button>
                <Button variant="outline" size="lg" className="bg-white text-primary hover:bg-white/90" asChild>
                  <Link to="/contact">Parler à un expert</Link>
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

export default Pricing;