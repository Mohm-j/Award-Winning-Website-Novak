import { companyLogos } from "@/data/data";
import Image from "next/image";
import Marquee from "react-fast-marquee";

const WorkWith = () => {
  return (
    <section className="mb-[70vh] py-20">
      <div className="container">
        <p className="mb-11 text-center text-xl font-medium uppercase">
          worked with some of the best out there
        </p>
        {/* logo wrapper */}
        <div>
          <Marquee autoFill={true}>
            {companyLogos.map((i) => (
              <div key={i.id} className="px-9 lg:px-16">
                <Image
                  src={i.icon}
                  alt="logo"
                  width={140}
                  height={39}
                  className="h-auto w-full"
                />
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
};

export default WorkWith;
