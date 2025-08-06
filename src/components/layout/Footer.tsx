import { Link } from "react-router-dom";
import { Zap, Mail, Phone, Facebook, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-muted/50 border-t">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <div className="electric-logo flex items-center justify-center w-8 h-8 rounded-lg bg-primary electric-glow">
                <Zap className="h-5 w-5 text-primary-foreground lightning-bolt" />
              </div>
              <span className="font-bold text-xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                McMarket n8nFlow
              </span>
            </Link>
            <p className="text-muted-foreground mb-4 max-w-md">
              Automatisez vos tâches, développez votre business. La plateforme n°1 pour les PME, influenceurs et créateurs de contenu.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <a href="mailto:mcmarketn8nflow@gmail.com" className="hover:text-primary">
                  mcmarketn8nflow@gmail.com
                </a>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                <a href="https://wa.me/22948740015" target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                  +229 48740015
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4 mt-4">
              <a
                href="https://facebook.com/Hrobaz"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com/McMarket_n8n_flow"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/services/pme" className="hover:text-primary">Automatisation PME</Link></li>
              <li><Link to="/services/influenceurs" className="hover:text-primary">Solutions Influenceurs</Link></li>
              <li><Link to="/services/ecommerce" className="hover:text-primary">E-commerce</Link></li>
              <li><Link to="/services/creators" className="hover:text-primary">Créateurs de contenu</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold mb-4">Légal</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/legal/mentions" className="hover:text-primary">Mentions légales</Link></li>
              <li><Link to="/legal/privacy" className="hover:text-primary">Confidentialité</Link></li>
              <li><Link to="/legal/terms" className="hover:text-primary">CGU</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2024 McMarket n8nFlow. Tous droits réservés.</p>
        </div>
      </div>
      
      {/* Electric Lightning Line */}
      <div className="electric-bottom"></div>
    </footer>
  );
};

export default Footer;