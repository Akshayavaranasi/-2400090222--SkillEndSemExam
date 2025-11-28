import FacultyCard from "./FacultyCard";

const facultyData = [
  {
    name: "Dr. Rajesh Kumar",
    title: "Department Chair & Professor",
    specialization: "Artificial Intelligence, Machine Learning, Neural Networks",
    email: "r.kumar@kl.edu",
    phone: "+91 863 234 5601",
    office: "Main Block, Room 305, Vijayawada"
  },
  {
    name: "Dr. Priya Sharma",
    title: "Associate Professor",
    specialization: "Software Engineering, Cloud Computing, DevOps",
    email: "p.sharma@kl.edu",
    phone: "+91 863 234 5602",
    office: "Main Block, Room 307, Vijayawada"
  },
  {
    name: "Dr. Arjun Reddy",
    title: "Assistant Professor",
    specialization: "Cybersecurity, Network Security, Cryptography",
    email: "a.reddy@kl.edu",
    phone: "+91 863 234 5603",
    office: "Main Block, Room 309, Vijayawada"
  },
  {
    name: "Dr. Kavita Menon",
    title: "Professor",
    specialization: "Data Science, Big Data Analytics, Database Systems",
    email: "k.menon@kl.edu",
    phone: "+91 863 234 5604",
    office: "Main Block, Room 311, Vijayawada"
  },
  {
    name: "Dr. Anil Patel",
    title: "Associate Professor",
    specialization: "Human-Computer Interaction, UX Design, Mobile Development",
    email: "a.patel@kl.edu",
    phone: "+91 863 234 5605",
    office: "Main Block, Room 313, Vijayawada"
  },
  {
    name: "Dr. Sunita Desai",
    title: "Assistant Professor",
    specialization: "Computer Graphics, Game Development, Virtual Reality",
    email: "s.desai@kl.edu",
    phone: "+91 863 234 5606",
    office: "Main Block, Room 315, Vijayawada"
  }
];

const FacultyDirectory = () => {
  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our Faculty
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Meet our distinguished faculty members who are dedicated to advancing
            computer science education and research.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {facultyData.map((faculty, index) => (
            <div 
              key={faculty.email}
              className="animate-in fade-in slide-in-from-bottom-6 duration-500"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <FacultyCard {...faculty} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FacultyDirectory;
