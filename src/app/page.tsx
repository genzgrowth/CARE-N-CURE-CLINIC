import Link from "next/link";
import {
  ArrowRight, Phone, ShieldCheck, Star,
  Stethoscope, Activity, FileText, HeartPulse,
  UserCheck, CheckCircle2, MapPin
} from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">

      {/* 1. Hero Section */}
      <section className="relative bg-gray-50 pt-20 pb-24 lg:pt-32 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-primary opacity-[0.03] z-0"></div>
        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100/50 text-primary-dark text-sm font-medium mb-2">
              <ShieldCheck className="h-4 w-4" />
              <span>CARE &apos;N&apos; CURE CLINIC &amp; DIAGNOSTICS</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900">
              Trusted Medical Clinic &<br className="hidden md:block" /> Diagnostic Center in ECIL, Secunderabad
            </h1>

            <p className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto">
              Providing accurate diagnostics, caring medical consultation, and reliable healthcare services for the community.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
              <Link href="/contact#appointment" className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-lg bg-green-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-green-600/30 hover:bg-green-700 hover:shadow-xl hover:-translate-y-0.5 transition-all">
                Book Appointment
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="tel:06303686770" className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-lg bg-white border-2 border-gray-200 px-8 py-3 text-base font-semibold text-gray-800 hover:bg-gray-50 hover:border-gray-300 transition-all">
                <Phone className="h-4 w-4 text-primary" />
                Call Clinic
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trust Section */}
      <section className="py-10 border-y bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
            <div className="flex items-center gap-4">
              <div className="flex items-center bg-yellow-100 p-3 rounded-full">
                <Star className="h-8 w-8 text-yellow-500 fill-yellow-500" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  <span className="text-2xl font-bold text-gray-900">5.0</span>
                  <div className="flex text-yellow-500">
                    <Star className="h-4 w-4 fill-yellow-500" />
                    <Star className="h-4 w-4 fill-yellow-500" />
                    <Star className="h-4 w-4 fill-yellow-500" />
                    <Star className="h-4 w-4 fill-yellow-500" />
                    <Star className="h-4 w-4 fill-yellow-500" />
                  </div>
                </div>
                <span className="text-sm font-medium text-text-muted">74+ Google Reviews</span>
              </div>
            </div>

            <div className="hidden md:block w-px h-16 bg-gray-200"></div>

            <p className="text-center md:text-left text-gray-700 font-medium max-w-md">
              Trusted by patients for accurate reports, caring doctors, and quick service.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Services Preview */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-4">Our Medical Services</h2>
            <p className="text-lg text-text-muted">Comprehensive healthcare and diagnostic solutions under one roof.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="h-12 w-12 rounded-lg bg-blue-50 flex items-center justify-center mb-6">
                <Stethoscope className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">General Medical Consultation</h3>
              <p className="text-text-muted">Expert medical advice and consultation for various health conditions by caring doctors.</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="h-12 w-12 rounded-lg bg-blue-50 flex items-center justify-center mb-6">
                <Activity className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Blood Tests</h3>
              <p className="text-text-muted">Comprehensive range of blood tests using advanced diagnostic equipment.</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="h-12 w-12 rounded-lg bg-blue-50 flex items-center justify-center mb-6">
                <FileText className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Diagnostic Reports</h3>
              <p className="text-text-muted">Accurate and timely diagnostic reports you can trust for your healthcare decisions.</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow md:col-span-2 lg:col-span-1">
              <div className="h-12 w-12 rounded-lg bg-blue-50 flex items-center justify-center mb-6">
                <HeartPulse className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Health Checkups</h3>
              <p className="text-text-muted">Routine and specialized health checkup packages for proactive health management.</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow md:col-start-2 lg:col-start-auto">
              <div className="h-12 w-12 rounded-lg bg-blue-50 flex items-center justify-center mb-6">
                <UserCheck className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Preventive Care</h3>
              <p className="text-text-muted">Guidance and care plans focused on preventing illnesses before they occur.</p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link href="/services" className="inline-flex items-center font-semibold text-primary hover:text-primary-dark transition-colors">
              View all services <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-center">
            <div className="flex-1 space-y-8">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-4">Why Choose CARE &apos;N&apos; CURE?</h2>
                <p className="text-lg text-text-muted">We are committed to providing exceptional healthcare and diagnostic services with a patient-first approach.</p>
              </div>

              <ul className="space-y-4">
                {[
                  "Accurate diagnostic reports",
                  "Experienced and caring doctors",
                  "Affordable medical services",
                  "Quick service and minimal waiting",
                  "Trusted by the local community"
                ].map((point, index) => (
                  <li key={index} className="flex items-start gap-4">
                    <div className="h-6 w-6 rounded-full bg-green-100 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="h-4 w-4 text-green-600" />
                    </div>
                    <span className="text-gray-700 font-medium">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex-1 w-full flex justify-center lg:justify-end">
              <div className="relative w-full max-w-md aspect-square rounded-3xl overflow-hidden bg-gray-100 shadow-xl border border-gray-200 flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-light/20 to-primary-dark/20 mix-blend-multiply"></div>
                <Stethoscope className="h-32 w-32 text-primary opacity-80" />
                <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-white">
                  <div className="flex items-center gap-3 mb-2">
                    <ShieldCheck className="h-6 w-6 text-green-500" />
                    <span className="font-bold text-gray-900">Certified Quality</span>
                  </div>
                  <p className="text-sm text-gray-600">Highest standards of medical care and diagnostic accuracy.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Patient Reviews Section */}
      <section className="py-20 bg-[#f8fafc]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-4">What Our Patients Say</h2>
            <div className="flex items-center justify-center gap-2 mb-4">
              <Star className="h-6 w-6 text-yellow-500 fill-yellow-500" />
              <span className="text-xl font-bold">5.0 / 5.0</span>
              <span className="text-text-muted">Based on 74 Google Reviews</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Review 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex text-yellow-500 mb-4">
                {[1, 2, 3, 4, 5].map(i => <Star key={i} className="h-5 w-5 fill-yellow-500" />)}
              </div>
              <p className="text-gray-700 italic mb-6">&quot;Appreciate the quality of service that I've received. Their competence, caring nature, sincerity, valuing customer's time - all these together have shaped them as the most trusted diagnostic service.&quot;</p>
              <div className="font-semibold text-gray-900">— MOVIES ADDA</div>
            </div>

            {/* Review 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex text-yellow-500 mb-4">
                {[1, 2, 3, 4, 5].map(i => <Star key={i} className="h-5 w-5 fill-yellow-500" />)}
              </div>
              <p className="text-gray-700 italic mb-6">&quot;I would definitely recommend Care N Cure clinic to my friends and family... because of the overwhelming customer service, staff and results.&quot;</p>
              <div className="font-semibold text-gray-900">— Mnaveen Reddy</div>
            </div>

            {/* Review 3 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex text-yellow-500 mb-4">
                {[1, 2, 3, 4, 5].map(i => <Star key={i} className="h-5 w-5 fill-yellow-500" />)}
              </div>
              <p className="text-gray-700 italic mb-6">&quot;One of the best and quick services providers. Plus very responsive too. I definitely recommend this place for your diagnostic needs&quot;</p>
              <div className="font-semibold text-gray-900">— P K</div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link href="/reviews" className="inline-flex items-center font-semibold text-primary hover:text-primary-dark transition-colors">
              Read more reviews <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Location Section */}
      <section className="py-20 bg-white border-t">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-4">Visit Our Clinic</h2>
            <p className="text-lg text-text-muted">Conveniently located in ECIL, Secunderabad.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-1 bg-gray-50 p-8 rounded-2xl border border-gray-100">
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Location & Hours</h3>
                  <div className="flex items-start gap-3 text-gray-700">
                    <MapPin className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">CARE &apos;N&apos; CURE CLINIC &amp; DIAGNOSTICS</p>
                      <p>Plot-1-7-23, Road No. 3</p>
                      <p>Beside Ayyappa Swamy Temple Road</p>
                      <p>South Kamala Nagar, ECIL</p>
                      <p>Moula Ali, Secunderabad</p>
                      <p>Telangana 500062</p>
                    </div>
                  </div>
                </div>

                <div className="h-px bg-gray-200 my-6"></div>

                <div>
                  <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Operating Hours</p>
                  <p className="font-medium text-gray-900">Everyday: 7:00 AM - 12:00 PM</p>
                </div>

                <div className="pt-4 flex flex-col gap-3">
                  <a href="https://maps.google.com/?q=CARE+'N'+CURE+CLINIC+%26+DIAGNOSTICS+ECIL" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-lg bg-gray-900 px-6 py-3 text-sm font-medium text-white hover:bg-gray-800 transition-colors">
                    <MapPin className="h-4 w-4" />
                    Get Directions
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 h-[400px] rounded-2xl overflow-hidden bg-gray-200 border border-gray-200">
              {/* Google Maps Embed using the specific address and code */}
              <iframe
                src="https://maps.google.com/maps?q=CARE%20N%20CURE%20CLINIC%20%26%20DIAGNOSTICS,%20ECIL,%20Secunderabad&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Clinic Location Map"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Appointment CTA */}
      <section className="bg-primary py-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Need a Consultation?</h2>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto mb-10">
            Our expert doctors and diagnostic specialists are here to provide you with the best healthcare services.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="tel:06303686770" className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-lg bg-white/10 border border-white/20 px-8 py-4 text-base font-semibold text-white hover:bg-white/20 transition-all backdrop-blur-sm">
              <Phone className="h-5 w-5" />
              Call 063036 86770
            </a>
            <Link href="/contact#appointment" className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-lg bg-green-600 px-8 py-4 text-base font-semibold text-white shadow-lg hover:bg-green-700 hover:-translate-y-1 transition-all">
              Book Appointment <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
