import React from 'react';
import { Instagram, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const SocialIntegration = () => {
  const whatsappNumber = '+923460346072';
  const instagramHandle = 'alveenas_photography'; // Replace with actual handle
  const whatsappMessage = encodeURIComponent('I found your photography work online and would love to learn more about your services.');

  return (
    <section className="py-24 px-4 bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-playfair gold-text-gradient mb-6">
          Not ready to book yet?
        </h2>
        <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
          Follow our journey on social media to see our latest work and get inspired for your own celebration.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Button
            asChild
            size="lg"
            className="group relative overflow-hidden bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white border-0"
          >
            <a
              href={`https://instagram.com/${instagramHandle}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3"
            >
              <Instagram className="w-5 h-5" />
              <span>Follow on Instagram</span>
            </a>
          </Button>

          <Button
            asChild
            size="lg"
            variant="outline"
            className="group border-2 border-primary/20 hover:border-primary/40 hover:bg-primary/5"
          >
            <a
              href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Message on WhatsApp</span>
            </a>
          </Button>
        </div>

        <p className="text-sm text-muted-foreground mt-12">
          We share behind-the-scenes moments, client celebrations, and cultural traditions that inspire our work.
        </p>
      </div>
    </section>
  );
};

export default SocialIntegration;
