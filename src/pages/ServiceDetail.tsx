import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle, ArrowLeft, ExternalLink, MessageCircle, Mail, Phone, Instagram } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Mock service data - in a real app this would come from a backend
const getServiceData = (id: string) => {
  const services: Record<string, any> = {
    pme: {
      title: "PME & Entreprises",
      description: "Solution complète d'automatisation pour les PME",
      longDescription: "Transformez votre PME avec nos automatisations intelligentes. Gagnez du temps sur les tâches répétitives et concentrez-vous sur la croissance de votre business.",
      features: [
        "CRM automatisé avec scoring des leads",
        "Facturation récurrente et relances automatiques",
        "Gestion des stocks avec alertes",
        "Workflow de validation des devis",
        "Rapports automatiques de performance",
        "Synchronisation comptabilité"
      ],
      benefits: [
        "Économisez jusqu'à 20h par semaine",
        "Réduisez les erreurs de 90%",
        "Augmentez vos ventes de 30%",
        "Améliorez la satisfaction client"
      ],
      setupTime: "2-3 jours",
      price: "49€/mois"
    },
    influenceurs: {
      title: "Influenceurs",
      description: "Automatisation complète pour influenceurs",
      longDescription: "Maximisez votre impact et votre reach avec nos outils d'automatisation spécialement conçus pour les influenceurs.",
      features: [
        "Publication automatique multi-plateforme",
        "Gestion des partenariats et collaborations",
        "Analytics avancées et reporting",
        "Engagement automatique intelligent",
        "Gestion des media kits",
        "Suivi des performances par hashtag"
      ],
      benefits: [
        "Publiez sur 5+ plateformes en 1 clic",
        "Triez automatiquement vos opportunités",
        "Suivez vos KPIs en temps réel",
        "Optimisez votre taux d'engagement"
      ],
      setupTime: "1-2 jours",
      price: "39€/mois"
    },
    creators: {
      title: "Créateurs de contenu",
      description: "Workflow optimisé pour créateurs",
      longDescription: "Libérez votre créativité en automatisant toutes les tâches techniques et administratives de votre activité de créateur.",
      features: [
        "Upload automatique cross-platform",
        "Optimisation SEO automatique",
        "Gestion des droits et licences",
        "Backup automatique des créations",
        "Workflow de publication programmée",
        "Monétisation intelligente"
      ],
      benefits: [
        "Concentrez-vous sur la création",
        "Multipliez votre reach par 3",
        "Sécurisez vos créations",
        "Optimisez vos revenus"
      ],
      setupTime: "1-2 jours",
      price: "29€/mois"
    },
    ecommerce: {
      title: "E-commerce",
      description: "Automatisation e-commerce complète",
      longDescription: "Boostez vos ventes et réduisez vos coûts opérationnels avec notre suite d'automatisations e-commerce.",
      features: [
        "Gestion automatique des stocks",
        "Relance panier abandonné intelligente",
        "Upselling et cross-selling automatique",
        "Support client 24/7 automatisé",
        "Gestion des avis et reviews",
        "Synchronisation multi-canal"
      ],
      benefits: [
        "Augmentez vos ventes de 40%",
        "Réduisez le taux d'abandon de 60%",
        "Automatisez 80% du support client",
        "Optimisez votre inventaire"
      ],
      setupTime: "3-5 jours",
      price: "59€/mois"
    },
    marketing: {
      title: "Marketing Digital",
      description: "Automatisation marketing avancée",
      longDescription: "Créez des campagnes marketing hautement performantes avec notre suite d'outils d'automatisation.",
      features: [
        "Email marketing automation",
        "Lead scoring et nurturing",
        "Retargeting automatique",
        "A/B testing intelligent",
        "Social media automation",
        "Attribution multi-touch"
      ],
      benefits: [
        "Multipliez vos conversions par 3",
        "Réduisez le coût d'acquisition",
        "Personnalisez à grande échelle",
        "Optimisez le ROI en temps réel"
      ],
      setupTime: "2-4 jours",
      price: "79€/mois"
    },
    consulting: {
      title: "Consulting & Formation",
      description: "Automatisation pour consultants",
      longDescription: "Scalez votre activité de consulting avec nos automatisations dédiées aux formateurs et consultants.",
      features: [
        "Onboarding automatique des clients",
        "Delivery de contenu programmée",
        "Suivi de progression personnalisé",
        "Génération de certificats",
        "Facturation et planification",
        "Feedback et évaluations automatiques"
      ],
      benefits: [
        "Gérez 3x plus de clients",
        "Automatisez 70% de l'admin",
        "Améliorez la satisfaction",
        "Réduisez le temps de formation"
      ],
      setupTime: "2-3 jours",
      price: "69€/mois"
    }
  };
  
  return services[id] || null;
};

const ContactModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Contactez-nous pour finaliser</DialogTitle>
          <DialogDescription>
            Votre demande a été prise en compte. Contactez notre équipe pour finaliser votre automatisation et obtenir les tutoriels de configuration.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <Button className="w-full justify-start" variant="outline" asChild>
            <a href="https://wa.me/22948740015" target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2 h-4 w-4" />
              WhatsApp: +229 48740015
            </a>
          </Button>
          <Button className="w-full justify-start" variant="outline" asChild>
            <a href="https://facebook.com/Hrobaz" target="_blank" rel="noopener noreferrer">
              <ExternalLink className="mr-2 h-4 w-4" />
              Facebook: Hrobaz
            </a>
          </Button>
          <Button className="w-full justify-start" variant="outline" asChild>
            <a href="https://instagram.com/McMarket_n8n_flow" target="_blank" rel="noopener noreferrer">
              <Instagram className="mr-2 h-4 w-4" />
              Instagram: @McMarket_n8n_flow
            </a>
          </Button>
          <Button className="w-full justify-start" variant="outline" asChild>
            <a href="mailto:mcmarketn8nflow@gmail.com">
              <Mail className="mr-2 h-4 w-4" />
              Email: mcmarketn8nflow@gmail.com
            </a>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

