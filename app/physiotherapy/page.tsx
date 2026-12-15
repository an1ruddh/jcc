import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, ArrowLeft, CheckCircle, Phone } from "lucide-react";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "Physiotherapy in Hanuman Nagar, Jaipur",
  description:
    "Physiotherapy at Jaipur Cardiac Centre, Hanuman Nagar, Jaipur: cardiopulmonary rehabilitation, orthopaedic, geriatric, post-surgical, pain and injury rehabilitation. Two consultant physiotherapists. Open 8 am to 10 pm, all days. Call +91 8107667788.",
  alternates: { canonical: "https://jaipurcardiaccentre.com/physiotherapy" },
};

const physiotherapyServices = [
  {
    title: "Cardiopulmonary Rehabilitation",
    description:
      "A planned programme of exercise and education for people recovering from a heart attack, angioplasty or heart surgery, and for people living with heart failure or a long-term lung condition. Exercise is built up gradually, at a pace set for you.",
  },
  {
    title: "Geriatric Rehabilitation",
    description:
      "Physiotherapy for older adults who have lost strength, balance or confidence in walking after an illness, a fall or a long hospital stay. The work is on walking safely, on balance, and on managing everyday tasks at home.",
  },
  {
    title: "Orthopedic Rehabilitation",
    description:
      "Rehabilitation for bone, joint and muscle problems: after a fracture or joint replacement, after ligament or tendon injury, and for long-standing knee, shoulder, neck and back pain. Treatment usually combines exercise with hands-on therapy.",
  },
  {
    title: "Post-Surgical Rehabilitation",
    description:
      "Physiotherapy after surgery to regain movement and strength in the operated area and get back to normal activity. It covers orthopaedic operations as well as heart surgery, starting once the treating surgeon allows movement in that area.",
  },
  {
    title: "Pain Management",
    description:
      "Physiotherapy for persistent pain in the back, neck, joints or muscles, using exercise, manual therapy, posture correction and advice on daily activity, with the aim of easing the pain and keeping you mobile.",
  },
  {
    title: "Injury Rehabilitation",
    description:
      "Rehabilitation after sprains, strains, sports injuries and other soft-tissue injuries: restoring movement and strength in the injured part, then a graded return to your usual activity or sport.",
  },
  {
    title: "Mobility and Strength Training",
    description:
      "Guided exercise to improve how far you can walk, how steady your balance is and how much strength you have in your legs and arms. Useful after a long illness, for older adults, and for anyone whose activity has fallen away.",
  },
  {
    title: "Lifestyle and Functional Rehab",
    description:
      "Support in getting back to everyday tasks such as climbing stairs, walking to the market, bathing and dressing, and in building habits like regular walking and safe exercise into the week.",
  },
];

const physiotherapists = [
  { name: "Dr Vedant Sharma", role: "Consultant Physiotherapist" },
  { name: "Dr Yash Kaushik", role: "Consultant Physiotherapist" },
];

