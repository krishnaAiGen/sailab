import Link from 'next/link';
import { EnvelopeIcon, AcademicCapIcon, GlobeAltIcon } from '@heroicons/react/24/outline';

export default function Team() {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold text-white sm:text-5xl">
              Our Team
            </h1>
            <p className="mt-4 text-xl text-blue-100 max-w-3xl mx-auto">
              Meet the brilliant minds driving innovation in artificial intelligence research
            </p>
          </div>
        </div>
      </div>

      {/* Team Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Advisor Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Lab Advisor</h2>
          
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 shadow-lg">
            <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-6 lg:space-y-0 lg:space-x-8">
              <div className="flex-shrink-0">
                <div className="w-48 h-48 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
                  <span className="text-6xl font-bold text-white">BBG</span>
                </div>
              </div>
              
              <div className="flex-1 text-center lg:text-left">
                <h3 className="text-3xl font-bold text-gray-900 mb-2">
                  Prof. Brij B. Gupta (布里傑 寶山 古普塔)
                </h3>
                <p className="text-xl text-blue-600 font-semibold mb-4">Lab Advisor & Distinguished Professor</p>
                
                <div className="mb-6">
                  <div className="flex flex-wrap justify-center lg:justify-start gap-2 mb-4">
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                      Senior Member, IEEE
                    </span>
                    <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">
                      Senior Member, ACM
                    </span>
                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                      IEEE Distinguished Lecturer
                    </span>
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">
                      Highly Cited Researcher
                    </span>
                  </div>
                </div>
                
                <div className="text-gray-700 mb-6 space-y-4">
                  <p>
                    <strong>Director</strong>, International Center for AI and Cyber Security Research and Innovations & 
                    Distinguished Professor, Department of Computer Science and Information Engineering (CSIE), Asia University, Taiwan.
                  </p>
                  
                  <p>
                    Prof. Brij B. Gupta received his PhD from Indian Institute of Technology (IIT) Roorkee, India. 
                    With over 17 years of professional experience, he has published <strong>500+ papers</strong> in 
                    journals/conferences including <strong>30 books</strong> and <strong>10 patents</strong> with 
                    over <strong>20,000 citations</strong>.
                  </p>
                  
                  <p>
                    He is selected in Stanford University's ranking of the world's <strong>top 2% scientists</strong> 
                    (2020 & 2021) and serves as Distinguished Research Scientist with LoginRadius Inc., USA.
                  </p>
                </div>
                
                <div className="flex flex-col sm:flex-row justify-center lg:justify-start space-y-3 sm:space-y-0 sm:space-x-4">
                  <a
                    href="mailto:bbgupta@asia.edu.tw"
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                  >
                    <EnvelopeIcon className="h-4 w-4 mr-2" />
                    bbgupta@asia.edu.tw
                  </a>
                  <a
                    href="https://aicybersecuritycenter.com/index.php/director/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors"
                  >
                    <GlobeAltIcon className="h-4 w-4 mr-2" />
                    Personal Website
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Principal Researcher Section */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Principal Researcher</h2>
          
          <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg">
            <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-6 lg:space-y-0 lg:space-x-8">
              <div className="flex-shrink-0">
                <div className="w-40 h-40 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-4xl font-bold text-white">KY</span>
                </div>
              </div>
              
              <div className="flex-1 text-center lg:text-left">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Krishna Yadav</h3>
                <p className="text-lg text-green-600 font-semibold mb-4">Principal Researcher</p>
                
                <div className="mb-6">
                  <div className="flex flex-wrap justify-center lg:justify-start gap-2 mb-4">
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                      Lead AI Engineer
                    </span>
                    <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">
                      4+ Years Experience
                    </span>
                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                      400+ Citations
                    </span>
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">
                      h-index: 7
                    </span>
                  </div>
                </div>
                
                <div className="text-gray-700 mb-6 space-y-4">
                  <p>
                    Lead AI Engineer with 4+ years of experience across industry and research. 
                    Formerly at startups in Singapore and Germany, his work spans <strong>multi-agent systems</strong>, 
                    <strong>Web3</strong>, and <strong>federated learning</strong>.
                  </p>
                  
                  <p>
                    Published research papers in prestigious conferences including <strong>AAAI</strong>, 
                    <strong>ICDM</strong>, and <strong>INFOCOM</strong>. Has chaired sessions at prestigious 
                    conferences like INFOCOM.
                  </p>
                  
                  <p>
                    <strong>Research Interests:</strong> Multi-agent Systems, Federated Learning, Web3 Technologies, 
                    Artificial Intelligence, Machine Learning
                  </p>
                </div>
                
                <div className="flex flex-col sm:flex-row justify-center lg:justify-start space-y-3 sm:space-y-0 sm:space-x-4">
                  <a
                    href="https://scholar.google.com/citations?user=y6-LtiIAAAAJ&hl=en"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 transition-colors"
                  >
                    <AcademicCapIcon className="h-4 w-4 mr-2" />
                    Google Scholar
                  </a>
                  <a
                    href="mailto:krishna@sailab.org"
                    className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors"
                  >
                    <EnvelopeIcon className="h-4 w-4 mr-2" />
                    Contact
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Research Areas */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Research Focus Areas</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-blue-50 p-6 rounded-lg text-center">
              <h3 className="font-semibold text-blue-900 mb-2">Multi-Agent Systems</h3>
              <p className="text-blue-700 text-sm">Intelligent agent coordination and collaboration</p>
            </div>
            <div className="bg-purple-50 p-6 rounded-lg text-center">
              <h3 className="font-semibold text-purple-900 mb-2">Federated Learning</h3>
              <p className="text-purple-700 text-sm">Privacy-preserving distributed learning</p>
            </div>
            <div className="bg-green-50 p-6 rounded-lg text-center">
              <h3 className="font-semibold text-green-900 mb-2">Web3 & Blockchain</h3>
              <p className="text-green-700 text-sm">Decentralized AI applications</p>
            </div>
            <div className="bg-orange-50 p-6 rounded-lg text-center">
              <h3 className="font-semibold text-orange-900 mb-2">Cybersecurity</h3>
              <p className="text-orange-700 text-sm">AI-driven security solutions</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
