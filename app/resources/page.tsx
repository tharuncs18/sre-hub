import { ExternalLink, BookOpen, Wrench, Users, Code, FileText } from 'lucide-react';

const resourceCategories = [
  {
    title: 'Essential Books',
    icon: BookOpen,
    description: 'Must-read books for SRE professionals',
    items: [
      {
        title: 'Site Reliability Engineering',
        description: 'The original SRE book from Google, covering fundamental principles and practices.',
        url: 'https://sre.google/sre-book/table-of-contents/',
        type: 'Book',
        free: true
      },
      {
        title: 'The Site Reliability Workbook',
        description: 'Practical guidance on implementing SRE practices in your organization.',
        url: 'https://sre.google/workbook/table-of-contents/',
        type: 'Book',
        free: true
      },
      {
        title: 'Building Secure and Reliable Systems',
        description: 'Best practices for building secure, reliable systems at scale.',
        url: 'https://sre.google/static/pdf/building_secure_and_reliable_systems.pdf',
        type: 'Book',
        free: true
      },
      {
        title: 'Database Reliability Engineering',
        description: 'Comprehensive guide to database reliability and operations.',
        url: '#',
        type: 'Book',
        free: false
      }
    ]
  },
  {
    title: 'Tools & Platforms',
    icon: Wrench,
    description: 'Essential tools for monitoring, alerting, and automation',
    items: [
      {
        title: 'Prometheus',
        description: 'Open-source monitoring system and time series database.',
        url: 'https://prometheus.io/',
        type: 'Monitoring Tool',
        free: true
      },
      {
        title: 'Grafana',
        description: 'Analytics and interactive visualization platform.',
        url: 'https://grafana.com/',
        type: 'Visualization',
        free: true
      },
      {
        title: 'PagerDuty',
        description: 'Incident response platform for real-time operations.',
        url: 'https://www.pagerduty.com/',
        type: 'Incident Management',
        free: false
      },
      {
        title: 'Kubernetes',
        description: 'Container orchestration platform for reliable deployments.',
        url: 'https://kubernetes.io/',
        type: 'Orchestration',
        free: true
      },
      {
        title: 'Terraform',
        description: 'Infrastructure as Code tool for provisioning resources.',
        url: 'https://www.terraform.io/',
        type: 'IaC Tool',
        free: true
      }
    ]
  },
  {
    title: 'Templates & Checklists',
    icon: FileText,
    description: 'Ready-to-use templates and checklists for SRE processes',
    items: [
      {
        title: 'SLO Template',
        description: 'Template for defining Service Level Objectives and error budgets.',
        url: '#',
        type: 'Template',
        free: true
      },
      {
        title: 'Incident Response Checklist',
        description: 'Step-by-step checklist for effective incident response.',
        url: '#',
        type: 'Checklist',
        free: true
      },
      {
        title: 'Post-Mortem Template',
        description: 'Structured template for conducting blameless post-mortems.',
        url: '#',
        type: 'Template',
        free: true
      },
      {
        title: 'On-Call Runbook Template',
        description: 'Template for creating comprehensive on-call runbooks.',
        url: '#',
        type: 'Template',
        free: true
      }
    ]
  },
  {
    title: 'Communities',
    icon: Users,
    description: 'Connect with SRE professionals and communities',
    items: [
      {
        title: 'SRE Community',
        description: 'Global community of Site Reliability Engineers.',
        url: 'https://www.usenix.org/conferences/srecon',
        type: 'Community',
        free: true
      },
      {
        title: 'CNCF SIG Observability',
        description: 'Special Interest Group focused on observability in cloud native systems.',
        url: 'https://github.com/cncf/sig-observability',
        type: 'Community',
        free: true
      },
      {
        title: 'Reddit r/sre',
        description: 'Active Reddit community for SRE discussions and resources.',
        url: 'https://www.reddit.com/r/sre/',
        type: 'Community',
        free: true
      },
      {
        title: 'SRE Weekly Newsletter',
        description: 'Weekly newsletter with SRE articles, tools, and insights.',
        url: 'https://sreweekly.com/',
        type: 'Newsletter',
        free: true
      }
    ]
  }
];

export default function Resources() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">THAVA Resources</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Curated collection of books, tools, templates, and communities to support your SRE journey.
        </p>
      </div>

      <div className="space-y-16">
        {resourceCategories.map((category, categoryIndex) => (
          <div key={categoryIndex}>
            <div className="flex items-center mb-8">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                <category.icon className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{category.title}</h2>
                <p className="text-gray-600">{category.description}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {category.items.map((item, itemIndex) => (
                <div key={itemIndex} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                      {item.free && (
                        <span className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded-full">
                          Free
                        </span>
                      )}
                    </div>
                    <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                      {item.type}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 mb-4">{item.description}</p>
                  
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
                  >
                    Visit Resource
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-8 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Know a great SRE resource?</h2>
        <p className="text-gray-600 mb-6">
          Help the community by suggesting resources that have helped you in your SRE journey.
        </p>
        <button className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">
          Suggest a Resource
        </button>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <BookOpen className="h-8 w-8 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Curated Content</h3>
          <p className="text-gray-600">All resources are carefully selected and reviewed by SRE experts.</p>
        </div>

        <div className="text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Wrench className="h-8 w-8 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Practical Tools</h3>
          <p className="text-gray-600">Real tools and templates used by SRE teams in production.</p>
        </div>

        <div className="text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Users className="h-8 w-8 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Community Driven</h3>
          <p className="text-gray-600">Resources recommended by the SRE community.</p>
        </div>

        <div className="text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Code className="h-8 w-8 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Always Updated</h3>
          <p className="text-gray-600">Resources are regularly updated with the latest tools and practices.</p>
        </div>
      </div>
    </div>
  );
}