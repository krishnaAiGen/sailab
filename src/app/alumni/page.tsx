import { AcademicCapIcon, BriefcaseIcon, GlobeAltIcon } from '@heroicons/react/24/outline';

interface AlumniMember {
  name: string;
  role: string;
  currentPosition: string;
  currentOrganization: string;
  achievement: string;
  type: 'MS' | 'SDE' | 'Research';
  university?: string;
  company?: string;
}

const alumniData: AlumniMember[] = [
  {
    name: "Harshit Kumar Chaubey",
    role: "Former Research Intern",
    currentPosition: "Software Development Engineer",
    currentOrganization: "Amazon",
    achievement: "SAI Lab → SDE at Amazon",
    type: "SDE",
    company: "Amazon"
  },
  {
    name: "Prajwal Gupta",
    role: "Former Research Intern",
    currentPosition: "MS Candidate",
    currentOrganization: "Northeastern University",
    achievement: "SAI Lab → MS Candidate at Northeastern University",
    type: "MS",
    university: "Northeastern University"
  },
  {
    name: "Mavneet Kaur",
    role: "Former Research Intern",
    currentPosition: "MS Candidate",
    currentOrganization: "Stony Brook University",
    achievement: "SAI Lab → MS Candidate at Stony Brook University",
    type: "MS",
    university: "Stony Brook University"
  },
  {
    name: "Aarushi Sethi",
    role: "Former Research Intern",
    currentPosition: "MS Candidate",
    currentOrganization: "UT Dallas",
    achievement: "SAI Lab → MS Candidate at UT Dallas",
    type: "MS",
    university: "University of Texas at Dallas"
  },
  {
    name: "Shubham Garg",
    role: "Former Research Intern",
    currentPosition: "Researcher",
    currentOrganization: "SAI Lab Alumni",
    achievement: "Contributed to multiple research projects",
    type: "Research"
  },
  {
    name: "Swapnik Varala",
    role: "Former Research Intern",
    currentPosition: "Researcher",
    currentOrganization: "SAI Lab Alumni",
    achievement: "Specialized in AI research methodologies",
    type: "Research"
  },
  {
    name: "Pranjal Bhardwaj",
    role: "Former Research Intern",
    currentPosition: "Researcher",
    currentOrganization: "SAI Lab Alumni",
    achievement: "Focused on machine learning applications",
    type: "Research"
  },
  {
    name: "Thejineshwar Guhan",
    role: "Former Research Intern",
    currentPosition: "Researcher",
    currentOrganization: "SAI Lab Alumni",
    achievement: "Contributed to cybersecurity research",
    type: "Research"
  }
];

const getIconForType = (type: string) => {
  switch (type) {
    case 'MS':
      return <AcademicCapIcon className="h-6 w-6" />;
    case 'SDE':
      return <BriefcaseIcon className="h-6 w-6" />;
    default:
      return <GlobeAltIcon className="h-6 w-6" />;
  }
};

const getColorForType = (type: string) => {
  switch (type) {
    case 'MS':
      return 'from-blue-400 to-blue-600';
    case 'SDE':
      return 'from-green-400 to-green-600';
    default:
      return 'from-purple-400 to-purple-600';
  }
};

const getBadgeColorForType = (type: string) => {
  switch (type) {
    case 'MS':
      return 'bg-blue-100 text-blue-800';
    case 'SDE':
      return 'bg-green-100 text-green-800';
    default:
      return 'bg-purple-100 text-purple-800';
  }
};

