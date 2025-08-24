import { notFound } from 'next/navigation';
import { promises as fs } from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

const blogSlugs = [
  'on-call-survival-guide',
  'incident-management-101',
  'scaling-monitoring-systems'
];

async function getBlogPost(slug: string) {
  try {
    const filePath = path.join(process.cwd(), 'content', 'blogs', `${slug}.md`);
    const fileContent = await fs.readFile(filePath, 'utf8');
    const { data, content } = matter(fileContent);
    
    return {
      frontmatter: data,
      content
    };
  } catch {
    return null;
  }
}

// Simple markdown to HTML converter for basic formatting
function markdownToHtml(markdown: string): string {
  return markdown
    // Headers
    .replace(/^### (.*$)/gm, '<h3 class="text-xl font-semibold text-gray-900 mt-8 mb-4">$1</h3>')
    .replace(/^## (.*$)/gm, '<h2 class="text-2xl font-bold text-gray-900 mt-10 mb-6">$1</h2>')
    .replace(/^# (.*$)/gm, '<h1 class="text-3xl font-bold text-gray-900 mt-12 mb-8">$1</h1>')
    
    // Code blocks
    .replace(/```([\s\S]*?)```/g, '<pre class="bg-gray-100 p-4 rounded-lg overflow-x-auto my-6"><code>$1</code></pre>')
    .replace(/`([^`]+)`/g, '<code class="bg-gray-100 px-2 py-1 rounded text-sm">$1</code>')
    
    // Lists
    .replace(/^\d+\.\s+(.*)$/gm, '<li class="mb-2">$1</li>')
    .replace(/^-\s+(.*)$/gm, '<li class="mb-2">$1</li>')
    .replace(/(<li.*<\/li>)/s, '<ul class="list-disc pl-6 mb-6 space-y-2">$1</ul>')
    
    // Bold and italic
    .replace(/\*\*([^*]+)\*\*/g, '<strong class="font-semibold">$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em class="italic">$1</em>')
    
    // Paragraphs
    .replace(/^([^<\n].*)$/gm, '<p class="mb-6 leading-relaxed">$1</p>')
    
    // Links
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-blue-600 hover:text-blue-700 underline">$1</a>');
}

export default async function BlogPost({ params }: { params: { slug: string } }) {
  const post = await getBlogPost(params.slug);
  
  if (!post) {
    notFound();
  }

  const { frontmatter, content } = post;
  const htmlContent = markdownToHtml(content);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <Link
        href="/blogs"
        className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-8"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to blogs
      </Link>

      <article className="bg-white">
        <header className="mb-12">
          <div className="flex flex-wrap gap-2 mb-4">
            {frontmatter.tags?.map((tag: string) => (
              <span
                key={tag}
                className="inline-block px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
          
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{frontmatter.title}</h1>
          
          <div className="flex items-center text-gray-600 space-x-4">
            <time>
              {new Date(frontmatter.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </time>
            <span>•</span>
            <span>{frontmatter.author}</span>
          </div>
        </header>

        <div 
          className="prose prose-lg max-w-none text-gray-800"
          dangerouslySetInnerHTML={{ __html: htmlContent }}
        />
      </article>
    </div>
  );
}

export async function generateStaticParams() {
  return blogSlugs.map((slug) => ({
    slug,
  }));
}