export default function PhysiotherapyPage() {
  const pageLd = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: "Physiotherapy in Hanuman Nagar, Jaipur",
    description:
      "Physiotherapy at Jaipur Cardiac Centre, Hanuman Nagar, Jaipur: cardiopulmonary rehabilitation, orthopaedic, geriatric, post-surgical, pain and injury rehabilitation.",
    url: "https://jaipurcardiaccentre.com/physiotherapy",
    about: { "@type": "MedicalTherapy", name: "Physiotherapy" },
    provider: { "@id": "https://jaipurcardiaccentre.com/#business" },
  };

  return (
    <div className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageLd) }} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-50 via-primary-100 to-primary-50 py-12 md:py-16">
        <div className="section-container">
          <Link href="/services" className="inline-flex items-center gap-1 text-sm text-primary-700 hover:text-primary-900 mb-4">
            <ArrowLeft size={14} /> Back to Services
          </Link>
          <h1 className="text-3xl md:text-5xl font-bold text-primary-900 mb-4">Physiotherapy in Jaipur</h1>
          <p className="text-gray-700 max-w-2xl text-sm md:text-base leading-relaxed">
            Physiotherapy at Jaipur Cardiac Centre covers recovery after a heart attack or surgery,
            long-term heart and lung conditions, and everyday joint, muscle and mobility problems.
            It is done at the same clinic as the cardiology work, in Hanuman Nagar Extension.
          </p>
        </div>
      </section>

      {/* Physiotherapy alongside cardiology */}
      <section className="section-container py-10 md:py-14">
        <h2 className="text-2xl md:text-3xl font-bold text-primary-900 mb-4">Physiotherapy alongside your heart care</h2>
        <p className="text-gray-700 leading-relaxed max-w-3xl mb-4">
          Jaipur Cardiac Centre has always offered physiotherapy alongside its cardiology work - the
          clinic&apos;s own letterhead reads Cardiac and Physio Center. Both run from the same address,
          so a patient can have cardiac follow-up and a rehabilitation programme in one place.
        </p>
        <p className="text-gray-700 leading-relaxed max-w-3xl mb-4">
          Cardiac rehabilitation is where the two meet. After a heart attack, angioplasty or bypass
          surgery, exercise has to be built up carefully. The physiotherapist plans that progression,
          while Dr Raghvendra Choudhary looks after the medical side - medicines, tests and follow-up.
        </p>
        <p className="text-gray-700 leading-relaxed max-w-3xl">
          The clinic also has{" "}
          <Link href="/services" className="text-primary-700 underline underline-offset-2 hover:text-primary-900">
            cardiac services and tests
          </Link>{" "}
          - ECG, 2D echo, TMT and Holter monitoring - at the same address.
        </p>
      </section>

      {/* Services */}
      <section className="section-container pb-10 md:pb-14">
        <h2 className="text-2xl md:text-3xl font-bold text-primary-900 mb-5">Physiotherapy services</h2>
        <div className="grid sm:grid-cols-2 gap-5">
          {physiotherapyServices.map((s) => (
            <div key={s.title} className="bg-white rounded-2xl border border-gray-200 p-6 hover:border-crimson-200 hover:shadow-md transition-all">
              <h3 className="font-bold text-primary-900 text-lg leading-snug mb-2">{s.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{s.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="bg-gray-50 py-10 md:py-14">
        <div className="section-container">
          <h2 className="text-2xl md:text-3xl font-bold text-primary-900 mb-5">Our physiotherapists</h2>
          <div className="grid sm:grid-cols-2 gap-5 max-w-2xl">
            {physiotherapists.map((p) => (
              <div key={p.name} className="bg-white rounded-2xl border border-gray-200 p-6">
                <h3 className="font-bold text-primary-900 text-lg leading-snug">{p.name}</h3>
                <p className="text-sm text-gray-600">{p.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* When physiotherapy may help */}
      <section className="section-container py-10 md:py-14">
        <h2 className="text-2xl md:text-3xl font-bold text-primary-900 mb-5">When physiotherapy may help</h2>
        <ul className="space-y-3 max-w-3xl">
          {[
            "Recovery after a heart attack, angioplasty or heart surgery",
            "Living with heart failure, or breathlessness from a long-term lung condition",
            "After orthopaedic surgery, a fracture or a joint replacement",
            "Long-standing back, neck, knee or shoulder pain",
            "A sports or soft-tissue injury that has not settled",
            "Loss of strength, balance or walking confidence, especially in older age",
          ].map((item) => (
            <li key={item} className="flex items-start gap-3 text-gray-700">
              <CheckCircle size={18} className="text-crimson-600 mt-0.5 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Emergency note */}
      <section className="section-container pb-10 md:pb-14">
        <div className="bg-crimson-50 border border-crimson-200 rounded-xl p-5 flex items-start gap-3 max-w-3xl">
          <AlertTriangle size={20} className="text-crimson-600 mt-0.5 shrink-0" />
          <p className="text-sm md:text-base text-crimson-800 leading-relaxed">
            Physiotherapy is not emergency care. If you are having chest pain or severe
            breathlessness right now, call emergency services (112) or go to the nearest
            emergency department immediately.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary-900 text-white">
        <div className="section-container py-12 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">Book a physiotherapy session</h2>
          <p className="text-primary-100 text-sm md:text-base mb-6">
            {siteConfig.address}. Open {siteConfig.hours.weekdays}, all seven days.
          </p>
          <a
            href={`tel:${siteConfig.phone1}`}
            className="inline-flex items-center justify-center gap-2 bg-crimson-600 hover:bg-crimson-700 text-white font-semibold text-sm px-6 py-3 rounded-lg transition-colors"
          >
            <Phone size={14} /> Call {siteConfig.phone1}
          </a>
        </div>
      </section>
    </div>
  );
}
