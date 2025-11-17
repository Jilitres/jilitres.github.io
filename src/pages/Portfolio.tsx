import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ProjectCard from "@/components/ProjectCard";
import { Button } from "@/components/ui/button";

type Category = "all" | "podcast" | "interview" | "video" | "article";

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const projects = [
    {
      id: 1,
      title: "Série d'interviews experts industrie 4.0",
      category: "interview" as Category,
      description: "Valorisation de l'expertise technique à travers des interviews approfondies de dirigeants et experts métier.",
      imageUrl: "https://images.unsplash.com/photo-1560438718-eb61ede255eb?w=800&q=80"
    },
    {
      id: 2,
      title: "Podcast corporate B2B",
      category: "podcast" as Category,
      description: "Conception et production d'une série de podcasts pour révéler les coulisses d'une entreprise innovante.",
      imageUrl: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=800&q=80"
    },
    {
      id: 3,
      title: "Vidéo pédagogique processus métier",
      category: "video" as Category,
      description: "Vulgarisation d'un processus industriel complexe en vidéo courte et percutante pour les réseaux sociaux.",
      imageUrl: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&q=80"
    },
    {
      id: 4,
      title: "Série d'articles techniques",
      category: "article" as Category,
      description: "Rédaction d'une série d'articles de fond pour positionner une entreprise comme experte de son secteur.",
      imageUrl: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&q=80"
    },
    {
      id: 5,
      title: "Capsules vidéo réseaux sociaux",
      category: "video" as Category,
      description: "Production de contenus courts et engageants pour animer la présence digitale d'une marque B2B.",
      imageUrl: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80"
    },
    {
      id: 6,
      title: "Interview fondateurs startups",
      category: "interview" as Category,
      description: "Mise en lumière du parcours et de la vision de fondateurs d'entreprises innovantes.",
      imageUrl: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=800&q=80"
    }
  ];

  const categories = [
    { value: "all" as Category, label: "Tous" },
    { value: "podcast" as Category, label: "Podcast" },
    { value: "interview" as Category, label: "Interview" },
    { value: "video" as Category, label: "Vidéo" },
    { value: "article" as Category, label: "Article" }
  ];

  const filteredProjects = activeCategory === "all" 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12 animate-fade-in">
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Nos Réalisations
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Découvrez comment nous aidons les entreprises à valoriser leur expertise
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-12 animate-fade-in">
            {categories.map((category) => (
              <Button
                key={category.value}
                variant={activeCategory === category.value ? "default" : "outline"}
                onClick={() => setActiveCategory(category.value)}
                size="sm"
              >
                {category.label}
              </Button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 animate-slide-up">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                title={project.title}
                category={project.category}
                description={project.description}
                imageUrl={project.imageUrl}
              />
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Aucun projet dans cette catégorie pour le moment.</p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Portfolio;
