import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { FaBook, FaMusic, FaPaintBrush, FaFutbol, FaFlask, FaLaptopCode, FaGraduationCap, FaChild, FaUsers } from 'react-icons/fa';

export default function AcademicsPage() {
  return (
    <div className="font-sans min-h-screen flex flex-col pt-16">
      {/* Header - Same as Homepage */}
      <Header page={'academics'} />

      {/* Hero Section */}
      <section className="bg-blue-800 text-white py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Academic Excellence</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Our comprehensive curriculum is designed to nurture curious minds, develop critical thinking, and prepare students for future success.
          </p>
        </div>
      </section>

      {/* Curriculum Overview */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-blue-800 mb-4">Curriculum Overview</h2>
            <div className="w-20 h-1 bg-orange-500 mx-auto"></div>
            <p className="text-gray-600 mt-4 max-w-3xl mx-auto">
              At Brains Group of Schools, we follow a balanced and comprehensive curriculum that combines academic rigor with holistic development. Our approach integrates the best educational practices to foster intellectual, social, and emotional growth.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-gray-50 rounded-lg">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaBook className="h-8 w-8 text-blue-800" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Core Subjects</h3>
              <p className="text-gray-600">
                Strong foundation in Mathematics, Languages, Sciences, and Social Studies with emphasis on conceptual understanding.
              </p>
            </div>

            <div className="text-center p-6 bg-gray-50 rounded-lg">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaGraduationCap className="h-8 w-8 text-blue-800" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Skill Development</h3>
              <p className="text-gray-600">
                Focus on critical thinking, problem-solving, communication, and collaboration skills essential for the 21st century.
              </p>
            </div>

            <div className="text-center p-6 bg-gray-50 rounded-lg">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaUsers className="h-8 w-8 text-blue-800" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Character Building</h3>
              <p className="text-gray-600">
                Values education integrated across all subjects to develop ethical, responsible, and compassionate individuals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Educational Levels */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-blue-800 mb-4">Our Educational Programs</h2>
            <div className="w-20 h-1 bg-orange-500 mx-auto"></div>
          </div>

          {/* Nursery School */}
          <div className="mb-16 bg-white rounded-xl shadow-md overflow-hidden">
            <div className="md:flex">
              <div className="md:w-1/3 bg-blue-100 flex items-center justify-center p-8">
                <FaChild className="h-24 w-24 text-blue-800" />
              </div>
              <div className="md:w-2/3 p-8">
                <h3 className="text-2xl font-bold text-blue-800 mb-4">Nursery School</h3>
                <p className="text-gray-600 mb-4">
                  Our nursery program provides a nurturing and stimulating environment for children aged 2-4 years. We focus on developing foundational skills through play-based learning and exploration.
                </p>
                <h4 className="font-semibold text-lg mb-2">Key Features:</h4>
                <ul className="text-gray-600 space-y-2">
                  <li className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 mr-2 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Play-based learning approach
                  </li>
                  <li className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 mr-2 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Development of social and emotional skills
                  </li>
                  <li className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 mr-2 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Introduction to basic literacy and numeracy
                  </li>
                  <li className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 mr-2 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Creative arts and sensory activities
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Primary School */}
          <div className="mb-16 bg-white rounded-xl shadow-md overflow-hidden">
            <div className="md:flex md:flex-row-reverse">
              <div className="md:w-1/3 bg-green-100 flex items-center justify-center p-8">
                <FaBook className="h-24 w-24 text-green-800" />
              </div>
              <div className="md:w-2/3 p-8">
                <h3 className="text-2xl font-bold text-green-800 mb-4">Primary School</h3>
                <p className="text-gray-600 mb-4">
                  Our primary program (Grades 1-6) builds a strong academic foundation while fostering curiosity and love for learning. We balance core academics with creative expression and physical development.
                </p>
                <h4 className="font-semibold text-lg mb-2">Curriculum Highlights:</h4>
                <ul className="text-gray-600 space-y-2">
                  <li className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 mr-2 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Comprehensive literacy and numeracy programs
                  </li>
                  <li className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 mr-2 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Introduction to science and social studies
                  </li>
                  <li className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 mr-2 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Technology integration with digital literacy
                  </li>
                  <li className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 mr-2 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Project-based learning and collaborative activities
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Secondary School */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="md:flex">
              <div className="md:w-1/3 bg-orange-100 flex items-center justify-center p-8">
                <FaGraduationCap className="h-24 w-24 text-orange-800" />
              </div>
              <div className="md:w-2/3 p-8">
                <h3 className="text-2xl font-bold text-orange-800 mb-4">Secondary School</h3>
                <p className="text-gray-600 mb-4">
                  Our secondary program (Grades 7-12) prepares students for higher education and future careers through rigorous academics, specialized courses, and comprehensive college counseling.
                </p>
                <h4 className="font-semibold text-lg mb-2">Program Features:</h4>
                <ul className="text-gray-600 space-y-2">
                  <li className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 mr-2 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Advanced placement and honors courses
                  </li>
                  <li className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 mr-2 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    STEM-focused curriculum with advanced laboratories
                  </li>
                  <li className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 mr-2 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Comprehensive college and career counseling
                  </li>
                  <li className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 mr-2 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Leadership development and community service programs
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Co-curricular Activities */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-blue-800 mb-4">Co-curricular Activities</h2>
            <div className="w-20 h-1 bg-orange-500 mx-auto"></div>
            <p className="text-gray-600 mt-4 max-w-3xl mx-auto">
              We believe in holistic education that extends beyond the classroom. Our diverse range of co-curricular activities helps students discover their passions and develop new skills.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Sports */}
            <div className="bg-gray-50 rounded-lg p-6 text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaFutbol className="h-8 w-8 text-blue-800" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Sports</h3>
              <p className="text-gray-600 mb-4">
                We offer a variety of sports programs to promote physical fitness, teamwork, and sportsmanship.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>Football</li>
                <li>Basketball</li>
                <li>Volleyball</li>
                <li>Track and Field</li>
                <li>Swimming</li>
              </ul>
            </div>

            {/* Arts */}
            <div className="bg-gray-50 rounded-lg p-6 text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaPaintBrush className="h-8 w-8 text-blue-800" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Arts</h3>
              <p className="text-gray-600 mb-4">
                Our arts programs encourage creative expression and appreciation for various art forms.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>Visual Arts</li>
                <li>Drama and Theater</li>
                <li>Dance</li>
                <li>Pottery and Sculpture</li>
                <li>Photography</li>
              </ul>
            </div>

            {/* Clubs */}
            <div className="bg-gray-50 rounded-lg p-6 text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaUsers className="h-8 w-8 text-blue-800" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Clubs & Societies</h3>
              <p className="text-gray-600 mb-4">
                Students can join various clubs based on their interests to explore and develop new skills.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>Science Club</li>
                <li>Debate Society</li>
                <li>Robotics Club</li>
                <li>Environmental Club</li>
                <li>Literary Society</li>
              </ul>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-8">
            {/* Music */}
            <div className="bg-gray-50 rounded-lg p-6 text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaMusic className="h-8 w-8 text-blue-800" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Music</h3>
              <p className="text-gray-600 mb-4">
                Our music program offers training in various instruments and vocal techniques.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>Choir</li>
                <li>Band</li>
                <li>Orchestra</li>
                <li>Piano Lessons</li>
                <li>Traditional Music</li>
              </ul>
            </div>

            {/* STEM */}
            <div className="bg-gray-50 rounded-lg p-6 text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaFlask className="h-8 w-8 text-blue-800" />
              </div>
              <h3 className="text-xl font-semibold mb-2">STEM Programs</h3>
              <p className="text-gray-600 mb-4">
                Specialized programs to foster innovation and interest in science and technology.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>Robotics</li>
                <li>Coding Club</li>
                <li>Science Fair</li>
                <li>Math Olympiad</li>
                <li>3D Printing</li>
              </ul>
            </div>

            {/* Leadership */}
            <div className="bg-gray-50 rounded-lg p-6 text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaLaptopCode className="h-8 w-8 text-blue-800" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Technology & Leadership</h3>
              <p className="text-gray-600 mb-4">
                Programs designed to develop digital literacy and leadership skills.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>Student Government</li>
                <li>Tech Crew</li>
                <li>Peer Tutoring</li>
                <li>Web Design</li>
                <li>Digital Media</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}