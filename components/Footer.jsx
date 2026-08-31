const Footer = () => {
  return (
    <footer className="fixed bottom-0 h-[70vh] w-full bg-neutral-900 text-white">
      <div className="container flex min-h-full flex-col flex-wrap justify-center py-8">
        {/* footer list */}
        <div className="flex flex-col flex-wrap gap-7 sm:gap-14 md:flex-row md:items-center lg:gap-20">
          {/* links */}
          <div>
            {/* link wrapper */}
            <div className="mb-3 flex gap-10 sm:mb-5">
              {/* links */}
              <div className="grid gap-1">
                {["home", "work", "contact"].map((label) => (
                  <a href="#" key={label} className="uppercase hover:underline">
                    {label}
                  </a>
                ))}
              </div>
              {/* links */}
              <div className="grid gap-1">
                {["instagram", "linkedin", "awwwards"].map((label) => (
                  <a href="#" key={label} className="uppercase hover:underline">
                    {label}
                  </a>
                ))}
              </div>
            </div>
            <p className="mb-3 max-w-xs text-sm opacity-80">
              We design and build thoughtful digital experiences focused on
              clarity, performance, and long-term impact.
            </p>
            <p>&copy; Awwwards {new Date().getFullYear()}.</p>
          </div>
          {/* text */}
          <div className="flex-1">
            <h3 className="text-4xl font-medium uppercase md:text-6xl lg:text-7xl xl:text-8xl">
              let’s chat
            </h3>
            <p className="mt-2 max-w-md opacity-80">
              Have a project in mind, a question, or just want to say hello?
              We’re always open to meaningful conversations.
            </p>
            <p>privacy policy</p>
            {/* text wrapper */}
            <div className="mt-4 text-sm">
              <p>
                Email :
                <a href="#" className="hover:underline">
                  {" "}
                  hello@Novak.com
                </a>
              </p>
              <p>Based worldwide · Working remotely</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
