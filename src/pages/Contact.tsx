import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Mail, Phone, MessageCircle, MapPin, Clock, Send, Facebook, Instagram } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    subject: "",
    message: "",
    budget: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate form submission
    console.log("Form submitted:", formData);
    
    toast({
      title: "Message envoyé !",
      description: "Nous vous recontacterons dans les 24h."
    });

    // Reset form
    setFormData({
      name: "",
      email: "",
      company: "",
      subject: "",
      message: "",
      budget: ""
    });
  };

  const updateFormData = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-primary/5 to-primary-glow/5">
          <div className="container">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <h1 className="text-4xl lg:text-6xl font-bold">
                Parlons de votre{" "}
                <span className="bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                  projet d'automatisation
                </span>
              </h1>
              <p className="text-xl text-muted-foreground">
                Notre équipe d'experts est là pour vous accompagner dans la transformation 
                digitale de votre business. Contactez-nous pour un audit gratuit.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Content */}
        <section className="py-20">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
              {/* Contact Form */}
              <Card className="card-gradient border-0 shadow-medium">
                <CardHeader>
                  <CardTitle className="text-2xl">Envoyez-nous un message</CardTitle>
                  <CardDescription>
                    Décrivez-nous votre projet et nous vous recontacterons rapidement
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Nom complet *</Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => updateFormData("name", e.target.value)}
                          required
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => updateFormData("email", e.target.value)}
                          required
                          className="mt-1"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="company">Entreprise</Label>
                      <Input
                        id="company"
                        value={formData.company}
                        onChange={(e) => updateFormData("company", e.target.value)}
                        className="mt-1"
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="subject">Sujet *</Label>
                        <Select value={formData.subject} onValueChange={(value) => updateFormData("subject", value)}>
                          <SelectTrigger className="mt-1">
                            <SelectValue placeholder="Choisissez un sujet" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="demo">Demande de démo</SelectItem>
                            <SelectItem value="quote">Devis personnalisé</SelectItem>
                            <SelectItem value="support">Support technique</SelectItem>
                            <SelectItem value="partnership">Partenariat</SelectItem>
                            <SelectItem value="other">Autre</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="budget">Budget estimé</Label>
                        <Select value={formData.budget} onValueChange={(value) => updateFormData("budget", value)}>
                          <SelectTrigger className="mt-1">
                            <SelectValue placeholder="Sélectionnez une fourchette" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="< 500€">Moins de 500€</SelectItem>
                            <SelectItem value="500-1000€">500€ - 1 000€</SelectItem>
                            <SelectItem value="1000-5000€">1 000€ - 5 000€</SelectItem>
                            <SelectItem value="5000€+">Plus de 5 000€</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        placeholder="Décrivez votre projet, vos besoins, vos objectifs..."
                        value={formData.message}
                        onChange={(e) => updateFormData("message", e.target.value)}
                        required
                        className="mt-1 min-h-[120px]"
                      />
                    </div>

                    <Button type="submit" variant="hero" className="w-full">
                      <Send className="mr-2 h-4 w-4" />
                      Envoyer le message
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Contact Info */}
              <div className="space-y-8">
                {/* Direct Contact */}
                <Card className="card-gradient border-0 shadow-soft">
                  <CardHeader>
                    <CardTitle>Contactez-nous directement</CardTitle>
                    <CardDescription>
                      Préférez-vous nous contacter directement ? Utilisez l'un de ces moyens
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Button 
                      variant="outline" 
                      className="w-full justify-start h-auto p-4"
                      asChild
                    >
                      <a href="https://wa.me/22948740015" target="_blank" rel="noopener noreferrer">
                        <MessageCircle className="mr-3 h-5 w-5 text-green-600" />
                        <div className="text-left">
                          <div className="font-medium">WhatsApp</div>
                          <div className="text-sm text-muted-foreground">+229 48740015</div>
                        </div>
                      </a>
                    </Button>

                    <Button 
                      variant="outline" 
                      className="w-full justify-start h-auto p-4"
                      asChild
                    >
                      <a href="mailto:mcmarketn8nflow@gmail.com">
                        <Mail className="mr-3 h-5 w-5 text-blue-600" />
                        <div className="text-left">
                          <div className="font-medium">Email</div>
                          <div className="text-sm text-muted-foreground">mcmarketn8nflow@gmail.com</div>
                        </div>
                      </a>
                    </Button>

                    <Button 
                      variant="outline" 
                      className="w-full justify-start h-auto p-4"
                      asChild
                    >
                      <a href="tel:+22948740015">
                        <Phone className="mr-3 h-5 w-5 text-primary" />
                        <div className="text-left">
                          <div className="font-medium">Téléphone</div>
                          <div className="text-sm text-muted-foreground">+229 48740015</div>
                        </div>
                      </a>
                    </Button>
                  </CardContent>
                </Card>

                {/* Social Media */}
                <Card className="card-gradient border-0 shadow-soft">
                  <CardHeader>
                    <CardTitle>Suivez-nous</CardTitle>
                    <CardDescription>
                      Retrouvez-nous sur les réseaux sociaux pour les dernières actualités
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button 
                      variant="outline" 
                      className="w-full justify-start"
                      asChild
                    >
                      <a href="https://facebook.com/Hrobaz" target="_blank" rel="noopener noreferrer">
                        <Facebook className="mr-2 h-4 w-4" />
                        Facebook - Hrobaz
                      </a>
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full justify-start"
                      asChild
                    >
                      <a href="https://instagram.com/McMarket_n8n_flow" target="_blank" rel="noopener noreferrer">
                        <Instagram className="mr-2 h-4 w-4" />
                        Instagram - @McMarket_n8n_flow
                      </a>
                    </Button>
                  </CardContent>
                </Card>

                {/* Business Hours */}
                <Card className="card-gradient border-0 shadow-soft">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Clock className="mr-2 h-5 w-5" />
                      Horaires de support
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex justify-between">
                      <span>Lundi - Vendredi</span>
                      <span className="font-medium">9h00 - 18h00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Samedi</span>
                      <span className="font-medium">10h00 - 16h00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Dimanche</span>
                      <span className="text-muted-foreground">Fermé</span>
                    </div>
                    <div className="pt-2 mt-3 border-t border-border/50">
                      <p className="text-sm text-muted-foreground">
                        Support d'urgence disponible 24/7 pour les clients Entreprise
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Location */}
                <Card className="card-gradient border-0 shadow-soft">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <MapPin className="mr-2 h-5 w-5" />
                      Notre expertise
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      Basée en Afrique de l'Ouest, notre équipe accompagne des clients 
                      dans le monde entier pour leurs projets d'automatisation n8n.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Quick Access */}
        <section className="py-20 bg-muted/30">
          <div className="container">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <h2 className="text-3xl font-bold">Vous avez des questions ?</h2>
              <p className="text-xl text-muted-foreground">
                Consultez notre FAQ ou réservez un appel gratuit de 30 minutes avec un expert
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="outline" size="lg">
                  Consulter la FAQ
                </Button>
                <Button variant="hero" size="lg">
                  Réserver un appel gratuit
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

export default Contact;