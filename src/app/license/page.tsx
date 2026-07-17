export default function LicensePage() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-main">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-[36px] md:text-[48px] font-bold font-heading text-text-primary-light dark:text-text-primary-dark mb-12 text-center">
            Product License
          </h1>

          <div className="card-custom p-8 md:p-10 space-y-8">
            <section>
              <h2 className="font-heading font-bold text-lg text-text-primary-light dark:text-text-primary-dark mb-3">
                Information Collection and Use
              </h2>
              <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark leading-relaxed">
                For a better experience while using our Service, we may require you to provide us
                with certain personally identifiable information, including but not limited to your
                name. The information that we request will be retained by us and used as described
                in this privacy policy.
              </p>
            </section>

            <section>
              <h2 className="font-heading font-bold text-lg text-text-primary-light dark:text-text-primary-dark mb-3">
                Log Data
              </h2>
              <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark leading-relaxed">
                We want to inform you that whenever you visit our Service, we collect information
                that your browser sends to us that is called Log Data. This Log Data may include
                information such as your computer&apos;s Internet Protocol (&ldquo;IP&rdquo;)
                address, browser type, browser version, the pages of our Service that you visit, the
                time and date of your visit, the time spent on those pages, and other statistics.
                Third-party services such as Google Analytics may also be used.
              </p>
            </section>

            <section>
              <h2 className="font-heading font-bold text-lg text-text-primary-light dark:text-text-primary-dark mb-3">
                Communications
              </h2>
              <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark leading-relaxed">
                We may use your personal information to contact you with newsletters, marketing or
                promotional materials and other information that may be of interest to you. You may
                opt out of receiving any, or all, of these communications from us by following the
                unsubscribe link or instructions provided in any email we send.
              </p>
            </section>

            <section>
              <h2 className="font-heading font-bold text-lg text-text-primary-light dark:text-text-primary-dark mb-3">
                Cookies
              </h2>
              <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark leading-relaxed">
                Cookies are files with a small amount of data that is commonly used an anonymous
                unique identifier. These are sent to your browser from the website that you visit
                and are stored on your computer&apos;s hard drive. Our website uses these
                &ldquo;cookies&rdquo; to collection information and to improve our Service. You have
                the option to either accept or refuse these cookies, and know when a cookie is being
                sent to your computer. If you choose to refuse our cookies, you may not be able to
                use some portions of our Service.
              </p>
            </section>

            <section>
              <h2 className="font-heading font-bold text-lg text-text-primary-light dark:text-text-primary-dark mb-3">
                Security
              </h2>
              <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark leading-relaxed">
                We value your trust in providing us your Personal Information, thus we are striving
                to use commercially acceptable means of protecting it. But remember that no method
                of transmission over the Internet, or method of electronic storage is 100% secure
                and reliable, and we cannot guarantee its absolute security.
              </p>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}
