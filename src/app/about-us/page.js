import Header from '@/components/Header';
import Image from 'next/image';
import appConfig from "@/app.json"
import Footer from '@/components/Footer';

export default function AboutPage() {
  return (
    <div className="font-sans min-h-screen flex flex-col pt-16">
      {/* Header - Same as homepage */}
      <Header page={'about'} />

      {/* Hero Section */}
      <section className="hero-pattern text-white py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Brains Group of Schools</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Building Excellence, Integrity & Knowledge since 2023
          </p>
        </div>
      </section>

      {/* School History */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold text-blue-800 mb-6">Our History</h2>
              <p className="text-gray-600 mb-4">
                Established in 2023, Brains Group of Schools began with a simple vision: to create an educational environment that nurtures young minds and prepares them for the challenges of tomorrow.
              </p>
              <p className="text-gray-600 mb-4">
                What started as a small primary school with just 5 pupils has now grown remarkably, with over 50 pupils enrolled in the primary section alone. Brains Group of Schools now operates two campuses.
              </p>
              <p className="text-gray-600">
                Throughout our journey, we've remained committed to our founding principles of academic excellence, character development, and community engagement.
              </p>
            </div>
            <div className="md:w-1/2">
              <div className="bg-blue-100 rounded-xl h-80 w-full flex items-center justify-center">
                <span className="text-blue-800 text-lg">School Historical Photos</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-xl shadow-md border-l-4 border-blue-800">
              <h2 className="text-2xl font-bold text-blue-800 mb-4">Our Mission</h2>
              <p className="text-gray-600">
                {appConfig.mission}
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md border-l-4 border-orange-500">
              <h2 className="text-2xl font-bold text-blue-800 mb-4">Our Vision</h2>
              <p className="text-gray-600">
                {appConfig.vision}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Principal's Message */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-blue-800 mb-12">Message from the Principal</h2>
          <div className="flex flex-col md:flex-row gap-10 items-start">
            <div className="md:w-1/3 mx-auto">
              <div className="bg-gray-200 rounded-full h-64 w-64 mx-auto flex items-center justify-center">
                <span className="text-gray-600">Principal's Photo</span>
              </div>
              <div className="text-center mt-4">
                <h3 className="text-xl font-semibold">Mr. Rasheed Adesina</h3>
                <p className="text-gray-600">Principal, Brains Group of Schools</p>
                <p className="text-gray-500 text-sm mt-2">M.Ed., Ph.D. in Educational Leadership</p>
              </div>
            </div>
            <div className="md:w-2/3">
              <div className="border-l-4 border-blue-800 pl-6">
                <p className="text-gray-600 mb-4">
                  Dear Parents and Students,
                </p>
                <p className="text-gray-600 mb-4">
                  It is with great pleasure that I welcome you to Brains Group of Schools. For over 18 years, our institution has been at the forefront of providing quality education that balances academic excellence with islamic character development.
                </p>
                <p className="text-gray-600 mb-4">
                  At Brains, we believe that every child is unique and possesses immense potential. Our dedicated team of educators is committed to creating a stimulating learning environment where students/pupils can explore their interests, develop critical thinking skills, and grow into well-rounded individuals.
                </p>
                <p className="text-gray-600 mb-4">
                  We take pride in our innovative curriculum that incorporates both traditional teaching methods and modern technological approaches. Our students/pupils are encouraged to be curious, creative, and compassionate - values that will serve them well throughout their lives.
                </p>
                <p className="text-gray-600">
                  I invite you to visit our campuses and experience firsthand the vibrant learning community we've built together.
                </p>
                <p className="text-gray-600 mt-6 font-semibold">
                  Warm regards,<br />
                  Mr. Rasheed Adesina
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-blue-800 mb-12">Our Core Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Excellence</h3>
              <p className="text-gray-600">We strive for the highest standards in all aspects of education and personal development.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Integrity</h3>
              <p className="text-gray-600">We uphold honesty, ethics, and moral principles in all our actions and decisions.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Community</h3>
              <p className="text-gray-600">We foster a supportive, inclusive environment where everyone feels valued and respected.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Innovation</h3>
              <p className="text-gray-600">We embrace creative thinking and new approaches to teaching and learning.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-blue-800 text-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">By The Numbers</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <p className="text-4xl font-bold mb-2">18+</p>
              <p className="text-gray-200">Years of Excellence</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">1,200+</p>
              <p className="text-gray-200">Students</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">85+</p>
              <p className="text-gray-200">Qualified Teachers</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">2</p>
              <p className="text-gray-200">Campuses</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}