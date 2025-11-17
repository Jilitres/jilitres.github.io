import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import nicolasImage from "@/assets/nicolas-pineau.jpg";

const About = () => {
  const values = [
    {
      title: "Transparence",
      description: "Nous croyons en une communication sincère et authentique, sans artifice."
    },
    {
      title: "Rigueur",
      description: "Notre méthode journalistique garantit des contenus précis, vérifiés et structurés."
    },
    {
      title: "Curiosité",
      description: "Nous explorons en profondeur votre expertise pour en révéler toute la richesse."
    },
    {
      title: "Pédagogie",
      description: "Nous rendons accessible ce qui est complexe, sans perdre en substance."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16 animate-fade-in">
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-foreground">
              À propos
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Un studio éditorial au service de votre expertise
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-16">
            <section className="animate-slide-up">
              <h2 className="font-serif text-3xl font-bold mb-6 text-foreground">Notre mission</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                Nestor Production aide les entreprises à rendre leur savoir-faire clair, crédible et captivant. Dans un monde saturé d'informations, nous appliquons les méthodes du journalisme pour clarifier, structurer et valoriser votre expertise.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Que ce soit en vidéo, en podcast ou à l'écrit, nous transformons votre connaissance métier en contenus qui parlent vraiment à vos audiences.
              </p>
            </section>

            <section className="animate-slide-up" style={{ animationDelay: "0.1s" }}>
              <h2 className="font-serif text-3xl font-bold mb-8 text-foreground">Nos valeurs</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {values.map((value) => (
                  <div key={value.title} className="p-6 bg-muted rounded-lg">
                    <h3 className="font-semibold text-lg mb-2 text-foreground">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="animate-slide-up" style={{ animationDelay: "0.2s" }}>
              <h2 className="font-serif text-3xl font-bold mb-6 text-foreground">Une approche journalistique</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Notre méthode s'inspire directement du journalisme professionnel :
              </p>
              <ul className="space-y-4 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <span className="text-accent font-bold mt-1">•</span>
                  <div>
                    <strong className="text-foreground">Interview approfondie</strong> pour comprendre votre métier et vos enjeux
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent font-bold mt-1">•</span>
                  <div>
                    <strong className="text-foreground">Recherche d'angle</strong> pour trouver l'approche la plus pertinente
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent font-bold mt-1">•</span>
                  <div>
                    <strong className="text-foreground">Narration structurée</strong> pour guider vos audiences
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent font-bold mt-1">•</span>
                  <div>
                    <strong className="text-foreground">Vérification et rigueur</strong> dans le traitement de l'information
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent font-bold mt-1">•</span>
                  <div>
                    <strong className="text-foreground">Pédagogie</strong> pour rendre accessible ce qui est complexe
                  </div>
                </li>
              </ul>
            </section>

            <section className="animate-slide-up bg-muted p-8 md:p-12 rounded-lg" style={{ animationDelay: "0.3s" }}>
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="w-48 h-48 rounded-full overflow-hidden flex-shrink-0">
                  <img
                    src={nicolasImage}
                    alt="Nicolas Pineau"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h2 className="font-serif text-2xl font-bold mb-4 text-foreground">Nicolas Pineau</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Journaliste de formation et créateur de contenus depuis plus de 10 ans, Nicolas a accompagné de nombreuses entreprises dans la valorisation de leur expertise.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Sa passion : transformer des connaissances techniques en récits clairs et captivants, grâce à une approche rigoureuse et sincère inspirée du journalisme.
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;
