import { motion } from 'framer-motion';
import { Globe, Mountain, Plane, Users, Camera, Clock } from 'lucide-react';

interface AdventureStepProps {
  onSelect: (value: string) => void;
}

export const AdventureDestinationStep = ({ onSelect }: AdventureStepProps) => {
  const destinations = [
    {
      id: 'pakistan',
      title: 'Pakistan Mountains',
      description: 'Hunza, Skardu, Fairy Meadows',
      icon: Mountain,
      image: '/lovable-uploads/couple-outdoor-portrait.jpg'
    },
    {
      id: 'swiss',
      title: 'Swiss Alps',
      description: 'Zermatt, Interlaken, St. Moritz',
      icon: Mountain,
      image: '/lovable-uploads/couple-outdoor-portrait.jpg'
    },
    {
      id: 'iceland',
      title: 'Iceland',
      description: 'Northern lights, glaciers, waterfalls',
      icon: Globe,
      image: '/lovable-uploads/couple-outdoor-portrait.jpg'
    },
    {
      id: 'norway',
      title: 'Norway Fjords',
      description: 'Bergen, Geiranger, Lofoten Islands',
      icon: Globe,
      image: '/lovable-uploads/couple-outdoor-portrait.jpg'
    },
    {
      id: 'newzealand',
      title: 'New Zealand',
      description: 'Queenstown, Milford Sound, Lake Tekapo',
      icon: Globe,
      image: '/lovable-uploads/couple-outdoor-portrait.jpg'
    },
    {
      id: 'custom',
      title: 'Custom Destination',
      description: 'Tell us your dream location',
      icon: Globe,
      image: '/lovable-uploads/couple-outdoor-portrait.jpg'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-serif text-primary">Where shall we create your adventure?</h2>
        <p className="text-muted-foreground">Choose your dream destination - we handle all logistics</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {destinations.map((dest) => (
          <motion.button
            key={dest.id}
            onClick={() => onSelect(dest.id)}
            className="group relative overflow-hidden rounded-lg border border-border bg-card p-6 text-left hover:border-primary transition-all"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <dest.icon className="w-8 h-8 text-primary mb-3" />
            <h3 className="font-semibold text-lg mb-2">{dest.title}</h3>
            <p className="text-sm text-muted-foreground">{dest.description}</p>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export const AdventureTravelStep = ({ onSelect }: AdventureStepProps) => {
  const travelOptions = [
    {
      id: 'none',
      title: 'No Visa Needed',
      description: 'I have valid travel documents',
      icon: Plane
    },
    {
      id: 'single',
      title: 'Single Country Visa',
      description: 'Need visa assistance for one destination',
      icon: Plane
    },
    {
      id: 'multi',
      title: 'Multi-Country Travel',
      description: 'Planning complex itinerary with multiple visas',
      icon: Globe
    }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-serif text-primary">Travel logistics support</h2>
        <p className="text-muted-foreground">Our travel partners handle visas, flights, and accommodations worldwide</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
        {travelOptions.map((option) => (
          <motion.button
            key={option.id}
            onClick={() => onSelect(option.id)}
            className="group relative overflow-hidden rounded-lg border border-border bg-card p-6 text-center hover:border-primary transition-all"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <option.icon className="w-10 h-10 text-primary mx-auto mb-3" />
            <h3 className="font-semibold text-lg mb-2">{option.title}</h3>
            <p className="text-sm text-muted-foreground">{option.description}</p>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export const AdventureStyleStep = ({ onSelect }: AdventureStepProps) => {
  const styles = [
    {
      id: 'relaxed',
      title: 'Relaxed Luxury',
      description: 'Scenic views, fine dining, comfortable pace',
      icon: Mountain
    },
    {
      id: 'active',
      title: 'Active Adventure',
      description: 'Hiking, exploration, guided activities',
      icon: Users
    },
    {
      id: 'extreme',
      title: 'Extreme Experiences',
      description: 'Helicopter tours, glacier trekking, thrill-seeking',
      icon: Mountain
    },
    {
      id: 'cultural',
      title: 'Cultural Immersion',
      description: 'Local traditions, culinary experiences, heritage sites',
      icon: Globe
    }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-serif text-primary">What's your adventure style?</h2>
        <p className="text-muted-foreground">We'll tailor the experience to your comfort and excitement level</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
        {styles.map((style) => (
          <motion.button
            key={style.id}
            onClick={() => onSelect(style.id)}
            className="group relative overflow-hidden rounded-lg border border-border bg-card p-6 text-left hover:border-primary transition-all"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <style.icon className="w-8 h-8 text-primary mb-3" />
            <h3 className="font-semibold text-lg mb-2">{style.title}</h3>
            <p className="text-sm text-muted-foreground">{style.description}</p>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export const AdventureDurationStep = ({ onSelect }: AdventureStepProps) => {
  const durations = [
    {
      id: '3day',
      title: '3-Day Getaway',
      price: 'From $15,000 USD',
      description: 'Weekend luxury escape',
      icon: Clock,
      features: ['2 nights accommodation', 'Key locations', 'Social media content package']
    },
    {
      id: '7day',
      title: '7-Day Experience',
      price: 'From $25,000 USD',
      description: 'Full immersive journey',
      icon: Clock,
      features: ['6 nights accommodation', 'Multiple locations', 'Full cinematic documentation']
    },
    {
      id: '14day',
      title: '14-Day Expedition',
      price: 'From $50,000 USD',
      description: 'Epic adventure documentary',
      icon: Clock,
      features: ['13 nights accommodation', 'Cross-country itinerary', 'Feature-length film']
    },
    {
      id: 'custom',
      title: 'Custom Duration',
      price: 'Bespoke pricing',
      description: 'Design your perfect timeline',
      icon: Camera,
      features: ['Flexible itinerary', 'Tailored experiences', 'Custom documentation']
    }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-serif text-primary">How long is your adventure?</h2>
        <p className="text-muted-foreground">Pricing includes travel coordination, luxury accommodations, and cinematic documentation</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {durations.map((duration) => (
          <motion.button
            key={duration.id}
            onClick={() => onSelect(duration.id)}
            className="group relative overflow-hidden rounded-lg border border-border bg-card p-6 text-left hover:border-primary transition-all"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-start justify-between mb-3">
              <duration.icon className="w-8 h-8 text-primary" />
              <span className="text-sm font-semibold text-primary">{duration.price}</span>
            </div>
            <h3 className="font-semibold text-xl mb-2">{duration.title}</h3>
            <p className="text-sm text-muted-foreground mb-4">{duration.description}</p>
            <ul className="space-y-1">
              {duration.features.map((feature, idx) => (
                <li key={idx} className="text-xs text-muted-foreground flex items-center">
                  <span className="w-1 h-1 rounded-full bg-primary mr-2" />
                  {feature}
                </li>
              ))}
            </ul>
          </motion.button>
        ))}
      </div>
    </div>
  );
};