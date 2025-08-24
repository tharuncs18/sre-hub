import { BookOpen, Clock, Users, CheckCircle } from 'lucide-react';

const learningPaths = [
  {
    id: 'beginner',
    title: 'SRE Beginner Path',
    description: 'Start your Site Reliability Engineering journey with fundamental concepts and practices.',
    duration: '4-6 weeks',
    difficulty: 'Beginner',
    students: '1,234',
    steps: [
      {
        title: 'Introduction to SRE',
        description: 'Understanding the principles and practices of Site Reliability Engineering',
        duration: '2 hours'
      },
      {
        title: 'Service Level Objectives (SLOs)',
        description: 'Learn to define and measure service reliability',
        duration: '3 hours'
      },
      {
        title: 'Error Budgets',
        description: 'Balance feature velocity with system reliability',
        duration: '2 hours'
      },
      {
        title: 'Basic Monitoring',
        description: 'Essential monitoring concepts and tools',
        duration: '4 hours'
      },
      {
        title: 'Alerting Fundamentals',
        description: 'Creating effective alerts that reduce noise',
        duration: '3 hours'
      },
      {
        title: 'Incident Response Basics',
        description: 'First steps in incident management',
        duration: '3 hours'
      },
      {
        title: 'Capacity Planning 101',
        description: 'Understanding resource planning and scaling',
        duration: '3 hours'
      },
      {
        title: 'SRE Culture and Practices',
        description: 'Building effective SRE teams and processes',
        duration: '2 hours'
      }
    ]
  },
  {
    id: 'advanced',
    title: 'SRE Advanced Path',
    description: 'Master advanced SRE concepts including chaos engineering and complex system design.',
    duration: '8-12 weeks',
    difficulty: 'Advanced',
    students: '567',
    steps: [
      {
        title: 'Advanced Service Architecture',
        description: 'Designing resilient distributed systems',
        duration: '4 hours'
      },
      {
        title: 'Chaos Engineering',
        description: 'Building confidence through controlled failure injection',
        duration: '5 hours'
      },
      {
        title: 'Advanced Monitoring & Observability',
        description: 'Deep dive into metrics, logging, and tracing',
        duration: '6 hours'
      },
      {
        title: 'Performance Engineering',
        description: 'Optimizing system performance at scale',
        duration: '5 hours'
      },
      {
        title: 'Disaster Recovery Planning',
        description: 'Preparing for and responding to major outages',
        duration: '4 hours'
      },
      {
        title: 'Security for SRE',
        description: 'Integrating security practices into reliability engineering',
        duration: '4 hours'
      },
      {
        title: 'Advanced Automation',
        description: 'Building self-healing systems and reducing toil',
        duration: '5 hours'
      },
      {
        title: 'SRE Leadership',
        description: 'Leading SRE teams and driving organizational change',
        duration: '4 hours'
      },
      {
        title: 'Multi-Region Systems',
        description: 'Managing reliability across geographic boundaries',
        duration: '5 hours'
      },
      {
        title: 'Cost Optimization',
        description: 'Balancing reliability with operational costs',
        duration: '4 hours'
      },
      {
        title: 'Advanced Incident Management',
        description: 'Complex incident response and coordination',
        duration: '4 hours'
      },
      {
        title: 'SRE Metrics and Business Impact',
        description: 'Connecting technical metrics to business outcomes',
        duration: '3 hours'
      }
    ]
  }
];

export default function LearningPaths() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Learning Paths</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Structured learning journeys to master Site Reliability Engineering concepts and practices.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {learningPaths.map((path) => (
          <div key={path.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <span className={`px-3 py-1 text-sm rounded-full ${
                  path.difficulty === 'Beginner' 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-orange-100 text-orange-700'
                }`}>
                  {path.difficulty}
                </span>
                <div className="flex items-center text-gray-500 text-sm">
                  <Users className="h-4 w-4 mr-1" />
                  {path.students} students
                </div>
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">{path.title}</h2>
              <p className="text-gray-600 mb-6">{path.description}</p>

              <div className="flex items-center gap-6 mb-8 text-sm text-gray-500">
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  {path.duration}
                </div>
                <div className="flex items-center">
                  <BookOpen className="h-4 w-4 mr-1" />
                  {path.steps.length} modules
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Course Modules</h3>
                <div className="max-h-80 overflow-y-auto">
                  {path.steps.map((step, index) => (
                    <div key={index} className="flex items-start space-x-3 py-3 border-b border-gray-100 last:border-b-0">
                      <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <div className="flex-grow">
                        <h4 className="font-medium text-gray-900">{step.title}</h4>
                        <p className="text-sm text-gray-600 mt-1">{step.description}</p>
                        <span className="text-xs text-gray-500">{step.duration}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button className="w-full mt-8 px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">
                Start Learning Path
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-8 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Can't decide which path to take?</h2>
        <p className="text-gray-600 mb-6">
          Take our quick assessment to find the perfect learning path for your current skill level.
        </p>
        <button className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">
          Take Skill Assessment
        </button>
      </div>
    </div>
  );
}