import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Video, Mic, FileText, Users } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Video,
      title: "Vidéo",
      description: "Interviews d'expertise, vidéos pédagogiques, captations événementielles et contenus pour réseaux sociaux. Chaque projet bénéficie d'une approche journalistique rigoureuse pour capter l'authenticité de votre savoir-faire.",
      benefits: [
        "Valorisation de votre expertise métier",
        "Contenus authentiques et crédibles",
        "Adaptés à vos audiences cibles",
        "Optimisés pour tous supports"
      ]
    },
    {
      icon: Mic,
      title: "Podcast",
      description: "De la conception éditoriale à la mise en ligne, nous accompagnons votre podcast corporate. Notre expertise journalistique garantit des contenus structurés, captivants et pédagogiques.",
      benefits: [
        "Stratégie éditoriale sur-mesure",
        "Enregistrement et production de qualité",
        "Montage et post-production",
        "Distribution et promotion"
      ]
    },
    {
      icon: FileText,
      title: "Rédaction & Stratégie Éditoriale",
      description: "Articles de fond, pages web, storytelling corporate. Nous transformons votre expertise en contenus clairs, structurés et engageants grâce à notre méthode journalistique.",
      benefits: [
        "Clarification de messages complexes",
        "Structuration éditoriale professionnelle",
        "Optimisation SEO et lisibilité",
        "Cohérence de votre ligne éditoriale"
      ]
    },
    {
      icon: Users,
      title: "Accompagnement & Conseil",
      description: "Audit éditorial, conseil en communication, structuration de messages et media training. Nous vous aidons à définir et déployer une stratégie de contenu cohérente et impactante.",
      benefits: [
        "Audit de votre communication existante",
        "Définition de votre ligne éditoriale",
        "Formation de vos équipes",
        "Accompagnement sur-mesure"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16 animate-fade-in">
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Nos Services
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Une approche journalistique au service de votre communication. Nous rendons votre expertise claire, crédible et captivante.
            </p>
          </div>

          <div className="space-y-24">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className={`flex flex-col ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  } gap-12 items-center animate-slide-up`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex-1">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-accent/10 mb-6">
                      <Icon className="w-8 h-8 text-accent" />
                    </div>
                    <h2 className="font-serif text-3xl font-bold mb-4 text-foreground">
                      {service.title}
                    </h2>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {service.description}
                    </p>
                    <div className="space-y-3">
                      <h3 className="font-semibold text-foreground">Ce que cela apporte à votre entreprise :</h3>
                      <ul className="space-y-2">
                        {service.benefits.map((benefit) => (
                          <li key={benefit} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <span className="text-accent mt-1">•</span>
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="aspect-square bg-muted rounded-lg"></div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="max-w-3xl mx-auto mt-24 text-center bg-muted p-12 rounded-lg">
            <h2 className="font-serif text-3xl font-bold mb-4 text-foreground">
              Une approche journalistique
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Notre méthode repose sur les fondamentaux du journalisme : interview approfondie, recherche d'angle, narration structurée, vérification des faits et pédagogie. Cette rigueur garantit des contenus authentiques, crédibles et impactants.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Services;
