import { FaDownload, FaCheckCircle, FaClock, FaFileAlt, FaUserGraduate } from 'react-icons/fa';
import { BiSolidSchool } from 'react-icons/bi';
import { IoDocumentText } from 'react-icons/io5';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import appConfig from "@/app.json"

export default function AdmissionsPage() {
  
  return (
    <div className="font-sans min-h-screen flex flex-col">
      {/* Header - Same as Homepage */}
      <Header page={'admissions'} />

      {/* Hero Section */}
      <section className="hero-pattern min-h-[50vh] flex items-center justify-center text-center text-white relative pt-16">
        <div className="px-6 max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Admissions</h2>
          <p className="text-lg md:text-xl mb-8">Begin your educational journey with Brains Group of Schools</p>
        </div>
      </section>

      {/* Admissions Intro */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-blue-800 mb-4">Join Our Academic Community</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              At Brains Group of Schools, we seek students who demonstrate curiosity, resilience, and a commitment to learning. 
              Our admissions process is designed to identify students who will thrive in our challenging and supportive environment.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-semibold text-blue-800 mb-6">Application Process</h3>
              <p className="text-gray-600 mb-6">
                We're delighted you're considering Brains Group of Schools for your child's education. 
                Our admissions team is here to guide you through every step of the process.
              </p>
              <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-800">
                <h4 className="font-semibold text-blue-800 mb-2">Important Dates</h4>
                <ul className="text-gray-600 space-y-2">
                  {appConfig?.importantDates?.map((imp, i) => (
                    <li key={i} className="flex items-center">
                      <FaClock className="text-blue-800 mr-2" />
                      <span>{imp.title}: {imp.date}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-gray-50 p-8 rounded-xl">
              <div className="text-center mb-6">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaUserGraduate className="h-8 w-8 text-blue-800" />
                </div>
                <h3 className="text-xl font-semibold">Ready to Apply?</h3>
                <p className="text-gray-600 mt-2">Begin your application today</p>
              </div>
              <a
                href="#apply-form"
                className="block w-full bg-blue-800 hover:bg-blue-900 text-white text-center font-semibold py-3 px-6 rounded-lg transition duration-300 mb-4"
              >
                Apply Online
              </a>
              <a
                href="/application-form.pdf"
                className="block w-full border border-blue-800 text-blue-800 hover:bg-blue-50 text-center font-semibold py-3 px-6 rounded-lg transition duration-300 flex items-center justify-center"
                download
              >
                <FaDownload className="mr-2" />
                Download Application Form
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Application Requirements */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-blue-800 mb-12">Application Requirements</h2>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex items-center mb-4">
                <div className="bg-blue-100 p-3 rounded-full mr-4">
                  <BiSolidSchool className="h-6 w-6 text-blue-800" />
                </div>
                <h3 className="text-xl font-semibold">Brains Kiddies College</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <FaCheckCircle className="text-green-500 mt-1 mr-2" />
                  <span>Completed application form</span>
                </li>
                <li className="flex items-start">
                  <FaCheckCircle className="text-green-500 mt-1 mr-2" />
                  <span>Birth certificate</span>
                </li>
                <li className="flex items-start">
                  <FaCheckCircle className="text-green-500 mt-1 mr-2" />
                  <span>Immunization records</span>
                </li>
                <li className="flex items-start">
                  <FaCheckCircle className="text-green-500 mt-1 mr-2" />
                  <span>Previous school records (if applicable)</span>
                </li>
                <li className="flex items-start">
                  <FaCheckCircle className="text-green-500 mt-1 mr-2" />
                  <span>Parent/guardian interview</span>
                </li>
                <li className="flex items-start">
                  <FaCheckCircle className="text-green-500 mt-1 mr-2" />
                  <span>Child readiness assessment</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex items-center mb-4">
                <div className="bg-green-100 p-3 rounded-full mr-4">
                  <BiSolidSchool className="h-6 w-6 text-green-800" />
                </div>
                <h3 className="text-xl font-semibold">Brains High School</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <FaCheckCircle className="text-green-500 mt-1 mr-2" />
                  <span>Completed application form</span>
                </li>
                <li className="flex items-start">
                  <FaCheckCircle className="text-green-500 mt-1 mr-2" />
                  <span>Birth certificate</span>
                </li>
                <li className="flex items-start">
                  <FaCheckCircle className="text-green-500 mt-1 mr-2" />
                  <span>Previous school transcripts</span>
                </li>
                <li className="flex items-start">
                  <FaCheckCircle className="text-green-500 mt-1 mr-2" />
                  <span>Recommendation letters (2 required)</span>
                </li>
                <li className="flex items-start">
                  <FaCheckCircle className="text-green-500 mt-1 mr-2" />
                  <span>Entrance examination</span>
                </li>
                <li className="flex items-start">
                  <FaCheckCircle className="text-green-500 mt-1 mr-2" />
                  <span>Student and parent interviews</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Admission Steps */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-blue-800 mb-12">Admission Process</h2>
          
          <div className="relative">
            {/* Timeline connector */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-blue-100 transform -translate-x-1/2"></div>
            
            {/* Steps */}
            <div className="space-y-12">
              {/* Step 1 */}
              <div className="flex flex-col md:flex-row items-center relative">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-800 text-white flex items-center justify-center z-10 mb-4 md:mb-0">
                  <span className="font-bold">1</span>
                </div>
                <div className="md:ml-8 md:w-1/2">
                  <h3 className="text-xl font-semibold mb-2">Inquiry & Application</h3>
                  <p className="text-gray-600">
                    Submit your application form along with all required documents before the deadline.
                  </p>
                </div>
                <div className="hidden md:block md:absolute left-1/2 top-5 transform -translate-y-1/2 w-5 h-5 bg-blue-800 rounded-full z-10"></div>
              </div>
              
              {/* Step 2 */}
              <div className="flex flex-col md:flex-row items-center relative">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-800 text-white flex items-center justify-center z-10 mb-4 md:mb-0">
                  <span className="font-bold">2</span>
                </div>
                <div className="md:ml-8 md:w-1/2 md:order-first">
                  <h3 className="text-xl font-semibold mb-2">Entrance Assessment</h3>
                  <p className="text-gray-600">
                    Students will be scheduled for an entrance exam to assess academic readiness.
                  </p>
                </div>
                <div className="hidden md:block md:absolute left-1/2 top-5 transform -translate-y-1/2 w-5 h-5 bg-blue-800 rounded-full z-10"></div>
              </div>
              
              {/* Step 3 */}
              <div className="flex flex-col md:flex-row items-center relative">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-800 text-white flex items-center justify-center z-10 mb-4 md:mb-0">
                  <span className="font-bold">3</span>
                </div>
                <div className="md:ml-8 md:w-1/2">
                  <h3 className="text-xl font-semibold mb-2">Interviews</h3>
                  <p className="text-gray-600">
                    Selected candidates and parents will be invited for an interview with our admissions committee.
                  </p>
                </div>
                <div className="hidden md:block md:absolute left-1/2 top-5 transform -translate-y-1/2 w-5 h-5 bg-blue-800 rounded-full z-10"></div>
              </div>
              
              {/* Step 4 */}
              <div className="flex flex-col md:flex-row items-center relative">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-800 text-white flex items-center justify-center z-10 mb-4 md:mb-0">
                  <span className="font-bold">4</span>
                </div>
                <div className="md:ml-8 md:w-1/2 md:order-first">
                  <h3 className="text-xl font-semibold mb-2">Admission Decision</h3>
                  <p className="text-gray-600">
                    Successful applicants will receive an offer letter within two weeks of the interview.
                  </p>
                </div>
                <div className="hidden md:block md:absolute left-1/2 top-5 transform -translate-y-1/2 w-5 h-5 bg-blue-800 rounded-full z-10"></div>
              </div>
              
              {/* Step 5 */}
              <div className="flex flex-col md:flex-row items-center relative">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-800 text-white flex items-center justify-center z-10 mb-4 md:mb-0">
                  <span className="font-bold">5</span>
                </div>
                <div className="md:ml-8 md:w-1/2">
                  <h3 className="text-xl font-semibold mb-2">Enrollment</h3>
                  <p className="text-gray-600">
                    Complete the enrollment process by submitting required fees and additional documentation.
                  </p>
                </div>
                <div className="hidden md:block md:absolute left-1/2 top-5 transform -translate-y-1/2 w-5 h-5 bg-blue-800 rounded-full z-10"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Application Form Section */}
      <section id="apply-form" className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-white rounded-xl shadow-md p-8">
            <div className="text-center mb-8">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <IoDocumentText className="h-8 w-8 text-blue-800" />
              </div>
              <h2 className="text-3xl font-bold text-blue-800">Online Application Form</h2>
              <p className="text-gray-600 mt-2">Complete the form below to begin your application process</p>
            </div>
            
            <form className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-4 text-blue-800 border-b pb-2">Student Information</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 mb-2" htmlFor="first-name">First Name</label>
                    <input
                      type="text"
                      id="first-name"
                      className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-800 focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2" htmlFor="last-name">Last Name</label>
                    <input
                      type="text"
                      id="last-name"
                      className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-800 focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2" htmlFor="dob">Date of Birth</label>
                    <input
                      type="date"
                      id="dob"
                      className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-800 focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2" htmlFor="gender">Gender</label>
                    <select
                      id="gender"
                      className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-800 focus:border-transparent"
                      required
                    >
                      <option value="">Select Gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </select>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold mb-4 text-blue-800 border-b pb-2">Parent/Guardian Information</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 mb-2" htmlFor="parent-name">Full Name</label>
                    <input
                      type="text"
                      id="parent-name"
                      className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-800 focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2" htmlFor="relationship">Relationship to Student</label>
                    <input
                      type="text"
                      id="relationship"
                      className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-800 focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2" htmlFor="email">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-800 focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2" htmlFor="phone">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-800 focus:border-transparent"
                      required
                    />
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold mb-4 text-blue-800 border-b pb-2">Academic Information</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 mb-2" htmlFor="school">Applying For</label>
                    <select
                      id="school"
                      className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-800 focus:border-transparent"
                      required
                    >
                      <option value="">Select School</option>
                      <option value="kiddies">Brains Kiddies College</option>
                      <option value="highschool">Brains High School</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2" htmlFor="grade">Grade/Class</label>
                    <input
                      type="text"
                      id="grade"
                      className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-800 focus:border-transparent"
                      required
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-gray-700 mb-2" htmlFor="previous-school">Previous School (if any)</label>
                    <input
                      type="text"
                      id="previous-school"
                      className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-800 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>
              
              <div className="pt-4">
                <button
                  type="submit"
                  className="bg-blue-800 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-900 transition duration-300 w-full"
                >
                  Submit Application
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-blue-800 mb-12">Frequently Asked Questions</h2>

          <div className="space-y-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-2 text-blue-800">When is the application deadline?</h3>
              <p className="text-gray-600">
                The application deadline for the upcoming academic year is March 31, 2026. Late applications may be considered if spaces are available.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-2 text-blue-800">What is the age requirement for Brains Kiddies College?</h3>
              <p className="text-gray-600">
                Children must be 3 years old by September 1st of the enrollment year to be eligible for our nursery program.
              </p>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-2 text-blue-800">Do you offer financial aid or scholarships?</h3>
              <p className="text-gray-600">
                Yes, we offer merit-based scholarships and need-based financial aid. Please contact our admissions office for more information.
              </p>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-2 text-blue-800">Can we schedule a campus tour?</h3>
              <p className="text-gray-600">
                Absolutely! We encourage prospective families to visit our campus. Please call our admissions office to schedule a tour.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-blue-800 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-6">Have More Questions?</h2>
          <p className="text-xl mb-8">
            Our admissions team is here to help you through the process.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="tel:+1234567890" className="bg-white hover:bg-gray-100 text-blue-800 font-bold py-3 px-6 rounded-lg transition duration-300">
              Call Us: {appConfig.phone}
            </a>
            <a href={`mailto:${appConfig.admissionMail}`} className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-lg transition duration-300">
              Email Admissions
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}