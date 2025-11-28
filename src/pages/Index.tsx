import Header from "@/components/Header";
import Hero from "@/components/Hero";
import DepartmentInfo from "@/components/DepartmentInfo";
import FacultyDirectory from "@/components/FacultyDirectory";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <DepartmentInfo />
        <FacultyDirectory />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
