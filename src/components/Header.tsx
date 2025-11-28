import { Mail, Phone, MapPin } from "lucide-react";

const Header = () => {
  return (
    <header className="bg-header text-header-foreground shadow-lg">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
              KL University
            </h1>
            <p className="text-sm md:text-base opacity-90 mt-1">
              Department of Computer Science
            </p>
          </div>
          <div className="flex flex-col md:flex-row gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <span>+91 863 234 5678</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <span>kl@kl.edu</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>Building A, Room 301</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
