import { Github, Twitter, Youtube } from 'lucide-react';

const Footer = () => {
  const sections = [
    {
      title: 'Sections',
      links: ['Header', 'Features', 'Attraction', 'Contact']
    },
    {
      title: 'Ourself',
      links: ['Donate', 'Benefits', 'Creator\'s Tools', 'Statistic Data']
    },
    {
      title: 'Useful',
      links: ['Modern Tips', 'Contact', 'Attraction', 'Statistic Data']
    }
  ];

  return (
    <footer className="bg-dark-bg border-t border-dark-lighter py-16">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white">
                  <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="currentColor" />
                  <path d="M2 17L12 22L22 17M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span className="text-xl font-bold text-white">Squid</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              A good design is not only aesthetically pleasing, but also functional. It should be able to solve the problem
            </p>
          </div>

          {/* Links Sections */}
          {sections.map((section, idx) => (
            <div key={idx}>
              <h4 className="text-white font-semibold mb-4">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link, linkIdx) => (
                  <li key={linkIdx}>
                    <a 
                      href="#" 
                      className="text-gray-400 hover:text-white transition-colors text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-dark-lighter flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-sm">
            All Right © Reserved By Brandio | May June 2023
          </p>
          
          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a 
              href="#" 
              className="w-10 h-10 bg-dark-card hover:bg-gradient-primary rounded-full flex items-center justify-center transition-all hover:scale-110"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a 
              href="#" 
              className="w-10 h-10 bg-dark-card hover:bg-gradient-primary rounded-full flex items-center justify-center transition-all hover:scale-110"
            >
              <Youtube className="w-5 h-5" />
            </a>
            <a 
              href="#" 
              className="w-10 h-10 bg-dark-card hover:bg-gradient-primary rounded-full flex items-center justify-center transition-all hover:scale-110"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
