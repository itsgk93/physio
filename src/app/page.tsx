"use client";

import { useMemo } from "react";
import Image from "next/image";

export default function Home() {
  const services = useMemo(
    () => [
      {
        icon: "sports_kabaddi",
        title: "Sports Injury Management",
        description:
          "Professional rehabilitation for all sports-related injuries",
      },
      {
        icon: "healing",
        title: "Post-Operative Rehabilitation",
        description:
          "Specialized care after joint replacement and orthopedic surgeries",
      },
      {
        icon: "personal_injury",
        title: "Neurological Rehabilitation",
        description:
          "Stroke, cerebral palsy, and brain-related condition treatment",
      },
      {
        icon: "child_care",
        title: "Pediatric Care",
        description: "Child developmental delays and pediatric physiotherapy",
      },
      {
        icon: "pregnant_woman",
        title: "Gynecological Care",
        description:
          "Pre/post childbirth and gynecological surgery rehabilitation",
      },
      {
        icon: "elderly",
        title: "Geriatric Care",
        description: "Specialized care for elderly patients",
      },
    ],
    []
  );

  const conditions = useMemo(
    () => [
      "Spine Related (Paraplegia, Quadriplegia)",
      "All Body Joints Pain",
      "Brain Related (Stroke, Cerebral Palsy)",
      "Musculoskeletal Issues",
      "Cervical (Neck) Pain & Headache",
      "Lumbar (Back) Pain",
      "Shoulder, Elbow, Wrist, Hip, Knee, Ankle Pain",
      "Ligament Injury (ACL etc)",
      "Fracture Contracture & Deformity Management",
      "Arthritis and Sprain/Strain Issues",
      "Dizziness & Vertigo",
      "Pelvic Floor Dysfunction",
      "Muscular Dystrophy",
      "Disc Prolapse",
      "Parkinson's & Multiple Sclerosis",
      "Facial Palsy",
      "Weight Loss Therapy",
      "Scoliosis Management",
    ],
    []
  );

  const facilities = useMemo(
    () => [
      "Advanced Electrotherapy Devices",
      "Exercise Therapy (Osteopathic/Chiropractic)",
      "Manipulation & Mobilization Therapy",
      "Spinal Adjustment",
      "Dry Needling",
      "Cupping & Hijamah",
      "Taping Techniques",
      "Acupressure & Acupuncture",
      "Magnetic Therapy",
      "Neuro Physiotherapy",
      "Visceral Manipulation",
      "Cardio Pulmonary Care (ICU Patients)",
    ],
    []
  );

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 bg-[#f6f7f8]/80 dark:bg-[#101c22]/80 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="text-sky-600">
                <svg
                  className="h-8 w-8"
                  fill="none"
                  viewBox="0 0 48 48"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    clipRule="evenodd"
                    d="M39.475 21.6262C40.358 21.4363 40.6863 21.5589 40.7581 21.5934C40.7876 21.655 40.8547 21.857 40.8082 22.3336C40.7408 23.0255 40.4502 24.0046 39.8572 25.2301C38.6799 27.6631 36.5085 30.6631 33.5858 33.5858C30.6631 36.5085 27.6632 38.6799 25.2301 39.8572C24.0046 40.4502 23.0255 40.7407 22.3336 40.8082C21.8571 40.8547 21.6551 40.7875 21.5934 40.7581C21.5589 40.6863 21.4363 40.358 21.6262 39.475C21.8562 38.4054 22.4689 36.9657 23.5038 35.2817C24.7575 33.2417 26.5497 30.9744 28.7621 28.762C30.9744 26.5497 33.2417 24.7574 35.2817 23.5037C36.9657 22.4689 38.4054 21.8562 39.475 21.6262ZM4.41189 29.2403L18.7597 43.5881C19.8813 44.7097 21.4027 44.9179 22.7217 44.7893C24.0585 44.659 25.5148 44.1631 26.9723 43.4579C29.9052 42.0387 33.2618 39.5667 36.4142 36.4142C39.5667 33.2618 42.0387 29.9052 43.4579 26.9723C44.1631 25.5148 44.659 24.0585 44.7893 22.7217C44.9179 21.4027 44.7097 19.8813 43.5881 18.7597L29.2403 4.41187C27.8527 3.02428 25.8765 3.02573 24.2861 3.36776C22.6081 3.72863 20.7334 4.58419 18.8396 5.74801C16.4978 7.18716 13.9881 9.18353 11.5858 11.5858C9.18354 13.988 7.18717 16.4978 5.74802 18.8396C4.58421 20.7334 3.72865 22.6081 3.36778 24.2861C3.02574 25.8765 3.02429 27.8527 4.41189 29.2403Z"
                    fill="currentColor"
                    fillRule="evenodd"
                  ></path>
                </svg>
              </div>
              <h1 className="text-xl font-bold text-slate-900 dark:text-white">
                Dr. Manjit Kumar
              </h1>
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <a
                className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-sky-600"
                href="#about"
              >
                About
              </a>
              <a
                className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-sky-600"
                href="#services"
              >
                Services
              </a>
              <a
                className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-sky-600"
                href="#conditions"
              >
                Conditions
              </a>
              <a
                className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-sky-600"
                href="#gallery"
              >
                Gallery
              </a>
              <a
                className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-sky-600"
                href="#contact"
              >
                Contact
              </a>
            </nav>
            <div className="flex items-center">
              <a
                className="bg-sky-600 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-sky-500 transition-colors"
                href="#booking"
              >
                Book Consultation
              </a>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        <section
          className="relative h-[60vh] min-h-[400px] flex items-end justify-center text-center bg-cover bg-center"
          style={{
            background: `
              linear-gradient(135deg, 
                rgba(59, 130, 246, 0.9) 0%, 
                rgba(147, 197, 253, 0.8) 25%, 
                rgba(219, 234, 254, 0.7) 50%, 
                rgba(96, 165, 250, 0.8) 75%, 
                rgba(37, 99, 235, 0.9) 100%
              ),
              url('https://www.pexels.com/photo/professional-massage-therapist-treating-a-female-patient-s-injured-neck-4506214/')
            `,
            backgroundColor: "#3b82f6",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat"
          }}
        >
          {/* Light overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/60"></div>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-16 text-white relative z-10">
            <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-2">
              Dr. Manjit Kumar
            </h1>
            <p className="text-lg md:text-xl font-light">
              PhD. MPT - Expert Physiotherapist
            </p>
            <p className="text-base md:text-lg font-light mt-2">
              Flexcare Physio Service, Kanpur
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-6xl mx-auto">
            <section id="about" className="mb-16 scroll-mt-20">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">
                About Dr. Manjit Kumar
              </h2>
              <div className="grid lg:grid-cols-2 gap-8 mb-8">
                <div>
                  <p className="text-lg text-slate-600 dark:text-slate-300 mb-6">
                    Dr. Manjit Kumar is a highly qualified and experienced
                    physiotherapist with a PhD in MPT (Master of Physiotherapy)
                    specializing in Neurology, Musculoskeletal, and Pediatrics
                    from the National Institute. He is a Clinician, Academician,
                    and Researcher with extensive experience in the field.
                  </p>
                  <div className="space-y-4">
                    <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-lg">
                      <h3 className="font-bold text-slate-900 dark:text-white mb-2">
                        Professional Experience
                      </h3>
                      <ul className="text-sm text-slate-600 dark:text-slate-300 space-y-1">
                        <li>• Former Professor at Rama Medical College</li>
                        <li>
                          • Former HOD at Globus Hospital for Spine and Joint
                          Replacement Surgery
                        </li>
                        <li>• Ex. IIT Kanpur</li>
                        <li>
                          • Instructor and Super Senior Consultant
                          Physiotherapist
                        </li>
                      </ul>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-lg">
                      <h3 className="font-bold text-slate-900 dark:text-white mb-2">
                        Specializations
                      </h3>
                      <ul className="text-sm text-slate-600 dark:text-slate-300 space-y-1">
                        <li>• Specialist in Kochi Method, Japan</li>
                        <li>• Chairperson of Osteopathic Summit Delhi</li>
                        <li>• Neurological Physiotherapy</li>
                        <li>• Musculoskeletal Physiotherapy</li>
                        <li>• Pediatric Physiotherapy</li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-lg">
                    <h3 className="font-bold text-slate-900 dark:text-white mb-2">
                      Awards & Recognition
                    </h3>
                    <ul className="text-sm text-slate-600 dark:text-slate-300 space-y-1">
                      <li>• Winner of Physiofiesta</li>
                      <li>• Clinical Excellence Award</li>
                      <li>• Academic Excellence Award</li>
                      <li>• Eminent Speaker Award</li>
                    </ul>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <Image
                      alt="Physiotherapy session"
                      className="w-full h-32 object-cover rounded-lg"
                      src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                      width={300}
                      height={128}
                    />
                    <Image
                      alt="Physiotherapy equipment"
                      className="w-full h-32 object-cover rounded-lg"
                      src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                      width={300}
                      height={128}
                    />
                  </div>
                </div>
              </div>
            </section>

            <section id="services" className="mb-16 scroll-mt-20">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">
                Our Services
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((service) => (
                  <div
                    key={service.title}
                    className="bg-[#f6f7f8] dark:bg-[#101c22] border border-slate-200 dark:border-slate-800 p-6 rounded-lg flex flex-col items-center text-center hover:shadow-lg transition-shadow"
                  >
                    <span className="material-symbols-outlined text-sky-600 text-4xl mb-4">
                      {service.icon}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      {service.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section id="conditions" className="mb-16 scroll-mt-20">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">
                Conditions We Treat
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {conditions.map((condition, index) => (
                  <div
                    key={index}
                    className="bg-[#f6f7f8] dark:bg-[#101c22] border border-slate-200 dark:border-slate-800 p-4 rounded-lg"
                  >
                    <p className="text-sm text-slate-700 dark:text-slate-300">
                      {condition}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="mb-16 scroll-mt-20">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">
                Advanced Facilities
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {facilities.map((facility, index) => (
                  <div
                    key={index}
                    className="bg-sky-50 dark:bg-sky-900/20 border border-sky-200 dark:border-sky-800 p-4 rounded-lg"
                  >
                    <p className="text-sm text-slate-700 dark:text-slate-300 font-medium">
                      {facility}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section id="gallery" className="mb-16 scroll-mt-20">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">
                Our Physiotherapy Gallery
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-300 mb-8 text-center">
                Explore our state-of-the-art facilities and see how we help
                patients recover and improve their quality of life
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {[
                  {
                    src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                    alt: "Physiotherapy Equipment and Treatment Room",
                    title: "Modern Treatment Room",
                  },
                  {
                    src: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                    alt: "Physiotherapist treating patient",
                    title: "One-on-One Treatment",
                  },
                  {
                    src: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                    alt: "Rehabilitation exercises",
                    title: "Rehabilitation Exercises",
                  },
                  {
                    src: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                    alt: "Sports injury rehabilitation",
                    title: "Sports Injury Rehabilitation",
                  },
                  {
                    src: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                    alt: "Neurological physiotherapy",
                    title: "Neurological Treatment",
                  },
                  {
                    src: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                    alt: "Pediatric physiotherapy",
                    title: "Pediatric Care",
                  },
                  {
                    src: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                    alt: "Electrotherapy equipment",
                    title: "Electrotherapy Equipment",
                  },
                  {
                    src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                    alt: "Manual therapy techniques",
                    title: "Manual Therapy",
                  },
                  {
                    src: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                    alt: "Exercise therapy session",
                    title: "Exercise Therapy",
                  },
                  {
                    src: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                    alt: "Spine rehabilitation",
                    title: "Spine Rehabilitation",
                  },
                  {
                    src: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                    alt: "Joint mobilization therapy",
                    title: "Joint Mobilization",
                  },
                  {
                    src: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                    alt: "Balance and coordination training",
                    title: "Balance Training",
                  },
                  {
                    src: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                    alt: "Pain management therapy",
                    title: "Pain Management",
                  },
                  {
                    src: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                    alt: "Post-surgical rehabilitation",
                    title: "Post-Surgical Rehab",
                  },
                  {
                    src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                    alt: "Geriatric physiotherapy",
                    title: "Geriatric Care",
                  },
                ].map((image, index) => (
                  <div
                    key={index}
                    className="group relative overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-800 aspect-square hover:shadow-lg transition-all duration-300"
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      width={400}
                      height={400}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-0 left-0 right-0 p-3 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <p className="text-sm font-medium">{image.title}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="mb-16 scroll-mt-20">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">
                Patient Testimonials
              </h2>
              <div className="grid md:grid-cols-2 gap-8">
                {[
                  {
                    name: "Rajesh Sharma",
                    time: "2 months ago",
                    rating: 5,
                    text: "Dr. Manjit Kumar's expertise in neurological physiotherapy helped me recover from my stroke much faster than expected. His personalized approach and advanced techniques made all the difference.",
                    image:
                      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80",
                  },
                  {
                    name: "Priya Singh",
                    time: "3 months ago",
                    rating: 5,
                    text: "I highly recommend Dr. Manjit Kumar for musculoskeletal issues. His combination of traditional and modern physiotherapy techniques, including the Kochi Method, provided excellent results for my back pain.",
                    image:
                      "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80",
                  },
                ].map((testimonial) => (
                  <div
                    key={testimonial.name}
                    className="bg-[#f6f7f8] dark:bg-[#101c22] p-6 rounded-lg border border-slate-200 dark:border-slate-800"
                  >
                    <div className="flex items-center mb-4">
                      <Image
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover mr-4"
                        src={testimonial.image}
                        width={48}
                        height={48}
                      />
                      <div>
                        <p className="font-bold text-slate-900 dark:text-white">
                          {testimonial.name}
                        </p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          {testimonial.time}
                        </p>
                      </div>
                    </div>
                    <div className="flex text-sky-600 mb-2">
                      {Array.from({ length: testimonial.rating }).map(
                        (_, i) => (
                          <span
                            key={i}
                            className="material-symbols-outlined text-xl"
                          >
                            star
                          </span>
                        )
                      )}
                    </div>
                    <p className="text-slate-600 dark:text-slate-300">
                      &ldquo;{testimonial.text}&rdquo;
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section id="booking" className="scroll-mt-20">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">
                Book a Consultation
              </h2>
              <div className="bg-[#f6f7f8] dark:bg-[#101c22] border border-slate-200 dark:border-slate-800 p-8 rounded-lg">
                <div className="grid lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                      Consultation Options
                    </h3>
                    <div className="space-y-4">
                      <div className="bg-white dark:bg-slate-800 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
                        <h4 className="font-bold text-slate-900 dark:text-white">
                          In-Person Consultation
                        </h4>
                        <p className="text-sm text-slate-600 dark:text-slate-300 mb-2">
                          Visit our clinic in Kanpur for comprehensive
                          assessment and treatment.
                        </p>
                        <p className="text-lg font-bold text-sky-600">
                          ₹500 per session
                        </p>
                      </div>
                      <div className="bg-white dark:bg-slate-800 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
                        <h4 className="font-bold text-slate-900 dark:text-white">
                          Online Consultation
                        </h4>
                        <p className="text-sm text-slate-600 dark:text-slate-300 mb-2">
                          Remote consultation and guidance for ongoing
                          treatment.
                        </p>
                        <p className="text-lg font-bold text-sky-600">
                          ₹300 per session
                        </p>
                      </div>
                      <div className="bg-white dark:bg-slate-800 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
                        <h4 className="font-bold text-slate-900 dark:text-white">
                          Home Visit Service
                        </h4>
                        <p className="text-sm text-slate-600 dark:text-slate-300 mb-2">
                          Physiotherapy services at your home in Kanpur.
                        </p>
                        <p className="text-lg font-bold text-sky-600">
                          ₹800 per visit
                        </p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <form className="space-y-6" action="/payment">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="name"
                            className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1"
                          >
                            Full Name *
                          </label>
                          <input
                            id="name"
                            name="name"
                            placeholder="Your Full Name"
                            type="text"
                            required
                            className="w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 p-3 focus:outline-none focus:ring-2 focus:ring-sky-600"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="phone"
                            className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1"
                          >
                            Phone Number *
                          </label>
                          <input
                            id="phone"
                            name="phone"
                            placeholder="Your Phone Number"
                            type="tel"
                            required
                            className="w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 p-3 focus:outline-none focus:ring-2 focus:ring-sky-600"
                          />
                        </div>
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1"
                        >
                          Email Address *
                        </label>
                        <input
                          id="email"
                          name="email"
                          placeholder="Your Email Address"
                          type="email"
                          required
                          className="w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 p-3 focus:outline-none focus:ring-2 focus:ring-sky-600"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="consultation_type"
                          className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1"
                        >
                          Consultation Type *
                        </label>
                        <select
                          id="consultation_type"
                          name="consultation_type"
                          required
                          className="w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white p-3 focus:outline-none focus:ring-2 focus:ring-sky-600"
                        >
                          <option value="">Select consultation type</option>
                          <option value="in-person">
                            In-Person Consultation (₹500)
                          </option>
                          <option value="online">
                            Online Consultation (₹300)
                          </option>
                          <option value="home-visit">
                            Home Visit Service (₹800)
                          </option>
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="condition"
                          className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1"
                        >
                          Condition/Issue *
                        </label>
                        <textarea
                          id="condition"
                          name="condition"
                          placeholder="Please describe your condition or the issue you're facing..."
                          rows={4}
                          required
                          className="w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 p-3 focus:outline-none focus:ring-2 focus:ring-sky-600"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="preferred_time"
                          className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1"
                        >
                          Preferred Time
                        </label>
                        <input
                          id="preferred_time"
                          name="preferred_time"
                          type="text"
                          placeholder="e.g., Morning 9-11 AM, Evening 6-8 PM"
                          className="w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 p-3 focus:outline-none focus:ring-2 focus:ring-sky-600"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full bg-sky-600 text-white px-6 py-3 rounded-lg text-base font-bold shadow-sm hover:bg-sky-500 transition-colors"
                      >
                        Proceed to Payment
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <footer
        id="contact"
        className="bg-slate-100 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-slate-600 dark:text-slate-400">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
              Contact Information
            </h3>
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">
                  Flexcare Physio Service
                </p>
                <p>Kanpur, Uttar Pradesh</p>
                <p>Phone: +91-9876543210</p>
                <p>Email: dr.manjit@flexcarephysio.com</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">
                  Service Areas
                </p>
                <p>All regions of Kanpur, UP</p>
                <p>Home visit services available</p>
                <p>Online consultations worldwide</p>
              </div>
            </div>
            <p className="text-sm mt-4">
              © {new Date().getFullYear()} Dr. Manjit Kumar - Flexcare Physio
              Service. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
