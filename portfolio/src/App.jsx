import "./index.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { library } from "@fortawesome/fontawesome-svg-core";
import {
  faFacebook,
  faGithub,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";

/* import all the icons in Free Solid, Free Regular, and Brands styles */
import { fas } from "@fortawesome/free-solid-svg-icons";
import { far } from "@fortawesome/free-regular-svg-icons";
import { fab } from "@fortawesome/free-brands-svg-icons";

library.add(fas, far, fab);
function App() {
  return (
    <div className="flex flex-col md:flex-row  gap-8 md:gap-0 w-screen h-full">
      {/*sidebar */}
      <aside className="flex flex-col items-center bg-slate-700 text-white   md:w-70 w-screen p-2">
        {/*profile image */}
        <div>
          <img
            src="profile-pic.png"
            alt="Batong's profile image"
            className="w-48 h-48 rounded-full border-4 border-gray-200 object-cover"
          />
        </div>
        <div>
          <h2 className="text-white text-xl">Batong Gevaise</h2>
        </div>
        <hr className="text-white w-full mt-2 mb-2" />

        {/*description section */}
        <div className="w-full leading-loose flex flex-col items-center">
          <div className="flex flex-col w-full">
            <h2>
              <FontAwesomeIcon icon="fa-briefcase" /> Computer Science Student
            </h2>
            <h2>
              <FontAwesomeIcon icon="fa-briefcase" /> Web Developer
            </h2>
            <h2>
              <FontAwesomeIcon icon="fa-briefcase" /> Mobile App Developer
            </h2>
          </div>

          <div className="flex flex-col gap-4 mt-4 w-[90vw] md:w-full">
            <div>
              <h2 className="text-left  text-2xl ">Skills</h2>
              <hr className="w-full" />
            </div>
            <div className="flex justify-between w-full leading-relaxed">
              <ul>
                <li>
                  <FontAwesomeIcon icon="fa-tools" /> HTML5
                </li>
                <li>
                  <FontAwesomeIcon icon="fa-tools" /> CSS3
                </li>
                <li>
                  <FontAwesomeIcon icon="fa-tools" /> JavaScript
                </li>
                <li>
                  <FontAwesomeIcon icon="fa-tools" /> React js
                </li>
              </ul>
              <ul>
                <li>
                  <FontAwesomeIcon icon="fa-tools" /> Tailwind CSS
                </li>
                <li>
                  <FontAwesomeIcon icon="fa-tools" /> Node Js
                </li>
                <li>
                  <FontAwesomeIcon icon="fa-tools" /> Express Js
                </li>
                <li>
                  <FontAwesomeIcon icon="fa-tools" /> PostgreSQL
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/*contact section */}
        <div className="leading-loose mt-4 w-[90vw] md:w-full flex flex-col gap-4">
          <div>
            <h2 className="text-2xl">Contact</h2>
            <hr className="w-full text-white" />
          </div>
          <ul>
            <li>
              <FontAwesomeIcon icon="fa-phone" /> +233598778437
            </li>
            <li>
              <FontAwesomeIcon icon="fa-phone" /> +233203790794
            </li>
            <li>
              <FontAwesomeIcon icon="fa-envelope" /> batonggevaise@gmail.com
            </li>
            <li>
              {" "}
              <FontAwesomeIcon icon={faGithub} />{" "}
              <a href="https://github.com/batgev">Github</a>
            </li>
            <li>
              {" "}
              <FontAwesomeIcon icon={faLinkedin} />{" "}
              <a href="https://www.linkein.com/in/gevaise-batong-9549b93a2?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app">
                LinkedIn
              </a>
            </li>
            <li>
              <FontAwesomeIcon icon={faFacebook} />
              <a href="https://www.facebook.com/batong.gevaise.3"> Facebook</a>
            </li>
          </ul>
        </div>
      </aside>

      {/*main content */}
      <main className="md:flex-1 flex flex-col items-center gap-8 md:h-screen md:overflow-y-auto">
        <div className="flex flex-col items-center leading-loose">
          <h2 className="text-3xl">Batong Gevaise</h2>
          <h3 className="text-2xl font-bold text-center text-slate-700">
            Web Developer | Mobile App Developer
          </h3>
        </div>

        {/*profile and projects */}
        <div className="w-[90%] text-slate-700">
          {/*profile */}
          <div className="leading-loose font-semibold">
            <h3 className="font-bold text-xl">Profile</h3>
            <hr />
            <h4 className="text-xl leading-loose font-bold">
              I'm Batong Gevaise, a web developer that builds digital soulutions
              for businesses.
              <br /> I don't just write code, I solve problems. I brigde the gap
              between design and technology, ensuring that every site I build is
              responsive across devices.
              <br />I build fast engaging and ser-focused websites by
              transforming ideas into digital experiences that are both
              beautiful and functional.
            </h4>
            <div className="flex flex-col gap-4 mt-4 mb-4">
              <div>
                <h4 className=" font-bold text-xl">Deliverables</h4>
                <hr />
              </div>
              <ul className="list-disc ml-8  font-bold text-xl">
                <li>Portfolio Websites</li>
                <li>Landing Pages</li>
                <li>Custom Websites</li>
                <li>Responsive Sites</li>
                <li>E-commerce Sites</li>
              </ul>
            </div>
          </div>
          {/*projects */}
          <div className="flex flex-col gap-4 leading-loose">
            <div>
              <h3 className="font-bold text-xl ">Projects</h3>
              <hr />
            </div>
            <h4 className="font-bold text-xl mt-4 mb-4 text-center">
              See below descriptions and live demo's of some selected projects.
            </h4>
            {/*project display */}
            <div className="flex flex-col md:flex-row md:justify-center  gap-8 ">
              {/*first project */}
              <div className="flex flex-col items-center justify-between gap-2 md:gap-8 md:max-w-80 border-2 font-bold border-slate-600 p-2 rounded-md">
                <h4 className=" text-xl">CodeWithMe</h4>
                <img
                  src="codeWithMe.png
                "
                  alt="image of codWithMe landing page"
                  className="w-[80vw] md:w-[80%]"
                />
                <div className="flex flex-col ">
                  <span className="w-full text-left">Description:</span>
                  <span>
                    A fullstack final year project made with React js,
                    tailwindCSS, Node js, Express and PostgreSQL.
                  </span>
                </div>
                <button className=" bg-slate-700 text-white py-2  rounded-md  w-[90%] line-through">
                  Visit
                </button>
              </div>

              {/*second project */}
              <div className="flex flex-col items-center justify-between gap-2 md:gao-8 md:max-w-80 border-2 border-slate-600 p-2 rounded-md font-bold">
                <h4 className=" text-xl">ForgeTech-Africa</h4>
                <img
                  src="logo.png
                "
                  alt="image of codWithMe landing page"
                  className="w-[80vw] md:w-[60%]"
                />
                <div className="flex flex-col ">
                  <span className="w-full text-left">Description:</span>
                  <span>
                    A landing page of a web development company made with React
                    js, tailwindCSS, Node js and Express .
                  </span>
                </div>
                <button className="bg-slate-700 text-white  rounded-md py-2 w-[90%]">
                  <a
                    href="https://forgetech-africa.onrender.com"
                    target="_blank"
                  >
                    Visit
                  </a>
                </button>
              </div>
              {/*third project */}
              <div className="flex flex-col justify-between items-center gap-2 md:max-w-80 font-bold border-2 border-slate-600 p-2 rounded-md">
                <h4 className="text-xl">Hostel Manager</h4>
                <img
                  src="hostel-project.png
                "
                  alt="image of codWithMe landing page"
                  className="w-[80vw] md:w-[80%]"
                />
                <div className="flex flex-col">
                  <span className="w-full text-left">Description:</span>
                  <span>
                    A fullstack hostel management system for home owners made
                    with React js, tailwindCSS, Node js, Express and PostgreSQL.
                  </span>
                </div>
                <button className="bg-slate-700 text-white w-[90%] rounded-md py-2 line-through">
                  Visit
                </button>
              </div>
            </div>
          </div>
        </div>

        {/*footer section */}
        <div className="flex flex-col pt-4 w-[99%] bg-slate-700 text-white">
          <form
            action="https://formspree.io/f/xqadwjky"
            method="POST"
            className="flex flex-col gap-2 items-center w-full md:mt-8"
          >
            <h4>Contact Me</h4>
            <input
              type="text"
              placeholder="Client Name"
              name="name"
              className="pl-2 bg-white text-slate-700 outline-none w-[80vw] py-2 md:w-[26vw]"
            />
            <input
              type="email"
              placeholder="Email"
              name="Client Email"
              className="pl-2 bg-white text-slate-700 outline-none w-[80vw] py-2 md:w-[26vw]"
            />
            <textarea
              placeholder="message"
              name="Client Message"
              className="pl-2 bg-white text-slate-700 outline-none w-[80vw] md:w-[26vw]"
            ></textarea>
            <button
              type="submit"
              className="border-2 border-white px-2 py-2 outline-none mt-4"
            >
              Send Message
            </button>
          </form>
          <div>
            <h3 className="text-center">
              &copy; 2025-2026 Batong Gevaise Azaangvieleh. All rights reserved.
            </h3>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
