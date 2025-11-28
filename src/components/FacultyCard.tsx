import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, BookOpen, MapPin } from "lucide-react";

interface FacultyCardProps {
  name: string;
  title: string;
  specialization: string;
  email: string;
  phone: string;
  office: string;
}

const FacultyCard = ({ name, title, specialization, email, phone, office }: FacultyCardProps) => {
  return (
    <Card className="transition-all duration-300 hover:shadow-xl hover:scale-105 hover:border-primary/50">
      <CardContent className="p-6">
        <div className="mb-4">
          <h3 className="text-2xl font-bold text-foreground mb-1">{name}</h3>
          <p className="text-primary font-semibold mb-2">{title}</p>
          <div className="flex items-start gap-2 text-muted-foreground">
            <BookOpen className="w-4 h-4 mt-1 flex-shrink-0" />
            <p className="text-sm">{specialization}</p>
          </div>
        </div>
        
        <div className="space-y-2 border-t pt-4">
          <div className="flex items-center gap-2 text-sm">
            <Mail className="w-4 h-4 text-primary" />
            <a href={`mailto:${email}`} className="hover:text-primary transition-colors">
              {email}
            </a>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Phone className="w-4 h-4 text-primary" />
            <span>{phone}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <MapPin className="w-4 h-4 text-primary" />
            <span>{office}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default FacultyCard;
