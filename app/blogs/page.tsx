import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const blogs = [
  {
    title: "On-call Survival Guide",
    excerpt: "Essential tips for handling production incidents and maintaining your sanity during on-call rotations.",
    slug: "on-call-survival-guide",
    date: "2024-01-15",
    tags: ["on-call", "incident-management", "mental-health"]
  },
  {
    title: "Incident Management 101",
    excerpt: "Learn the fundamentals of effective incident response and post-mortem processes.",
    slug: "incident-management-101",
    date: "2024-01-10",
    tags: ["incident-management", "sre-fundamentals", "post-mortem"]
  },
  {
    title: "Scaling Monitoring Systems",
    excerpt: "Best practices for building monitoring systems that scale with your infrastructure.",
    slug: "scaling-monitoring-systems",
    date: "2024-01-05",
    tags: ["monitoring", "scalability", "observability", "metrics"]
  }
];

export default function Blogs() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">THAVA Blog</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Insights, best practices, and lessons learned from the world of Site Reliability Engineering.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-12">
        {blogs.map((blog) => (
          <article key={blog.slug} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
            <div className="p-8">
              <div className="flex flex-wrap gap-2 mb-4">
                {blog.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-block px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                <Link href={`/blogs/${blog.slug}`} className="hover:text-blue-600 transition-colors">
                  {blog.title}
                </Link>
              </h2>
              
              <p className="text-gray-600 mb-6">{blog.excerpt}</p>
              
              <div className="flex items-center justify-between">
                <time className="text-sm text-gray-500">
                  {new Date(blog.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </time>
                
                <Link
                  href={`/blogs/${blog.slug}`}
                  className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
                >
                  Read more
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}