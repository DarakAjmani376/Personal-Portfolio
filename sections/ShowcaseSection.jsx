import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react"; // optional icon

gsap.registerPlugin(ScrollTrigger);

const AppShowcase = () => {
  const sectionRef = useRef(null);
  const rydeRef = useRef(null);
  const libraryRef = useRef(null);
  const ycDirectoryRef = useRef(null);

  const buttonsRef = useRef([]); // store all buttons

  useGSAP(() => {
    // Fade-in for section
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.5 }
    );

    // Projects animation
    const cards = [rydeRef.current, libraryRef.current, ycDirectoryRef.current];
    cards.forEach((card, index) => {
      gsap.fromTo(
        card,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: 0.2 * (index + 1),
          scrollTrigger: {
            trigger: card,
            start: "top bottom-=100",
          },
        }
      );
    });

    // Animate each button smoothly
    buttonsRef.current.forEach((btn, index) => {
      gsap.fromTo(
        btn,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          delay: 0.3 * (index + 1),
          scrollTrigger: {
            trigger: btn,
            start: "top bottom-=100",
          },
        }
      );
    });
  }, []);

  return (
    <div id="work" ref={sectionRef} className="app-showcase">
      <div className="w-full">
        <div className="showcaselayout">
          {/* Project 1 */}
          <div ref={rydeRef} className="first-project-wrapper">
            <div className="image-wrapper">
              <img src="/images/project1.png" alt="Ryde App Interface" />
            </div>
            <div className="text-content">
              <h2>
                On-Demand Rides Made Simple with a Powerful, User-Friendly App
                called Ryde
              </h2>
              <p className="text-white-50 md:text-xl">
                An app built with React Native, Expo, & TailwindCSS for a fast,
                user-friendly experience.
              </p>
            </div>
            {/* Button */}
            <div className="mt-4">
              <a
                href="https://your-project-link.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group md:w-72 md:h-14 w-56 h-12 
             flex items-center justify-center gap-2 rounded-xl
             bg-gradient-to-r from-indigo-500 to-purple-600 
             text-white font-semibold text-lg shadow-lg 
             transition-all duration-300 hover:scale-105"
              >
                <span>See Live Website</span>
                <ArrowRight
                  className="w-5 h-5 transform translate-x-[-8px] opacity-0 
                         transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100"
                />
              </a>
            </div>
          </div>

          {/* Project 2 */}
          <div className="project-list-wrapper overflow-hidden">
            <div className="project" ref={libraryRef}>
              <div className="image-wrapper bg-[#FFEFDB]">
                <img
                  src="/images/project2.png"
                  alt="Library Management Platform"
                />
              </div>
              <h2>The Library Management Platform</h2>

              {/* Button */}
              <div className="mt-4 ml-2">
                <a
                  href="https://your-project-link.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group md:w-72 md:h-14 w-56 h-12 
             flex items-center justify-center gap-2 rounded-xl
             bg-gradient-to-r from-indigo-500 to-purple-600 
             text-white font-semibold text-lg shadow-lg 
             transition-all duration-300 hover:scale-105"
                >
                  <span>See Live Website</span>
                  <ArrowRight
                    className="w-5 h-5 transform translate-x-[-8px] opacity-0 
                         transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100"
                  />
                </a>
              </div>
            </div>

            {/* Project 3 */}
            <div className="project" ref={ycDirectoryRef}>
              <div className="image-wrapper bg-[#FFE7EB]">
                <img src="/images/project3.png" alt="YC Directory App" />
              </div>
              <h2>YC Directory - A Startup Showcase App</h2>

              {/* Button */}
              <div className="mt-4 ml-2">
                <a
                  href="https://your-project-link.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group md:w-72 md:h-14 w-56 h-12 
             flex items-center justify-center gap-2 rounded-xl
             bg-gradient-to-r from-indigo-500 to-purple-600 
             text-white font-semibold text-lg shadow-lg 
             transition-all duration-300 hover:scale-105"
                >
                  <span>See Live Website</span>
                  <ArrowRight
                    className="w-5 h-5 transform translate-x-[-8px] opacity-0 
                         transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppShowcase;
