const certs = [
  { title: "ISO 9001:2015",    desc: "Quality Management System" },
  { title: "ISO 45001",        desc: "Occupational Health & Safety" },
  { title: "ISO 14001",        desc: "Environmental Management" },
  { title: "MSME Registered",  desc: "Certified Service Provider" },
];

export default function ComplianceCertification() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-[#6abf4b] font-semibold text-sm tracking-widest uppercase">
            Standards & Quality
          </span>
          <h2 className="text-4xl font-black text-gray-900 mt-2">
            Compliance & <span className="text-[#6abf4b]">Certification</span>
          </h2>
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            We maintain the highest standards of compliance and hold certifications that
            demonstrate our commitment to quality and safety.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certs.map((cert) => (
            <div
              key={cert.title}
              className="border-2 border-green-100 hover:border-[#6abf4b] rounded-2xl p-6 text-center transition-all duration-300 hover:shadow-lg group bg-white"
            >
              <div className="w-16 h-16 bg-green-50 group-hover:bg-[#6abf4b] rounded-full flex items-center justify-center mx-auto mb-4 transition-colors duration-300">
                <span className="text-2xl">✅</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{cert.title}</h3>
              <p className="text-gray-500 text-sm">{cert.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}