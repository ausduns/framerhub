import Link from "next/link";

export default function SignInPage() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-main">
        <div className="max-w-md mx-auto">
          <div className="card-custom p-8 md:p-10">
            <h1 className="text-[28px] font-bold font-heading text-text-primary-light dark:text-text-primary-dark mb-2 text-center">
              Login To Your Account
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
                  placeholder="Enter your email"
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary-light dark:text-text-primary-dark mb-1.5">
                  Password
                </label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  className="input-field"
                />
              </div>
              <button type="submit" className="btn-primary w-full py-3">
                Sign In
              </button>
            </form>

            <div className="mt-6 text-center space-y-3">
              <Link
                href="/reset-password"
                className="text-sm section-link hover:underline"
              >
                Forgot Your Password? Click Here to Reset
              </Link>
              <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
                Don&apos;t have an account?{" "}
                <Link href="/signup" className="section-link font-medium">
                  Sign Up
                </Link>
              </p>
            </div>
          </div>

          <p className="text-center text-xs text-text-secondary-light dark:text-text-secondary-dark mt-6">
            Trusted by Over 1500+ Global Companies
          </p>
        </div>
      </div>
    </section>
  );
}
