import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ProjectCardProps {
  title: string;
  category: string;
  description: string;
  imageUrl: string;
}

const ProjectCard = ({ title, category, description, imageUrl }: ProjectCardProps) => {
  return (
    <Card className="overflow-hidden hover-lift cursor-pointer group">
      <div className="aspect-video overflow-hidden bg-muted">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      <CardContent className="p-6">
        <Badge variant="secondary" className="mb-3">
          {category}
        </Badge>
        <h3 className="font-serif text-xl font-semibold mb-2 text-foreground">{title}</h3>
        <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
      </CardContent>
    </Card>
  );
};

export default ProjectCard;
