import { Link } from "react-router-dom";
import { Mail, Linkedin } from "lucide-react";
const Footer = () => {
  return <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-serif text-xl font-bold mb-4">Nestor Production</h3>
            <p className="text-sm opacity-90">
              Studio éditorial multimédia spécialisé en vidéo, podcast et rédaction.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/services" className="opacity-90 hover:opacity-100 hover:text-accent transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/realisations" className="opacity-90 hover:opacity-100 hover:text-accent transition-colors">
                  Réalisations
                </Link>
              </li>
              <li>
                <Link to="/a-propos" className="opacity-90 hover:opacity-100 hover:text-accent transition-colors">
                  À propos
                </Link>
              </li>
              <li>
                <Link to="/contact" className="opacity-90 hover:opacity-100 hover:text-accent transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="space-y-2 text-sm">
              <a href="mailto:contact@nestorproduction.fr" className="flex items-center gap-2 opacity-90 hover:opacity-100 hover:text-accent transition-colors">nicolas@nestor-production.fr<Mail size={16} />
                contact@nestorproduction.fr
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 opacity-90 hover:opacity-100 hover:text-accent transition-colors">
                <Linkedin size={16} />
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-primary-foreground/20 text-center text-sm opacity-75">
          <p>&copy; {new Date().getFullYear()} Nestor Production. Tous droits réservés.</p>
        </div>
      </div>
    </footer>;
};
export default Footer;