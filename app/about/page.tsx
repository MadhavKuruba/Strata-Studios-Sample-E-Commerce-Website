'use client';

import Image from 'next/image';
import { Leaf, Users, Award, Globe, Heart, Recycle } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export default function AboutPage() {
  const values = [
    {
      icon: Leaf,
      title: 'Sustainability First',
      description: 'Every product we create is designed with the environment in mind, using only sustainable materials and eco-friendly processes.'
    },
    {
      icon: Heart,
      title: 'Ethical Sourcing',
      description: 'We partner with suppliers who share our commitment to fair trade, ethical labor practices, and community support.'
    },
    {
      icon: Award,
      title: 'Premium Quality',
      description: 'We never compromise on quality. Our products undergo rigorous testing to ensure they meet the highest standards.'
    },
    {
      icon: Globe,
      title: 'Global Impact',
      description: 'Through our partnerships and initiatives, we work to create positive environmental and social impact worldwide.'
    }
  ];

  const team = [
    {
      name: 'Sarah Johnson',
      role: 'Founder & CEO',
      image: 'https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=2',
      bio: 'Environmental scientist turned entrepreneur with 15 years of experience in sustainable product development.'
    },
    {
      name: 'Michael Chen',
      role: 'Head of Product',
      image: 'https://images.pexels.com/photos/3777931/pexels-photo-3777931.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=2',
      bio: 'Former chemical engineer specializing in green chemistry and sustainable manufacturing processes.'
    },
    {
      name: 'Emma Rodriguez',
      role: 'Sustainability Director',
      image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=2',
      bio: 'Sustainability expert with a passion for creating circular economy solutions and zero-waste initiatives.'
    },
    {
      name: 'David Kim',
      role: 'Head of Operations',
      image: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=2',
      bio: 'Operations specialist focused on building efficient, sustainable supply chains and ethical partnerships.'
    }
  ];

  const milestones = [
    { year: '2018', event: 'EcoLux founded with a mission to make sustainable living accessible' },
    { year: '2019', event: 'Launched our first product line of organic skincare products' },
    { year: '2020', event: 'Achieved carbon-neutral shipping and operations' },
    { year: '2021', event: 'Expanded to home and wellness products, reached 10,000 customers' },
    { year: '2022', event: 'Partnered with 50+ sustainable suppliers worldwide' },
    { year: '2023', event: 'Launched refillable packaging program, saved 100,000 plastic containers' },
    { year: '2024', event: 'Opened our first zero-waste flagship store' },
    { year: '2025', event: 'Continuing to innovate and expand our sustainable product ecosystem' }
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-green-50 to-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  Our Mission is
                  <span className="text-green-600 block">Sustainability</span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Founded in 2018, EcoLux was born from a simple belief: luxury and sustainability 
                  should go hand in hand. We're committed to creating premium products that care 
                  for both you and our planet.
                </p>
                <div className="flex items-center space-x-8 pt-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600">50K+</div>
                    <div className="text-sm text-gray-600">Happy Customers</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600">100%</div>
                    <div className="text-sm text-gray-600">Carbon Neutral</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600">7</div>
                    <div className="text-sm text-gray-600">Years Strong</div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square bg-gradient-to-br from-green-100 to-green-200 rounded-3xl overflow-hidden shadow-2xl">
                  <Image
                    src="https://images.pexels.com/photos/3735657/pexels-photo-3735657.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&dpr=2"
                    alt="Sustainable products and eco-friendly lifestyle - Placeholder about image"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">Our Story</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                EcoLux began when our founder, Sarah Johnson, couldn't find high-quality, 
                sustainable products that didn't compromise on luxury or effectiveness. 
                As an environmental scientist, she understood the urgent need for businesses 
                to operate more sustainably, and as a consumer, she wanted products that 
                aligned with her values.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                What started as a small collection of organic skincare products has grown 
                into a comprehensive ecosystem of sustainable living solutions. Today, we're 
                proud to serve over 50,000 customers worldwide, all while maintaining our 
                commitment to environmental stewardship and social responsibility.
              </p>
              <div className="bg-green-100 p-8 rounded-2xl">
                <blockquote className="text-xl italic text-green-800">
                  "We believe that taking care of yourself and taking care of the planet 
                  should be the same thing. Every product we create is a step toward a 
                  more sustainable future."
                </blockquote>
                <cite className="block mt-4 text-green-700 font-semibold">
                  — Sarah Johnson, Founder & CEO
                </cite>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                These core principles guide everything we do, from product development 
                to customer service and beyond.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <div key={index} className="text-center space-y-4">
                  <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto">
                    <value.icon className="h-10 w-10 text-green-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Team */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Our passionate team of experts is dedicated to creating products that 
                make a positive impact on both people and the planet.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, index) => (
                <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-square relative">
                    <Image
                      src={member.image}
                      alt={`${member.name} - ${member.role} - Placeholder team photo`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-1">{member.name}</h3>
                    <p className="text-green-600 font-medium mb-3">{member.role}</p>
                    <p className="text-gray-600 text-sm">{member.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Journey</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                From a small startup to a leading sustainable brand, here are the key 
                milestones in our journey toward a more sustainable future.
              </p>
            </div>
            <div className="max-w-4xl mx-auto">
              <div className="space-y-8">
                {milestones.map((milestone, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="bg-green-600 text-white w-16 h-16 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                      {milestone.year}
                    </div>
                    <div className="flex-1 bg-gray-50 p-6 rounded-lg">
                      <p className="text-gray-800">{milestone.event}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Impact Section */}
        <section className="py-20 bg-green-600 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-8">
              <h2 className="text-3xl lg:text-4xl font-bold">Our Environmental Impact</h2>
              <p className="text-xl text-green-100 max-w-3xl mx-auto">
                We measure our success not just in sales, but in the positive impact 
                we're making on the environment and communities worldwide.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
                <div className="text-center">
                  <Recycle className="h-16 w-16 mx-auto mb-4 text-green-200" />
                  <div className="text-4xl font-bold mb-2">500K+</div>
                  <div className="text-green-100">Plastic containers saved through our refill program</div>
                </div>
                <div className="text-center">
                  <Globe className="h-16 w-16 mx-auto mb-4 text-green-200" />
                  <div className="text-4xl font-bold mb-2">Carbon Neutral</div>
                  <div className="text-green-100">All operations and shipping since 2020</div>
                </div>
                <div className="text-center">
                  <Users className="h-16 w-16 mx-auto mb-4 text-green-200" />
                  <div className="text-4xl font-bold mb-2">1,000+</div>
                  <div className="text-green-100">Jobs supported in sustainable supply chains</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}