import { Layers, FileText, Image, Scissors, PieChart, Maximize } from 'lucide-react';
import Card from '../ui/Card';

const FeatureBoxes = () => {
  const features = [
    {
      icon: <FileText className="w-8 h-8" />,
      title: 'Fully Customizable',
      description: 'A good design is not only aesthetically pleasing, but also functional. It should be able to solve the problem'
    },
    {
      icon: <Layers className="w-8 h-8" />,
      title: 'Fully Customizable',
      description: 'A good design is not only aesthetically pleasing, but also functional. It should be able to solve the problem'
    },
    {
      icon: <Image className="w-8 h-8" />,
      title: 'Fully Customizable',
      description: 'A good design is not only aesthetically pleasing, but also functional. It should be able to solve the problem'
    },
    {
      icon: <Scissors className="w-8 h-8" />,
      title: 'Fully Customizable',
      description: 'A good design is not only aesthetically pleasing, but also functional. It should be able to solve the problem'
    },
    {
      icon: <PieChart className="w-8 h-8" />,
      title: 'Fully Customizable',
      description: 'A good design is not only aesthetically pleasing, but also functional. It should be able to solve the problem'
    },
    {
      icon: <Maximize className="w-8 h-8" />,
      title: 'Fully Customizable',
      description: 'A good design is not only aesthetically pleasing, but also functional. It should be able to solve the problem'
    }
  ];

  return (
    <section id="features" className="pt-[260px] pb-24 bg-dark-bg">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Feature Boxes
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A good design is not only aesthetically pleasing, but also functional. It should be able to solve the problem
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <Card key={idx} hover className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-primary rounded-2xl mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureBoxes;
