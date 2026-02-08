import { Instagram, Facebook, Twitter, Github, Dribbble } from "lucide-react";
import { subscribe } from "../../../services/subscribe.services";
import { useState } from "react";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      await subscribe(email);
      setStatus("success");
      setMessage("Terima kasih! Email kamu berhasil didaftarkan.");
      setEmail("");
    } catch (error) {
      setStatus("error");
      setMessage(
        error.response?.data?.message ||
          "Terjadi kesalahan, silakan coba lagi.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section id="contact" className="pb-20 px-6 md:px-12 lg:px-24 bg-white">
        <div className="container mx-auto">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl min-h-[400px] md:h-[490px] flex items-center">
            <img
              src="/images/newsletter.jpg"
              alt="Newsletter background"
              className="absolute inset-0 w-full h-full object-cover"
            />

            <div className="relative z-10 w-full md:w-[55%] md:ml-auto p-8 md:p-12 lg:pr-20 text-white text-center md:text-left">
              <h2 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
                Get More Discount <br /> Off Your Order
              </h2>
              <p className="text-lg md:text-xl mb-8 opacity-90">
                Join our mailing list
              </p>

              <form
                className="flex flex-col gap-4 w-full"
                onSubmit={handleSubmit}
              >
                <div className="flex flex-col sm:flex-row gap-4 w-full">
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="flex-1 px-6 py-4 rounded-lg bg-white text-gray-900"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />

                  <button
                    type="submit"
                    disabled={loading}
                    className="px-8 py-4 bg-gray-900 text-white font-bold rounded-lg hover:bg-gray-800 transition-colors shadow-lg whitespace-nowrap disabled:opacity-60"
                  >
                    {loading ? "Sending..." : "Shop Now"}
                  </button>
                </div>

                {message && (
                  <p
                    className={`w-full text-sm mt-2 p-2 rounded
                      ${
                        status === "success"
                          ? "bg-green-500/20 text-green-200"
                          : "bg-red-500/20 text-red-200"
                      }
                    `}
                  >
                    {message}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-white pt-20 pb-10 px-6 md:px-12 lg:px-24">
        <div className="container mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-start mb-16 gap-10">
            <div className="w-full lg:w-1/3">
              <h3 className="text-2xl font-bold mb-8">FurniShop</h3>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 transition-colors text-gray-400 hover:text-white"
                >
                  <Instagram size={18} />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 transition-colors text-gray-400 hover:text-white"
                >
                  <Facebook size={18} />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 transition-colors text-gray-400 hover:text-white"
                >
                  <Twitter size={18} />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 transition-colors text-gray-400 hover:text-white"
                >
                  <Github size={18} />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 transition-colors text-gray-400 hover:text-white"
                >
                  <Dribbble size={18} />
                </a>
              </div>
            </div>

            <div className="w-full lg:w-2/3 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
              <div>
                <h4 className="font-semibold mb-6">Our Products</h4>
                <ul className="space-y-4 text-gray-400 text-sm">
                  <li>
                    <a href="#" className="hover:text-white transition-colors">
                      The Support Suite
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white transition-colors">
                      The Sales Suite
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white transition-colors">
                      Support
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white transition-colors">
                      Guide
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-6">Top Features</h4>
                <ul className="space-y-4 text-gray-400 text-sm">
                  <li>
                    <a href="#" className="hover:text-white transition-colors">
                      Ticketing System
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white transition-colors">
                      Knowledge Base
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white transition-colors">
                      Community Forums
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white transition-colors">
                      Help Desk Software
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-6">Resources</h4>
                <ul className="space-y-4 text-gray-400 text-sm">
                  <li>
                    <a href="#" className="hover:text-white transition-colors">
                      Product Support
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white transition-colors">
                      Request Demo
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white transition-colors">
                      Library
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white transition-colors">
                      Peoplepower Blog
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-6">Company</h4>
                <ul className="space-y-4 text-gray-400 text-sm">
                  <li>
                    <a href="#" className="hover:text-white transition-colors">
                      About Us
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white transition-colors">
                      Press
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white transition-colors">
                      Investors
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white transition-colors">
                      Events
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-6">Favourite Things</h4>
                <ul className="space-y-4 text-gray-400 text-sm">
                  <li>
                    <a href="#" className="hover:text-white transition-colors">
                      For Enterprise
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white transition-colors">
                      For Startups
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white transition-colors">
                      For Benchmark
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white transition-colors">
                      For Small Business
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
            <p>&copy; NameBrand 2022 - All Rights Reserved</p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Newsletter;
