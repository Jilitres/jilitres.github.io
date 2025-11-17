import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Mail, Linkedin, MapPin } from "lucide-react";
const Contact = () => {
  const {
    toast
  } = useToast();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    company: "",
    email: "",
    message: ""
  });
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Simple validation
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.message) {
      toast({
        title: "Erreur",
        description: "Veuillez remplir tous les champs obligatoires.",
        variant: "destructive"
      });
      return;
    }

    // Here you would typically send the form data to a backend
    console.log("Form submitted:", formData);
    toast({
      title: "Message envoyé !",
      description: "Nous vous répondrons dans les plus brefs délais."
    });

    // Reset form
    setFormData({
      firstName: "",
      lastName: "",
      company: "",
      email: "",
      message: ""
    });
  };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };
  return <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16 animate-fade-in">
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Discutons de votre projet
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Vous avez un projet éditorial ? Parlons-en ensemble.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="animate-slide-up">
              <h2 className="font-serif text-2xl font-bold mb-6 text-foreground">Envoyez-nous un message</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Input name="firstName" placeholder="Prénom *" value={formData.firstName} onChange={handleChange} required />
                  </div>
                  <div>
                    <Input name="lastName" placeholder="Nom *" value={formData.lastName} onChange={handleChange} required />
                  </div>
                </div>
                <Input name="company" placeholder="Entreprise" value={formData.company} onChange={handleChange} />
                <Input name="email" type="email" placeholder="Email *" value={formData.email} onChange={handleChange} required />
                <Textarea name="message" placeholder="Parlez-nous de votre projet *" value={formData.message} onChange={handleChange} rows={6} required />
                <Button type="submit" className="w-full">
                  Envoyer
                </Button>
              </form>
            </div>

            <div className="animate-slide-up" style={{
            animationDelay: "0.1s"
          }}>
              <h2 className="font-serif text-2xl font-bold mb-6 text-foreground">Coordonnées</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1 text-foreground">Email</h3>
                    <a href="mailto:contact@nestorproduction.fr" className="text-muted-foreground hover:text-accent transition-colors">nicolas@nestor-production.fr</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Linkedin className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1 text-foreground">LinkedIn</h3>
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-accent transition-colors">
                      Suivez-nous sur LinkedIn
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1 text-foreground">Localisation</h3>
                    <p className="text-muted-foreground">Lyon</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-muted rounded-lg">
                <h3 className="font-semibold mb-3 text-foreground">Pourquoi nous contacter ?</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Discuter de votre projet éditorial</li>
                  <li>• Obtenir un devis personnalisé</li>
                  <li>• Échanger sur vos besoins en contenu</li>
                  <li>• Planifier un premier rendez-vous</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>;
};
export default Contact;