const Footer = () => {
  return (
    <footer className="bg-header text-header-foreground py-8 px-4">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
          <div>
            <h3 className="font-bold text-lg mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm opacity-90">
              <li><a href="#" className="hover:text-accent transition-colors">Admissions</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Academic Programs</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Research</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Student Resources</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-3">Contact Information</h3>
            <div className="space-y-2 text-sm opacity-90">
              <p>Department of Computer Science</p>
              <p>KL University</p>
              <p>Green Fields, Vaddeswaram</p>
              <p>Guntur, Andhra Pradesh 522302</p>
            </div>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-3">Office Hours</h3>
            <div className="space-y-2 text-sm opacity-90">
              <p>Monday - Friday: 9:00 AM - 5:00 PM</p>
              <p>Saturday: 10:00 AM - 2:00 PM</p>
              <p>Sunday: Closed</p>
            </div>
          </div>
        </div>
        <div className="border-t border-white/20 pt-6 text-center text-sm opacity-80">
          <p>&copy; {new Date().getFullYear()} KL University - Department of Computer Science. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
