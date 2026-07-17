import Link from "next/link";

export default function ResetPasswordPage() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-main">
        <div className="max-w-md mx-auto">
          <div className="card-custom p-8 md:p-10">
            <h1 className="text-[28px] font-bold font-heading text-text-primary-light dark:text-text-primary-dark mb-2 text-center">
              Reset Password
            </h1>
            <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark text-center mb-8">
              If you know a bit of programming, its capabilities are virtually unlimited.
            </p>

            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-primary-light dark:text-text-primary-dark mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="input-field"
                />
              </div>
              <button type="submit" className="btn-primary w-full py-3">
                Send Reset Link
              </button>
            </form>

            <div className="mt-6 text-center">
              <Link
                href="/signin"
                className="text-sm section-link font-medium hover:underline"
              >
                Login To Your Account
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
