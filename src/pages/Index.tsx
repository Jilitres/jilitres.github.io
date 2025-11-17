import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ServiceCard from "@/components/ServiceCard";
import { Button } from "@/components/ui/button";
import { Video, Mic, FileText, Users, ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-video-placeholder.jpg";

const Index = () => {
  const services = [
    {
      icon: Video,
      title: "Vidéo",
      description: "Interviews, vidéos pédagogiques, captations et contenus réseaux sociaux avec une approche journalistique."
    },
    {
      icon: Mic,
      title: "Podcast",
      description: "Conception, enregistrement et production de podcasts corporate authentiques et captivants."
    },
    {
      icon: FileText,
      title: "Rédaction",
      description: "Articles, pages web et storytelling pour clarifier et structurer votre expertise."
    },
    {
      icon: Users,
      title: "Conseil éditorial",
      description: "Stratégie de contenu, audit éditorial et accompagnement pour structurer vos messages."
    }
  ];

  const approach = [
    {
      title: "Journalistique",
      description: "Interview, angle, narration et vérification pour des contenus rigoureux."
    },
    {
      title: "Sincère",
      description: "Nous valorisons l'authenticité et la transparence dans chaque projet."
    },
    {
      title: "Pluridisciplinaire",
      description: "Vidéo, podcast, écrit : une expertise complète au service de votre message."
    },
    {
      title: "Orientée vérité",
      description: "Nous révélons votre savoir-faire tel qu'il est, sans artifice."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <iframe
            src="https://www.youtube.com/embed/YS3V1LQ6_58?autoplay=1&mute=1&loop=1&playlist=YS3V1LQ6_58&controls=0&showinfo=0&rel=0&modestbranding=1"
            title="Nestor Production"
            className="w-full h-full object-cover pointer-events-none"
            allow="autoplay; encrypted-media"
            allowFullScreen
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/70 to-primary/90"></div>
        </div>
        
        <div className="container mx-auto px-4 z-10 text-center animate-fade-in">
          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 text-primary-foreground">
            Rendre votre expertise claire, crédible et captivante.
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
            Studio éditorial multimédia — vidéo, podcast, rédaction
          </p>
          <Button asChild size="lg" variant="secondary" className="hover-lift">
            <Link to="/contact">
              Discutons de votre projet
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Ce que nous faisons
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Nous transformons votre expertise en contenus qui marquent les esprits
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 animate-slide-up">
            {services.map((service) => (
              <ServiceCard
                key={service.title}
                icon={service.icon}
                title={service.title}
                description={service.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section className="py-24 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Notre approche
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Une méthode inspirée du journalisme pour des contenus authentiques et impactants
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto animate-slide-up">
            {approach.map((item, index) => (
              <div 
                key={item.title} 
                className="text-center"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="font-serif text-2xl font-bold mb-3 text-foreground">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Nos réalisations
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Découvrez comment nous aidons les entreprises à valoriser leur savoir-faire
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12 animate-slide-up">
            {[1, 2, 3].map((i) => (
              <div key={i} className="aspect-video bg-muted rounded-lg hover-lift"></div>
            ))}
          </div>

          <div className="text-center">
            <Button asChild variant="outline" size="lg">
              <Link to="/realisations">
                Voir toutes nos réalisations
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Ils nous font confiance
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto animate-slide-up">
            <div className="bg-card p-8 rounded-lg shadow-soft">
              <p className="text-muted-foreground italic mb-4">
                "Nestor Production a su capter l'essence de notre expertise technique et la rendre accessible. Leurs vidéos nous ont permis de gagner en crédibilité auprès de nos clients."
              </p>
              <div className="font-semibold text-foreground">— Directrice Marketing, Industrie Tech</div>
            </div>

            <div className="bg-card p-8 rounded-lg shadow-soft">
              <p className="text-muted-foreground italic mb-4">
                "Une approche vraiment professionnelle et rigoureuse. Le podcast qu'ils ont créé pour nous reflète parfaitement notre vision et nos valeurs."
              </p>
              <div className="font-semibold text-foreground">— CEO, Startup B2B</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center animate-fade-in">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
            Prêt à valoriser votre expertise ?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Discutons de votre projet et voyons ensemble comment rendre votre savoir-faire clair, crédible et captivant.
          </p>
          <Button asChild size="lg" variant="secondary" className="hover-lift">
            <Link to="/contact">
              Contactez-nous
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
