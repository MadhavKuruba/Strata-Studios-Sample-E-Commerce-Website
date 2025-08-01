import Link from 'next/link';
import { Leaf, Heart, Globe } from 'lucide-react';

export default function CallToAction() {
  return (
    <section className="py-20 bg-gradient-to-br from-green-600 to-green-800 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-8">
          {/* Main CTA Content */}
          <div className="space-y-4">
            <h2 className="text-3xl lg:text-5xl font-bold">
              Join the Sustainable Revolution
            </h2>
            <p className="text-xl text-green-100 max-w-3xl mx-auto leading-relaxed">
              Every purchase you make contributes to a healthier planet. Join thousands of 
              conscious consumers who choose quality, sustainability, and ethical practices.
            </p>
          </div>

          {/* Impact Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-12">
            {[
              {
                icon: Leaf,
                stat: '50,000+',
                label: 'Plastic bottles saved',
                desc: 'Through our refillable packaging'
              },
              {
                icon: Heart,
                stat: '25,000+',
                label: 'Happy customers',
                desc: 'Loving our eco-friendly products'
              },
              {
                icon: Globe,
                stat: '100%',
                label: 'Carbon neutral',
                desc: 'All shipping and operations'
              }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="bg-white bg-opacity-20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <item.icon className="h-10 w-10 text-white" />
                </div>
                <div className="text-3xl font-bold mb-2">{item.stat}</div>
                <div className="text-lg font-semibold mb-1">{item.label}</div>
                <div className="text-green-100 text-sm">{item.desc}</div>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/products"
              className="bg-white text-green-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Start Shopping
            </Link>
            <Link
              href="/about"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-green-600 transition-colors"
            >
              Learn Our Story
            </Link>
          </div>
        </div>
      </div>

      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-x-32 -translate-y-32"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white opacity-5 rounded-full translate-x-48 translate-y-48"></div>
    </section>
  );
}