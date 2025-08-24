import { Play, Clock, User } from 'lucide-react';

const videoSeries = [
  {
    id: 1,
    title: 'SRE Fundamentals Series',
    description: 'Complete introduction to Site Reliability Engineering concepts and practices.',
    thumbnail: 'https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=800',
    embedUrl: 'https://www.youtube.com/embed/videoseries?list=PLIivdWyY5sqJrKl7D2u-gmis8h9K66qoj',
    duration: '2h 45m',
    videoCount: 12,
    instructor: 'Google SRE Team',
    topics: ['SRE Principles', 'Service Level Objectives', 'Error Budgets', 'Monitoring Basics']
  },
  {
    id: 2,
    title: 'Advanced SRE Practices',
    description: 'Deep dive into advanced Site Reliability Engineering techniques and real-world applications.',
    thumbnail: 'https://images.pexels.com/photos/1181359/pexels-photo-1181359.jpeg?auto=compress&cs=tinysrgb&w=800',
    embedUrl: 'https://www.youtube.com/embed/videoseries?list=PLIivdWyY5sqKJ1392dyypjlIxcLjY2KG0',
    duration: '4h 20m',
    videoCount: 18,
    instructor: 'Netflix Engineering',
    topics: ['Chaos Engineering', 'Capacity Planning', 'Incident Response', 'Performance Optimization']
  }
];

export default function Videos() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Video Learning</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Learn Site Reliability Engineering through curated video content from industry experts and practitioners.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {videoSeries.map((series) => (
          <div key={series.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
            {/* Video Embed */}
            <div className="aspect-video">
              <iframe
                src={series.embedUrl}
                title={series.title}
                className="w-full h-full"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{series.title}</h2>
              <p className="text-gray-600 mb-6">{series.description}</p>

              <div className="flex items-center gap-6 mb-6 text-sm text-gray-500">
                <div className="flex items-center">
                  <Play className="h-4 w-4 mr-1" />
                  {series.videoCount} videos
                </div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  {series.duration}
                </div>
                <div className="flex items-center">
                  <User className="h-4 w-4 mr-1" />
                  {series.instructor}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Topics Covered</h3>
                <div className="flex flex-wrap gap-2">
                  {series.topics.map((topic, index) => (
                    <span
                      key={index}
                      className="inline-block px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-full"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              <button className="w-full mt-8 px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">
                Start Watching
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16">
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Looking for specific topics?</h2>
          <p className="text-gray-600 mb-6">
            Can't find what you're looking for? Send us your suggestions for video content you'd like to see.
          </p>
          <button className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">
            Suggest Content
          </button>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Play className="h-8 w-8 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Expert Instructors</h3>
          <p className="text-gray-600">Learn from industry experts and practitioners with real-world experience.</p>
        </div>

        <div className="text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Clock className="h-8 w-8 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Self-Paced Learning</h3>
          <p className="text-gray-600">Watch at your own pace and revisit concepts whenever you need to.</p>
        </div>

        <div className="text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <User className="h-8 w-8 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Practical Examples</h3>
          <p className="text-gray-600">See real-world applications and case studies from top companies.</p>
        </div>
      </div>
    </div>
  );
}