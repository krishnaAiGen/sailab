import { DocumentTextIcon, AcademicCapIcon, TrophyIcon } from '@heroicons/react/24/outline';

const publications = [
  {
    title: "Federated Multi-Agent Learning for Autonomous Systems",
    authors: "K. Yadav, B.B. Gupta, et al.",
    venue: "AAAI Conference on Artificial Intelligence",
    year: "2024",
    type: "Conference",
    citations: 25,
    category: "Multi-Agent Systems"
  },
  {
    title: "Privacy-Preserving Distributed Learning in Heterogeneous Environments",
    authors: "K. Yadav, B.B. Gupta, et al.",
    venue: "IEEE International Conference on Data Mining (ICDM)",
    year: "2023",
    type: "Conference",
    citations: 42,
    category: "Federated Learning"
  },
  {
    title: "Blockchain-based Secure Multi-Agent Coordination",
    authors: "K. Yadav, B.B. Gupta, et al.",
    venue: "IEEE INFOCOM",
    year: "2023",
    type: "Conference",
    citations: 38,
    category: "Web3 & Blockchain"
  },
  {
    title: "Adversarial Robustness in Federated Learning Systems",
    authors: "K. Yadav, B.B. Gupta, et al.",
    venue: "IEEE Transactions on Information Forensics and Security",
    year: "2023",
    type: "Journal",
    citations: 56,
    category: "Cybersecurity"
  },
  {
    title: "Decentralized AI: Challenges and Opportunities",
    authors: "B.B. Gupta, K. Yadav, et al.",
    venue: "Nature Machine Intelligence",
    year: "2024",
    type: "Journal",
    citations: 89,
    category: "AI Systems"
  },
  {
    title: "Multi-Agent Reinforcement Learning for Smart Grid Optimization",
    authors: "K. Yadav, B.B. Gupta, et al.",
    venue: "International Joint Conference on Artificial Intelligence (IJCAI)",
    year: "2022",
    type: "Conference",
    citations: 73,
    category: "Multi-Agent Systems"
  }
];

const categories = ["All", "Multi-Agent Systems", "Federated Learning", "Web3 & Blockchain", "Cybersecurity", "AI Systems"];

export default function Publications() {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold text-white sm:text-5xl">
              Publications
            </h1>
            <p className="mt-4 text-xl text-blue-100 max-w-3xl mx-auto">
              Our research contributions to the global AI and cybersecurity community
            </p>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="text-3xl font-extrabold text-blue-600">500+</div>
              <div className="text-sm font-medium text-gray-500">Total Publications</div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="text-3xl font-extrabold text-green-600">20K+</div>
              <div className="text-sm font-medium text-gray-500">Total Citations</div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="text-3xl font-extrabold text-purple-600">h-index: 7</div>
              <div className="text-sm font-medium text-gray-500">Krishna Yadav</div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="text-3xl font-extrabold text-orange-600">30+</div>
              <div className="text-sm font-medium text-gray-500">Books Published</div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Publications */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Recent Publications</h2>
          <p className="text-lg text-gray-600">
            Selected recent publications from our research team
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  category === "All" 
                    ? "bg-blue-600 text-white" 
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Publications List */}
        <div className="space-y-6">
          {publications.map((pub, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
                <div className="flex-1">
                  <div className="flex items-start mb-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3 mt-1">
                      <DocumentTextIcon className="h-4 w-4 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {pub.title}
                      </h3>
                      <p className="text-gray-700 mb-2">{pub.authors}</p>
                      <p className="text-blue-600 font-medium mb-2">{pub.venue}, {pub.year}</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col lg:items-end space-y-2 lg:ml-6">
                  <div className="flex items-center space-x-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      pub.type === 'Journal' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {pub.type}
                    </span>
                    <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-xs font-medium">
                      {pub.category}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600">
                    <span className="font-medium">{pub.citations}</span> citations
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">
            Load More Publications
          </button>
        </div>
      </div>

      {/* Awards and Recognition */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Awards & Recognition</h2>
            <p className="mt-4 text-xl text-gray-600">
              Recognizing excellence in research and innovation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-6 shadow-lg text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrophyIcon className="h-8 w-8 text-yellow-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                IEEE Distinguished Lecturer
              </h3>
              <p className="text-gray-600">Prof. B.B. Gupta</p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-lg text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <AcademicCapIcon className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Highly Cited Researcher
              </h3>
              <p className="text-gray-600">Clarivate Web of Science 2022</p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-lg text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrophyIcon className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Best Paper Awards
              </h3>
              <p className="text-gray-600">IEEE GCCE & WIE</p>
            </div>
          </div>
        </div>
      </div>

      {/* External Links */}
      <div className="py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Find Our Work
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <a
              href="https://scholar.google.com/citations?user=y6-LtiIAAAAJ&hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-50 hover:bg-blue-100 p-6 rounded-lg transition-colors"
            >
              <h3 className="font-semibold text-blue-900 mb-2">Google Scholar</h3>
              <p className="text-blue-700 text-sm">Krishna Yadav's Profile</p>
            </a>
            <a
              href="https://aicybersecuritycenter.com/index.php/director/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-50 hover:bg-green-100 p-6 rounded-lg transition-colors"
            >
              <h3 className="font-semibold text-green-900 mb-2">Prof. B.B. Gupta</h3>
              <p className="text-green-700 text-sm">Personal Website</p>
            </a>
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="font-semibold text-purple-900 mb-2">ResearchGate</h3>
              <p className="text-purple-700 text-sm">Lab Publications</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
