import Link from 'next/link';
import { ArrowRight, BookOpen, Video, Users, Wrench } from 'lucide-react';

const featuredBlogs = [
  {
    title: "On-call Survival Guide",
    excerpt: "Essential tips for handling production incidents and maintaining your sanity during on-call rotations.",
    slug: "on-call-survival-guide"
  },
  {
    title: "Incident Management 101",
    excerpt: "Learn the fundamentals of effective incident response and post-mortem processes.",
    slug: "incident-management-101"
  },
  {
    title: "Scaling Monitoring Systems",
    excerpt: "Best practices for building monitoring systems that scale with your infrastructure.",
    slug: "scaling-monitoring-systems"
  }
];

const learningPaths = [
  {
    title: "SRE Beginner",
    description: "Start your Site Reliability Engineering journey with fundamental concepts and practices.",
    steps: 8,
    duration: "4-6 weeks"
  },
  {
    title: "SRE Advanced",
    description: "Master advanced SRE concepts including chaos engineering and complex system design.",
    steps: 12,
    duration: "8-12 weeks"
  }
];

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Welcome to <span className="text-blue-600">THAVA</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              A comprehensive hub for Site Reliability Engineers. 
              Discover curated content, learning paths, and resources to excel in your SRE journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/blogs"
                className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
              >
                Explore Blogs
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                href="/paths"
                className="inline-flex items-center px-6 py-3 border-2 border-blue-600 text-blue-600 font-medium rounded-lg hover:bg-blue-50 transition-colors"
              >
                Learning Paths
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Featured Blogs */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Featured Blogs</h2>
            <Link
              href="/blogs"
              className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
            >
              View all blogs
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredBlogs.map((blog) => (
              <div key={blog.slug} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{blog.title}</h3>
                <p className="text-gray-600 mb-4">{blog.excerpt}</p>
                <Link
                  href={`/blogs/${blog.slug}`}
                  className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
                >
                  Read more
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Learning Paths */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Learning Paths</h2>
            <Link
              href="/paths"
              className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
            >
              View all paths
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {learningPaths.map((path) => (
              <div key={path.title} className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-8">
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">{path.title}</h3>
                <p className="text-gray-600 mb-4">{path.description}</p>
                <div className="flex items-center gap-6 text-sm text-gray-500 mb-6">
                  <span>{path.steps} steps</span>
                  <span>{path.duration}</span>
                </div>
                <Link
                  href="/paths"
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Start Learning
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Access */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Link href="/videos" className="group">
            <div className="bg-white border border-gray-200 rounded-lg p-8 text-center hover:shadow-lg transition-all group-hover:-translate-y-1">
              <Video className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Video Content</h3>
              <p className="text-gray-600">Watch curated YouTube playlists about SRE concepts and best practices.</p>
            </div>
          </Link>
          
          <Link href="/resources" className="group">
            <div className="bg-white border border-gray-200 rounded-lg p-8 text-center hover:shadow-lg transition-all group-hover:-translate-y-1">
              <Wrench className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Resources</h3>
              <p className="text-gray-600">Discover curated tools, templates, and books for SRE professionals.</p>
            </div>
          </Link>
          
          <Link href="/about" className="group">
            <div className="bg-white border border-gray-200 rounded-lg p-8 text-center hover:shadow-lg transition-all group-hover:-translate-y-1">
              <Users className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">About</h3>
              <p className="text-gray-600">Learn about the mission and the team behind SRE Hub.</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}