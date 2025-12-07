import Image from "next/image";

export default function Contact() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <Image src="/texture.png" alt="texture" fill className="object-cover opacity-18 blur-sm" priority />
      <div className="absolute inset-0 bg-gradient-to-b from-black via-red-900/30 to-black"></div>

      <div className="relative max-w-3xl mx-auto px-6 py-20 text-gray-100">
        <h1 className="text-4xl font-extrabold mb-4">Contact Us</h1>

        <p className="text-gray-300 mb-6">Feel free to reach out — we’d love to help you find the right plan.</p>

        <div className="bg-white/5 p-6 rounded-xl space-y-4">
          <div>
            <strong className="block text-gray-200">Email</strong>
            <a href="mailto:hello@fitness100.com" className="text-red-300">hello@fitness100.com</a>
          </div>

          <div>
            <strong className="block text-gray-200">Phone (Support)</strong>
            <ul className="text-gray-300 space-y-1">
              <li>+91 98765 43210</li>
              <li>+91 91234 56789</li>
              <li>+91 99887 66554</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
