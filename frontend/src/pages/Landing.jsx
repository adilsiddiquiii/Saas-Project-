import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Hero from '../components/landing/Hero';
import FeatureBoxes from '../components/landing/FeatureBoxes';
import Button from '../components/ui/Button';

const Landing = () => {
  return (
    <div className="min-h-screen bg-dark-bg">
      <Navbar />
      <Hero />
      <FeatureBoxes />
      
      {/* Guide Section */}
      <section className="py-24 bg-dark-card">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                We're here to guide and help you at all times
              </h2>
              <p className="text-gray-400 text-lg mb-8">
                A good design is not only aesthetically pleasing, but also functional. It should be able to solve the problem
              </p>
              <Button variant="primary" size="lg">
                Explore
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {[
                { color: 'bg-orange-500', icon: '🎯' },
                { color: 'bg-yellow-500', icon: '💡' },
                { color: 'bg-blue-500', icon: '🚀' },
                { color: 'bg-purple-500', icon: '⚡' }
              ].map((item, idx) => (
                <div 
                  key={idx}
                  className="aspect-square bg-dark-bg rounded-3xl flex items-center justify-center text-6xl animate-float"
                  style={{ animationDelay: `${idx * 0.2}s` }}
                >
                  {item.icon}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Companies Section */}
      <section className="py-24 bg-dark-bg">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold text-white mb-12">
            Companies we Worked With in Since 2015
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center opacity-50">
            {['Smile', 'Urban', 'natural', 'WAVE', 'Happy', 'Alba'].map((company, idx) => (
              <div key={idx} className="text-2xl font-bold text-gray-500 hover:text-white transition-colors">
                {company}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container-custom">
          <div className="relative bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-3xl overflow-hidden">
            <div className="absolute inset-0 opacity-20">
              <svg className="w-full h-full" viewBox="0 0 1200 400">
                <path d="M0,200 Q300,100 600,200 T1200,200" fill="none" stroke="white" strokeWidth="2" opacity="0.3" />
              </svg>
            </div>
            <div className="relative p-12 md:p-16">
              <div className="max-w-2xl">
                <p className="text-white/80 mb-2">Limited Offer</p>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                  Fell Free to Join our 15 Days Free Trial
                </h2>
                <Button variant="secondary" size="lg">
                  Download Template
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-dark-card">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-white text-center mb-4">
            Get In Touch
          </h2>
          <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
            A good design is not only aesthetically pleasing, but also functional. It should be able to solve the problem
          </p>
          
          <form className="max-w-2xl mx-auto space-y-6">
            <input
              type="text"
              placeholder="Your email"
              className="input"
            />
            <input
              type="text"
              placeholder="Subject"
              className="input"
            />
            <textarea
              placeholder="Name"
              rows="6"
              className="input resize-none"
            />
            <Button variant="primary" size="lg" className="w-full">
              Submit
            </Button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Landing;
