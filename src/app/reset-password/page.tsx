import Navbar from "../sections/navbar";
import FramerSection from "../sections/framer-section";
import Link from "next/link";

export default function ResetPasswordPage() {
  return (
    <>
      <div className="block" id="main">
        <div className="min-h-screen flex relative py-[1.5625rem] flex-col justify-start items-center content-center gap-15 overflow-hidden bg-background">
          <Navbar />
          <div className="h-[min-content] min-h-screen contents relative min-w-0 flex-col justify-start items-center content-center gap-20 overflow-hidden bg-background">
            <main className="w-175 flex relative max-w-175 p-10 rounded-[20px] flex-col justify-start items-start content-start shrink-0 gap-10 overflow-hidden bg-surface shadow-[var(--clr-0)_4px_4px_20px_0px] max-md:w-[356.3px] max-md:py-7.5 max-md:px-5 after:content-[''] after:block after:absolute after:inset-0 after:rounded-tl-[20px]" id="reset">
              <div className="w-155 flex relative flex-col justify-start items-start content-start shrink-0 gap-[0.9375rem] max-md:w-[316.3px]">
                <div className="w-155 flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[316.3px]">
                  <h2 className="block text-text-primary-light dark:text-text-primary-dark [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-4xl font-bold leading-[2.6875rem] text-center max-md:text-[1.75rem] max-md:leading-[2.125rem] 2xl:text-[2.625rem] 2xl:leading-[3.125rem]" data-component="heading">
                    Reset Password
                  </h2>
                </div>
                <div className="w-155 flex relative flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[316.3px]">
                  <p className="block text-muted-foreground [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-base font-medium leading-[1.625rem] text-center max-md:text-sm max-md:leading-[1.375rem]">
                    If you know a bit of programming, its capabilities are virtually unlimited.
                  </p>
                </div>
              </div>
              <div className="contents min-w-0">
                <div className="w-full block relative shrink-0">
                  <div className="flex relative p-7.5 rounded-[20px] flex-col justify-center items-center content-center gap-5 bg-background max-md:p-[0.9375rem] after:content-[''] after:block after:absolute after:inset-0 after:rounded-tl-[20px]">
                    <div className="w-full flex relative flex-col justify-center items-center content-center shrink-0 gap-5">
                      <div className="flex relative p-2.5 rounded-[50px] justify-end items-end content-end shrink-0 bg-surface shadow-[var(--clr-0)_3px_3px_10px_0px]">
                        <Link className="w-[6.375rem] flex relative z-10 py-2.5 px-5 rounded-[50px] justify-center items-center content-center shrink-0 overflow-hidden cursor-pointer max-md:w-[95.7px] 2xl:w-[6.75rem]" style={{ backgroundImage: "linear-gradient(110deg, var(--accent) 0%, var(--clr-2) 100%)" }} data-component="link" href="/signin#signin">
                          <div className="w-[3.875rem] flex relative z-3 flex-col justify-start shrink-0 whitespace-pre text-nowrap max-md:w-[55.7px] 2xl:w-[4.25rem]">
                            <p className="block text-white [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-xl font-medium leading-7 max-md:text-lg max-md:leading-[1.5625rem] 2xl:text-[1.375rem] 2xl:leading-[1.9375rem]">
                              Sign In
                            </p>
                          </div>
                        </Link>
                        <Link className="w-[111.3px] flex relative z-10 py-2.5 px-5 rounded-[50px] justify-center items-center content-center shrink-0 overflow-hidden cursor-pointer max-md:w-[6.5125rem] 2xl:w-[7.4rem]" style={{ backgroundImage: "linear-gradient(111deg, var(--clr-6) 0%, var(--clr-1) 100%)" }} data-component="link" href="/signup#signup">
                          <div className="w-[71.3px] flex relative flex-col justify-start shrink-0 whitespace-pre text-nowrap max-md:w-16 2xl:w-[4.9rem]">
                            <p className="block text-muted-foreground [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-xl font-medium leading-7 max-md:text-lg max-md:leading-[1.5625rem] 2xl:text-[1.375rem] 2xl:leading-[1.9375rem]">
                              Sign Up
                            </p>
                          </div>
                        </Link>
                      </div>
                      <div className="w-140 flex relative flex-col justify-start items-start content-start shrink-0 gap-2.5 max-md:w-[286.3px]">
                        <div className="w-140 block relative shrink-0 max-md:w-[286.3px]">
                          <div className="flex relative justify-center items-center">
                            <form className="w-full flex relative flex-col gap-[0.9375rem] text-primary">
                              <div className="flex flex-col">
                                <input className="w-full h-13.5 block py-[0.9375rem] pr-5 pl-5.5 rounded-[50px] overflow-clip text-text-primary-light dark:text-text-primary-dark [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-lg leading-4.5 bg-surface shadow-[var(--clr-8)_4px_4px_20px_0px] cursor-text" data-ditto-id="style-input" data-component="input" name="email" placeholder="Enter your email address" type="email" defaultValue="" />
                              </div>
                              <div className="block">
                                <div className="block relative justify-end">
                                  <div className="block relative">
                                    <input className="w-full h-14.5 inline-block z-1 py-5 px-[0.9375rem] rounded-[50px] overflow-clip [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-lg font-bold leading-4.5 text-center whitespace-pre text-nowrap bg-accent text-white shadow-[var(--clr-8)_4px_4px_20px_0px] cursor-pointer" data-component="button" type="submit" value="Send Reset Link" />
                                  </div>
                                </div>
                              </div>
                            </form>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="w-[16.7875rem] flex relative justify-center items-center content-center shrink-0 gap-[0.9375rem] overflow-hidden max-md:w-[230.3px]">
                      <div className="w-[16.7875rem] flex relative flex-col justify-start shrink-0 whitespace-pre text-nowrap max-md:w-[230.3px]">
                        <p className="block text-muted-foreground [font-family:Satoshi,_'Satoshi_Placeholder',_sans-serif] text-sm font-medium leading-[1.25rem] max-md:leading-[1.0625rem] max-md:[font-size:inherit]">
                          <Link className="inline text-accent cursor-pointer hover:underline" data-component="link" href="/signin">
                            Login To Your Account
                          </Link>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </main>
          </div>
          <FramerSection />
        </div>
        <div className="block" id="template-overlay" />
      </div>
    </>
  );
}
