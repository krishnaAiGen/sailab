import { EnvelopeIcon, PhoneIcon, MapPinIcon, GlobeAltIcon } from '@heroicons/react/24/outline';

export default function Contact() {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold text-white sm:text-5xl">
              Contact Us
            </h1>
            <p className="mt-4 text-xl text-green-100 max-w-3xl mx-auto">
              Get in touch with our research team for collaborations, internships, or general inquiries
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Information */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Get in Touch</h2>
            
            {/* Lab Contact */}
            <div className="mb-12">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">SAI Lab</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <EnvelopeIcon className="h-6 w-6 text-blue-600 mt-1 mr-3" />
                  <div>
                    <p className="text-gray-900 font-medium">General Inquiries</p>
                    <p className="text-gray-600">contact@sailab.org</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <MapPinIcon className="h-6 w-6 text-blue-600 mt-1 mr-3" />
                  <div>
                    <p className="text-gray-900 font-medium">Location</p>
                    <p className="text-gray-600">Smart AI Laboratory<br />Research & Innovation Center</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Principal Researcher Contact */}
            <div className="mb-12">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Principal Researcher</h3>
              <div className="bg-green-50 p-6 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-3">Krishna Yadav</h4>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <EnvelopeIcon className="h-5 w-5 text-green-600 mr-2" />
                    <span className="text-green-800">krishna@sailab.org</span>
                  </div>
                  <div className="flex items-center">
                    <GlobeAltIcon className="h-5 w-5 text-green-600 mr-2" />
                    <a 
                      href="https://scholar.google.com/citations?user=y6-LtiIAAAAJ&hl=en"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-green-800 hover:text-green-900 underline"
                    >
                      Google Scholar Profile
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Advisor Contact */}
            <div className="mb-12">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Lab Advisor</h3>
              <div className="bg-blue-50 p-6 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-3">Prof. Brij B. Gupta</h4>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <EnvelopeIcon className="h-5 w-5 text-blue-600 mr-2" />
                    <div className="text-blue-800">
                      <p>bbgupta@asia.edu.tw</p>
                      <p>director-ccri@asia.edu.tw</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <PhoneIcon className="h-5 w-5 text-blue-600 mr-2" />
                    <span className="text-blue-800">+886-4-2332-3456 ext. 1867</span>
                  </div>
                  <div className="flex items-start">
                    <MapPinIcon className="h-5 w-5 text-blue-600 mr-2 mt-1" />
                    <div className="text-blue-800">
                      <p>Asia University</p>
                      <p>No. 500, Liufeng Rd, Wufeng District</p>
                      <p>Taichung City, 413, Taiwan</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <GlobeAltIcon className="h-5 w-5 text-blue-600 mr-2" />
                    <a 
                      href="https://aicybersecuritycenter.com/index.php/director/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-800 hover:text-blue-900 underline"
                    >
                      Personal Website
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <div className="bg-gray-50 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h3>
              
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Your first name"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Your last name"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Subject
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select a subject</option>
                    <option value="collaboration">Research Collaboration</option>
                    <option value="internship">Internship Opportunity</option>
                    <option value="publication">Publication Inquiry</option>
                    <option value="general">General Inquiry</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Tell us about your inquiry..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-3 px-6 rounded-md font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Research Opportunities */}
        <div className="mt-20">
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-white">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">Research Opportunities</h2>
              <p className="text-xl text-purple-100 mb-8 max-w-3xl mx-auto">
                We welcome applications for research internships, collaborations, and PhD positions
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                <div className="text-center">
                  <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <EnvelopeIcon className="h-8 w-8" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Research Internships</h3>
                  <p className="text-purple-100 text-sm">
                    6-month to 1-year internship programs for undergraduate and graduate students
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <GlobeAltIcon className="h-8 w-8" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Collaborations</h3>
                  <p className="text-purple-100 text-sm">
                    Joint research projects with academic institutions and industry partners
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <PhoneIcon className="h-8 w-8" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">PhD Positions</h3>
                  <p className="text-purple-100 text-sm">
                    Fully funded PhD positions in AI, cybersecurity, and related fields
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
