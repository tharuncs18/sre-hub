import { User, Target, Users, Heart } from 'lucide-react';

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">About THAVA</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Empowering Site Reliability Engineers with the knowledge and resources they need to build and maintain resilient systems.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-16">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
          <p className="text-gray-600 mb-6">
            THAVA was created to address a simple problem: finding quality, curated resources for Site Reliability Engineering 
            can be time-consuming and overwhelming. We believe that knowledge sharing is fundamental to building better, more 
            reliable systems.
          </p>
          <p className="text-gray-600 mb-6">
            Our mission is to provide a centralized platform where SRE professionals can discover, learn, and grow their 
            skills through carefully curated content, practical resources, and community-driven insights.
          </p>
          <p className="text-gray-600">
            Whether you're just starting your SRE journey or you're a seasoned professional looking to stay current with 
            industry best practices, THAVA is designed to support your continuous learning and professional development.
          </p>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">What We Believe</h3>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <Target className="h-6 w-6 text-blue-600 mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-gray-900">Reliability First</h4>
                <p className="text-gray-600 text-sm">Building systems that users can depend on is our primary goal.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Users className="h-6 w-6 text-blue-600 mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-gray-900">Community Learning</h4>
                <p className="text-gray-600 text-sm">Knowledge sharing strengthens the entire SRE community.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Heart className="h-6 w-6 text-blue-600 mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-gray-900">Blameless Culture</h4>
                <p className="text-gray-600 text-sm">Learning from failures without assigning blame leads to better systems.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-8 mb-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Meet the Creator</h2>
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="w-32 h-32 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
            <User className="h-16 w-16 text-blue-600" />
          </div>
          <div className="flex-grow text-center md:text-left">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Alex Thompson</h3>
            <p className="text-blue-600 font-medium mb-4">Senior Site Reliability Engineer</p>
            <p className="text-gray-600 mb-4">
              With over 8 years of experience in Site Reliability Engineering at companies like Google, Netflix, and Spotify, 
              Alex has seen the evolution of SRE practices across different scales and industries. They created THAVA to 
              democratize access to quality SRE education and resources.
            </p>
            <p className="text-gray-600">
              When not building resilient systems, Alex enjoys contributing to open-source projects, speaking at conferences, 
              and mentoring the next generation of SRE professionals.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div className="text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Users className="h-8 w-8 text-blue-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">5,000+ Engineers</h3>
          <p className="text-gray-600">SRE professionals worldwide trust THAVA for their learning needs.</p>
        </div>

        <div className="text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Target className="h-8 w-8 text-blue-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">200+ Resources</h3>
          <p className="text-gray-600">Carefully curated resources including blogs, tools, and templates.</p>
        </div>

        <div className="text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Heart className="h-8 w-8 text-blue-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Open Source</h3>
          <p className="text-gray-600">Built with love for the community, by the community.</p>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-8 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Connect with THAVA</h2>
        <p className="text-gray-600 mb-6">
          Have questions, suggestions, or want to contribute to THAVA? We'd love to hear from you!
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">
            Send Feedback
          </button>
          <button className="inline-flex items-center px-6 py-3 border-2 border-blue-600 text-blue-600 font-medium rounded-lg hover:bg-blue-50 transition-colors">
            Contribute Content
          </button>
        </div>
      </div>
    </div>
  );
}