const ServiceDetail = () => {
  const { serviceId } = useParams();
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [showContactModal, setShowContactModal] = useState(false);
  const [hasN8nAccount, setHasN8nAccount] = useState<boolean | null>(null);

  const service = serviceId ? getServiceData(serviceId) : null;

  if (!service) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container py-20 text-center">
          <h1 className="text-4xl font-bold mb-4">Service non trouvé</h1>
          <p className="text-muted-foreground mb-8">Ce service n'existe pas ou a été supprimé.</p>
          <Button asChild>
            <Link to="/services">Retour aux services</Link>
          </Button>
        </main>
        <Footer />
      </div>
    );
  }

  const handleGetStarted = async () => {
    if (hasN8nAccount === null) {
      toast({
        title: "Répondez d'abord à la question",
        description: "Veuillez indiquer si vous avez déjà un compte n8n.",
        variant: "destructive"
      });
      return;
    }

    // Simulate sending email to manager
    const emailData = {
      service: service.title,
      userEmail: email || "Non renseigné",
      timestamp: new Date().toISOString(),
      hasN8nAccount,
      userAgent: navigator.userAgent
    };

    // In a real app, this would be an API call
    console.log("Email sent to manager:", emailData);

    if (!hasN8nAccount) {
      // Redirect to n8n.io in a new tab
      window.open("https://n8n.io", "_blank");
    }

    // Show contact modal
    setShowContactModal(true);

    toast({
      title: "Demande envoyée !",
      description: "Notre équipe a été notifiée et va vous contacter rapidement."
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* Breadcrumb */}
        <section className="py-8 border-b">
          <div className="container">
            <Button variant="ghost" asChild className="mb-4">
              <Link to="/services">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Retour aux services
              </Link>
            </Button>
          </div>
        </section>

        {/* Service Header */}
        <section className="py-12 bg-gradient-to-br from-primary/5 to-primary-glow/5">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-4xl lg:text-6xl font-bold mb-4">
                {service.title}
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                {service.longDescription}
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="bg-white rounded-lg px-4 py-2 shadow-soft">
                  <span className="text-sm text-muted-foreground">Prix:</span>
                  <span className="ml-2 font-bold text-primary">{service.price}</span>
                </div>
                <div className="bg-white rounded-lg px-4 py-2 shadow-soft">
                  <span className="text-sm text-muted-foreground">Mise en place:</span>
                  <span className="ml-2 font-bold">{service.setupTime}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Service Details */}
        <section className="py-20">
          <div className="container">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Features & Benefits */}
              <div className="lg:col-span-2 space-y-12">
                <Card className="card-gradient border-0 shadow-soft">
                  <CardHeader>
                    <CardTitle>Fonctionnalités incluses</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      {service.features.map((feature: string, index: number) => (
                        <div key={index} className="flex items-start space-x-3">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="card-gradient border-0 shadow-soft">
                  <CardHeader>
                    <CardTitle>Bénéfices pour votre business</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {service.benefits.map((benefit: string, index: number) => (
                        <div key={index} className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span className="font-medium">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Order Form */}
              <div className="space-y-6">
                <Card className="card-gradient border-0 shadow-medium sticky top-24">
                  <CardHeader>
                    <CardTitle>Démarrer avec cette solution</CardTitle>
                    <CardDescription>
                      Répondez à quelques questions pour commencer
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* n8n Account Question */}
                    <div>
                      <Label className="text-base font-medium">
                        Avez-vous déjà un compte n8n ?
                      </Label>
                      <div className="mt-3 space-y-2">
                        <Button
                          variant={hasN8nAccount === true ? "default" : "outline"}
                          className="w-full justify-start"
                          onClick={() => setHasN8nAccount(true)}
                        >
                          Oui, j'ai déjà un compte n8n
                        </Button>
                        <Button
                          variant={hasN8nAccount === false ? "default" : "outline"}
                          className="w-full justify-start"
                          onClick={() => setHasN8nAccount(false)}
                        >
                          Non, je dois créer un compte
                        </Button>
                      </div>
                    </div>

                    {/* Email Input */}
                    <div>
                      <Label htmlFor="email">Email (optionnel)</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="votre@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="mt-1"
                      />
                    </div>

                    {/* CTA Button */}
                    <Button 
                      variant="hero" 
                      className="w-full"
                      onClick={handleGetStarted}
                    >
                      Commencer maintenant
                    </Button>

                    <p className="text-xs text-muted-foreground text-center">
                      En cliquant, vous acceptez d'être contacté par notre équipe pour finaliser la configuration.
                    </p>
                  </CardContent>
                </Card>

                {/* Contact Direct */}
                <Card className="border-primary/20 bg-primary/5">
                  <CardHeader>
                    <CardTitle className="text-primary">Besoin d'aide ?</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button variant="outline" size="sm" className="w-full justify-start" asChild>
                      <a href="https://wa.me/22948740015" target="_blank" rel="noopener noreferrer">
                        <MessageCircle className="mr-2 h-4 w-4" />
                        WhatsApp
                      </a>
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start" asChild>
                      <a href="mailto:mcmarketn8nflow@gmail.com">
                        <Mail className="mr-2 h-4 w-4" />
                        Email
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <ContactModal isOpen={showContactModal} onClose={() => setShowContactModal(false)} />
    </div>
  );
};

export default ServiceDetail;