export default function Alumni() {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold text-white sm:text-5xl">
              Our Alumni
            </h1>
            <p className="mt-4 text-xl text-purple-100 max-w-3xl mx-auto">
              Celebrating the achievements of our former research interns who are now making their mark in academia and industry
            </p>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-extrabold text-blue-600">4</div>
              <div className="text-sm font-medium text-gray-500">Pursuing Master's Degrees</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-green-600">1</div>
              <div className="text-sm font-medium text-gray-500">Industry Professional</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-purple-600">8</div>
              <div className="text-sm font-medium text-gray-500">Total Alumni</div>
            </div>
          </div>
        </div>
      </div>

      {/* Alumni Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {alumniData.map((alumnus, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
              {/* Profile Header */}
              <div className={`bg-gradient-to-r ${getColorForType(alumnus.type)} p-6 text-white`}>
                <div className="flex items-center justify-center w-16 h-16 bg-white bg-opacity-20 rounded-full mx-auto mb-4">
                  {getIconForType(alumnus.type)}
                </div>
                <h3 className="text-xl font-bold text-center">{alumnus.name}</h3>
                <p className="text-center text-sm opacity-90 mt-1">{alumnus.role}</p>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="mb-4">
                  <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${getBadgeColorForType(alumnus.type)}`}>
                    {alumnus.type === 'MS' ? 'Graduate Student' : alumnus.type === 'SDE' ? 'Industry Professional' : 'Researcher'}
                  </span>
                </div>

                <div className="space-y-3">
                  <div>
                    <h4 className="font-semibold text-gray-900">Current Position</h4>
                    <p className="text-gray-600 text-sm">{alumnus.currentPosition}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900">Organization</h4>
                    <p className="text-gray-600 text-sm">{alumnus.currentOrganization}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900">Achievement</h4>
                    <p className="text-gray-600 text-sm">{alumnus.achievement}</p>
                  </div>
                </div>

                {/* Journey Path */}
                <div className="mt-6 pt-4 border-t border-gray-100">
                  <div className="flex items-center justify-center">
                    <div className="flex items-center space-x-2 text-xs text-gray-500">
                      <span className="px-2 py-1 bg-gray-100 rounded">SAI Lab</span>
                      <span>→</span>
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded">
                        {alumnus.university || alumnus.company || 'Current Role'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Success Stories Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Success Stories</h2>
            <p className="mt-4 text-xl text-gray-600">
              From research interns to industry leaders and graduate students at top universities
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Industry Success */}
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <BriefcaseIcon className="h-6 w-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <h3 className="text-xl font-bold text-gray-900">Industry Impact</h3>
                  <p className="text-gray-600">From research to real-world applications</p>
                </div>
              </div>
              <p className="text-gray-700 mb-4">
                Our alumni like <strong>Harshit Kumar Chaubey</strong> have successfully transitioned 
                from research internships to prestigious positions at top technology companies like Amazon, 
                applying their AI research experience to solve real-world problems.
              </p>
              <div className="bg-green-50 p-4 rounded-lg">
                <p className="text-green-800 text-sm font-medium">
                  "The research experience at SAI Lab provided me with the foundation to excel in industry roles."
                </p>
              </div>
            </div>

            {/* Academic Success */}
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <AcademicCapIcon className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <h3 className="text-xl font-bold text-gray-900">Academic Excellence</h3>
                  <p className="text-gray-600">Pursuing advanced degrees at top universities</p>
                </div>
              </div>
              <p className="text-gray-700 mb-4">
                Many of our alumni have continued their academic journey at prestigious institutions including 
                <strong> Northeastern University</strong>, <strong>Stony Brook University</strong>, and 
                <strong> UT Dallas</strong>, building on their research foundation from SAI Lab.
              </p>
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-blue-800 text-sm font-medium">
                  "SAI Lab's research environment prepared me well for graduate studies and advanced research."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-white">
            Ready to Start Your Research Journey?
          </h2>
          <p className="mt-4 text-xl text-blue-100">
            Join SAI Lab and become part of our growing alumni network making impact in AI research and industry.
          </p>
          <div className="mt-8">
            <a
              href="/contact"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-blue-600 bg-white hover:bg-gray-50 transition-colors duration-200"
            >
              Apply for Research Internship
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
