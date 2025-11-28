import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Users, Award, BookOpen } from "lucide-react";

const statsData = [
  {
    icon: Users,
    value: "1,200+",
    label: "Students Enrolled"
  },
  {
    icon: GraduationCap,
    value: "95%",
    label: "Graduation Rate"
  },
  {
    icon: Award,
    value: "50+",
    label: "Research Projects"
  },
  {
    icon: BookOpen,
    value: "30+",
    label: "Course Offerings"
  }
];

const DepartmentInfo = () => {
  return (
    <section className="py-16 px-4 bg-secondary/30">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Department Overview
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            The Department of Computer Science at CU University has been at the forefront
            of technological innovation for over 30 years, preparing students for successful
            careers in the ever-evolving tech industry.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {statsData.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card 
                key={stat.label}
                className="text-center transition-all duration-300 hover:shadow-lg hover:scale-105 hover:border-primary/50 animate-in fade-in slide-in-from-bottom-4 duration-500"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6">
                  <Icon className="w-12 h-12 mx-auto mb-4 text-primary" />
                  <div className="text-3xl font-bold text-foreground mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Card className="bg-card">
          <CardContent className="p-8">
            <h3 className="text-2xl font-bold text-foreground mb-4">Programs Offered</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-primary mb-2">Undergraduate</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Bachelor of Science in Computer Science</li>
                  <li>• Bachelor of Science in Software Engineering</li>
                  <li>• Minor in Computer Science</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-primary mb-2">Graduate</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Master of Science in Computer Science</li>
                  <li>• Ph.D. in Computer Science</li>
                  <li>• Certificate Programs in AI & Cybersecurity</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default DepartmentInfo;
