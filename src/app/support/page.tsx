import { Mail, MapPin, Phone } from "lucide-react";

export default function SupportPage() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-main">
        <div className="max-w-4xl mx-auto">
          {/* Hero */}
          <div className="text-center mb-16">
            <h1 className="text-[36px] md:text-[48px] font-bold font-heading text-text-primary-light dark:text-text-primary-dark mb-4">
              Meet Fastest Support
            </h1>
            <p className="text-lg text-text-secondary-light dark:text-text-secondary-dark max-w-2xl mx-auto mb-4">
              Experience the convenience of seamless integration and stay ahead of the curve with
              our exclusive offerings.
            </p>
            <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
              Trusted by Over 1500+ Global Companies
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Contact Info */}
            <div>
              <h3 className="font-heading font-bold text-xl text-text-primary-light dark:text-text-primary-dark mb-8">
                Office Hours
              </h3>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-accent/10 dark:bg-accent-dark flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-text-primary-light dark:text-text-primary-dark mb-1">
                      Address
                    </p>
                    <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
                      1522 Cohoe Ct, Kenai, Alaska 99611, USA
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-accent/10 dark:bg-accent-dark flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-text-primary-light dark:text-text-primary-dark mb-1">
                      Email Us
                    </p>
                    <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
                      help@company.com
                    </p>
                    <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
                      info@company.com
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-accent/10 dark:bg-accent-dark flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-text-primary-light dark:text-text-primary-dark mb-1">
                      Call Us
                    </p>
                    <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
                      +(907) 822-3177
                    </p>
                    <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
                      +(907) 262-2578
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="card-custom p-8">
                <h4 className="font-heading font-bold text-lg text-text-primary-light dark:text-text-primary-dark mb-6">
                  Send Us Your Query
                </h4>
                <form className="space-y-4">
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="input-field"
                  />
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="input-field"
                  />
                  <textarea
                    placeholder="Your Message"
                    rows={4}
                    className="input-field rounded-[20px] resize-none"
                  />
                  <button type="submit" className="btn-primary w-full py-3">
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
