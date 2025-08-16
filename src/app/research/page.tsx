import { BeakerIcon, CpuChipIcon, ShieldCheckIcon, GlobeAltIcon } from '@heroicons/react/24/outline';

const researchAreas = [
  {
    title: "Multi-Agent Systems",
    description: "Developing intelligent agent systems that can collaborate and coordinate in complex environments. Our research focuses on distributed decision-making, agent communication protocols, and emergent behaviors in multi-agent environments.",
    icon: CpuChipIcon,
    keyPoints: [
      "Distributed decision-making algorithms",
      "Agent communication protocols",
      "Emergent behavior analysis",
      "Coordination mechanisms"
    ],
    publications: "15+ publications in top-tier venues"
  },
  {
    title: "Federated Learning",
    description: "Privacy-preserving machine learning techniques that enable distributed model training across multiple parties without sharing raw data. Our work addresses challenges in federated optimization, privacy guarantees, and system heterogeneity.",
    icon: ShieldCheckIcon,
    keyPoints: [
      "Privacy-preserving algorithms",
      "Federated optimization",
      "System heterogeneity handling",
      "Differential privacy integration"
    ],
    publications: "12+ papers in AAAI, ICDM, INFOCOM"
  },
  {
    title: "Web3 & Blockchain AI",
    description: "Exploring the intersection of artificial intelligence and blockchain technology to create decentralized AI systems. Our research covers smart contracts for AI, decentralized learning, and blockchain-based AI marketplaces.",
    icon: GlobeAltIcon,
    keyPoints: [
      "Decentralized AI systems",
      "Smart contracts for AI",
      "Blockchain-based learning",
      "AI marketplace design"
    ],
    publications: "8+ publications in emerging venues"
  },
  {
    title: "AI Cybersecurity",
    description: "Advanced AI-driven security solutions for protecting digital infrastructure and data. Our research includes adversarial machine learning, AI-powered threat detection, and robust AI system design.",
    icon: BeakerIcon,
    keyPoints: [
      "Adversarial machine learning",
      "AI-powered threat detection",
      "Robust AI system design",
      "Security-by-design principles"
    ],
    publications: "20+ papers in security venues"
  }
];

const currentProjects = [
  {
    title: "Federated Multi-Agent Learning",
    description: "Combining federated learning with multi-agent systems for privacy-preserving collaborative AI.",
    status: "Ongoing",
    funding: "Industry Partnership"
  },
  {
    title: "Blockchain-based AI Governance",
    description: "Developing governance mechanisms for AI systems using blockchain technology.",
    status: "Ongoing",
    funding: "Research Grant"
  },
  {
    title: "Adversarial Robustness in Federated Learning",
    description: "Ensuring security and robustness in federated learning environments.",
    status: "Ongoing",
    funding: "Collaborative Research"
  }
];

export default function Research() {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold text-white sm:text-5xl">
              Research Areas
            </h1>
            <p className="mt-4 text-xl text-purple-100 max-w-3xl mx-auto">
              Cutting-edge research in artificial intelligence, focusing on real-world applications 
              and breakthrough innovations
            </p>
          </div>
        </div>
      </div>

      {/* Research Areas */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-16">
          {researchAreas.map((area, index) => (
            <div key={index} className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12`}>
              {/* Content */}
              <div className="flex-1">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                    <area.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">{area.title}</h2>
                </div>
                
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  {area.description}
                </p>
                
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Key Research Areas:</h3>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {area.keyPoints.map((point, idx) => (
                      <li key={idx} className="flex items-center text-gray-700">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-blue-800 font-medium">{area.publications}</p>
                </div>
              </div>

              {/* Visual */}
              <div className="flex-shrink-0">
                <div className="w-80 h-80 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center">
                  <area.icon className="h-32 w-32 text-blue-600 opacity-60" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Current Projects */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Current Projects</h2>
            <p className="mt-4 text-xl text-gray-600">
              Ongoing research initiatives pushing the boundaries of AI
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {currentProjects.map((project, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg">
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                      {project.status}
                    </span>
                    <span className="text-sm text-gray-500">{project.funding}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{project.title}</h3>
                </div>
                <p className="text-gray-700">{project.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Research Impact */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Research Impact</h2>
            <p className="mt-4 text-xl text-gray-600">
              Our research contributions to the global AI community
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-extrabold text-blue-600">500+</div>
              <div className="text-sm font-medium text-gray-500">Total Publications</div>
            </div>
            <div>
              <div className="text-4xl font-extrabold text-green-600">20K+</div>
              <div className="text-sm font-medium text-gray-500">Citations</div>
            </div>
            <div>
              <div className="text-4xl font-extrabold text-purple-600">10+</div>
              <div className="text-sm font-medium text-gray-500">Patents Filed</div>
            </div>
            <div>
              <div className="text-4xl font-extrabold text-orange-600">15+</div>
              <div className="text-sm font-medium text-gray-500">Active Collaborations</div>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-white">
            Interested in Collaboration?
          </h2>
          <p className="mt-4 text-xl text-blue-100">
            We welcome collaborations with researchers, industry partners, and academic institutions.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="/publications"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-blue-600 bg-white hover:bg-gray-50 transition-colors duration-200"
            >
              View Publications
            </a>
            <a
              href="/contact"
              className="inline-flex items-center px-6 py-3 border border-white text-base font-medium rounded-md text-white hover:bg-white hover:text-blue-600 transition-colors duration-200"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
