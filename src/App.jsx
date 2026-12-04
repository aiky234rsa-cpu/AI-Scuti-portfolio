import Navbar from "./components/Navbar.jsx";
import TypeWriter from "./components/Typewriter.jsx";
import SlideUp from "./components/SlideUp.jsx";
import SlideLeft from "./components/SlideLeft.jsx";
import SlideRight from "./components/SlideRight.jsx";
import ModelViewer from "./components/ModelViewer.jsx";
import Footer from "./components/Footer.jsx";

import autono from "./assets/vis/auton-img.jpg";
import exquis from "./assets/vis/exquis-img.jpg";
import void_merch from "./assets/vis/void-merch-img.jpg";
import pixelvault from "./assets/vis/pixelvault.jpg";
import twf from "./assets/vis/twf.png";

import "./App.css";

function App() {
  document.title = "Aiky's Portfolio";

  return (
    <>
      <Navbar />
      <main>
        <section className="black-bg py-5">
          <div className="container">
            <div className="row g-1">
              <div className="col-md-6">
                <SlideLeft>
                  <h6 className="a-white"><span className="a-blue"><i className="bi bi-dot"></i></span> FREELALANCE WEB DEVELOPER</h6>
                  <h1 className="a-white my-3">Turning ideas into <span className="a-blue">digital</span> experiences.</h1>
                </SlideLeft>
                <TypeWriter text="I build modern, responsive and interactive websites with a focus on frontend development and functional backend solutions." as="p" className="a-grey" />
                <SlideUp>
                  <a href="#work"><button className="w-100 a-btn mb-2">EXPLORE MY WORK <i className="bi bi-arrow-up-right"></i></button></a>
                  <a href="#contact" className="a-link">LET'S WORK TOGETHER <i className="bi bi-arrow-right"></i></a>
                </SlideUp>
              </div>
              <div className="col-md-6">
                <ModelViewer url="/blue_torus.glb" w="100%" h="100%" />
              </div>
            </div>
            <hr className="my-3 a-white" />
            <div className="d-flex justify-content-between">
              <SlideLeft>
                <p className="a-grey">INDEPENDENT DEVELOPER · 2026</p>
              </SlideLeft>
              <SlideRight>
                <p className="a-grey">SCROLL TO EXPLORE <i className="bi bi-arrow-down"></i></p>
              </SlideRight>
            </div>
          </div>
        </section>
        <section className="py-5" id="work">
          <div className="container">
            <SlideLeft>
              <h6 className="a-blue">/SELECTED WORK</h6>
            </SlideLeft>
            <SlideUp>
              <h1 className="a-black">A selection of things I built.</h1>
            </SlideUp>
            <TypeWriter text="From business websites to interactive e-commerce platforms, here's a look at some of my work." as="p" className="a-grey-d" />
            <div className="my-5">
              <SlideLeft>
                <h5 className="a-black">01 / AUTONOMOUS CAR WEBSITE</h5>
              </SlideLeft>
              <div className="img-container mb-1">
                <img src={autono} alt="autono" />
              </div>
              <SlideLeft>
                <h4 className="a-black">Autono</h4>
              </SlideLeft>
              <TypeWriter text="A responsive website designed to showcase an automotive company." as="p" className="a-grey-d my-2" />
              <div className="d-flex flex-wrap gap-2">
                <p className="a-tag">HTML</p>
                <p className="a-tag">CSS</p>
              </div>
              <div className="d-flex justify-content-between">
                <SlideLeft>
                  <a href="https://autonomobile-seven.vercel.app/" className="a-link-inv" target="_blank" rel="noopener noreferrer">PREVIEW <i className="bi bi-arrow-up-right"></i></a>
                </SlideLeft>
                <SlideRight>
                  <a href="https://github.com/aiky234rsa-cpu/Autono.git" className="a-link-b" target="_blank" rel="noopener noreferrer">GitHub <i className="bi bi-arrow-up-right"></i></a>
                </SlideRight>
              </div>
            </div>
            <div className="my-5">
              <SlideLeft>
                <h5 className="a-black">02 / RESTAURANT WEBSITE</h5>
              </SlideLeft>
              <div className="img-container mb-1">
                <img src={exquis} alt="autono" />
              </div>
              <SlideLeft>
                <h4 className="a-black">Exquis</h4>
              </SlideLeft>
              <TypeWriter text="A restaurant website built with reusable React components and interactive interfaces." as="p" className="a-grey-d my-2" />
              <div className="d-flex flex-wrap gap-2">
                <p className="a-tag">React</p>
                <p className="a-tag">JavaScript</p>
              </div>
              <div className="d-flex justify-content-between">
                <SlideLeft>
                  <a href="https://exquis-resto.vercel.app/" className="a-link-inv" target="_blank" rel="noopener noreferrer">PREVIEW <i className="bi bi-arrow-up-right"></i></a>
                </SlideLeft>
                <SlideRight>
                  <a href="https://github.com/aiky234rsa-cpu/Exquis.git" className="a-link-b" target="_blank" rel="noopener noreferrer">GitHub <i className="bi bi-arrow-up-right"></i></a>
                </SlideRight>
              </div>
            </div>
            <div className="my-5">
              <SlideLeft>
                <h5 className="a-black">03 / E-COMMERCE</h5>
              </SlideLeft>
              <div className="img-container mb-1">
                <img src={void_merch} alt="autono" />
              </div>
              <SlideLeft>
                <h4 className="a-black">VOID Merch</h4>
              </SlideLeft>
              <TypeWriter text="A streetwear e-commerce platform with product browsing, authentification and shopping functionality." as="p" className="a-grey-d my-2" />
              <div className="d-flex flex-wrap gap-2">
                <p className="a-tag">React</p>
                <p className="a-tag">JavaScript</p>
                <p className="a-tag">PHP</p>
                <p className="a-tag">MySQL</p>
              </div>
              <div className="d-flex justify-content-between">
                <SlideLeft>
                  <a href="https://drive.google.com/file/d/1Vj6y6sqqy6dlRTfOgym88dL2UbWuXiTH/view?usp=sharing" className="a-link-inv" target="_blank" rel="noopener noreferrer">PREVIEW <i className="bi bi-arrow-up-right"></i></a>
                </SlideLeft>
                <SlideRight>
                  <a href="https://github.com/aiky234rsa-cpu/VOIDMerch.git" className="a-link-b" target="_blank" rel="noopener noreferrer">GitHub <i className="bi bi-arrow-up-right"></i></a>
                </SlideRight>
              </div>
            </div>
            <div className="my-5">
              <SlideLeft>
                <h5 className="a-black">04 / DIGITAL MARKETPLACE</h5>
              </SlideLeft>
              <div className="img-container mb-1">
                <img src={pixelvault} alt="autono" />
              </div>
              <SlideLeft>
                <h4 className="a-black">PixelVault</h4>
              </SlideLeft>
              <TypeWriter text="A digital marketplace for 3D assets and creative ressources,featuring interactive Three.js previews." as="p" className="a-grey-d my-2" />
              <div className="d-flex flex-wrap gap-2">
                <p className="a-tag">React</p>
                <p className="a-tag">JavaScript</p>
                <p className="a-tag">PHP</p>
                <p className="a-tag">MySQL</p>
                <p className="a-tag">Three.js</p>
              </div>
              <div className="d-flex justify-content-between">
                <SlideLeft>
                  <a href="https://drive.google.com/file/d/1smQ6I-9lURQEKUt9olR5pLQ7b4MWRdkD/view?usp=sharing" className="a-link-inv" target="_blank" rel="noopener noreferrer">PREVIEW <i className="bi bi-arrow-up-right"></i></a>
                </SlideLeft>
                <SlideRight>
                  <a href="https://github.com/aiky234rsa-cpu/PixelVault.git" className="a-link-b" target="_blank" rel="noopener noreferrer">GitHub <i className="bi bi-arrow-up-right"></i></a>
                </SlideRight>
              </div>
            </div>
            <div className="my-5">
              <SlideLeft>
                <h5 className="a-black">05 / ROBLOX HORROR GAME</h5>
              </SlideLeft>
              <div className="img-container mb-1">
                <img src={twf} alt="autono" />
              </div>
              <SlideLeft>
                <h4 className="a-black">The Whistling Forest</h4>
              </SlideLeft>
              <TypeWriter text="A Roblox horror puzzle game based on sound (definitely not a web project but might be worth showcasing)." as="p" className="a-grey-d my-2" />
              <div className="d-flex flex-wrap gap-2">
                <p className="a-tag">Roblox</p>
                <p className="a-tag">Luau</p>
              </div>
              <div className="d-flex justify-content-between">
                <SlideLeft>
                  <a href="#" className="a-link-inv" target="_blank" rel="noopener noreferrer">PREVIEW <i className="bi bi-arrow-up-right"></i></a>
                </SlideLeft>
                <SlideRight>
                  <a href="https://www.roblox.com/games/80574764099820/The-Whistling-Forest" className="a-link-b" target="_blank" rel="noopener noreferrer">Roblox <i className="bi bi-arrow-up-right"></i></a>
                </SlideRight>
              </div>
            </div>
          </div>
        </section>
        <section className="black-bg py-5">
          <div className="container">
            <div className="text-center">
              <SlideUp>
                <h1 className="a-white">Technical <span className="a-blue">Skills</span></h1>
              </SlideUp>
              <hr className="mx-auto w-25 a-blue my-3" />
              <TypeWriter text="I've gained proficiency in various technologies throughout my carreer. Here are the key tools I use to build exceptional products." as="p" className="a-grey w-50 mx-auto" />
            </div>
            <SlideLeft>
              <div className="b-box p-3 my-3">
                <h4 className="a-white">01 - Frontend</h4>
                <div className="d-flex flex-wrap gap-3">
                  <p className="a-tag mb-0">HTML</p>
                  <p className="a-tag mb-0">CSS</p>
                  <p className="a-tag mb-0">JavaScript</p>
                  <p className="a-tag mb-0">Bootstrap</p>
                  <p className="a-tag mb-0">React</p>
                  <p className="a-tag mb-0">Three.js</p>
                </div>
              </div>
            </SlideLeft>
            <SlideRight>
              <div className="b-box p-3 my-3">
                <h4 className="a-white">02 - Backend &  Databases</h4>
                <div className="d-flex flex-wrap gap-3">
                  <p className="a-tag mb-0">PHP</p>
                  <p className="a-tag mb-0">MySQL</p>
                </div>
              </div>
            </SlideRight>
            <SlideLeft>
              <div className="b-box p-3 my-3">
                <h4 className="a-white">03 - Development Tools</h4>
                <div className="d-flex flex-wrap gap-3">
                  <p className="a-tag mb-0">Git</p>
                  <p className="a-tag mb-0">GitHub</p>
                  <p className="a-tag mb-0">VS Code</p>
                  <p className="a-tag mb-0">Roblox Studio</p>
                  <p className="a-tag mb-0">Vercel</p>
                  <p className="a-tag mb-0">Infinity Free</p>
                </div>
              </div>
            </SlideLeft>
            <SlideRight>
              <div className="b-box p-3 my-3">
                <h4 className="a-white">04 - Other</h4>
                <div className="d-flex flex-wrap gap-3">
                  <p className="a-tag mb-0">C</p>
                  <p className="a-tag mb-0">Lua / Luau</p>
                </div>
              </div>
            </SlideRight>
          </div>
        </section>
        <section className="py-5" id="about">
          <div className="container">
            <SlideLeft>
              <h6 className="a-blue">/ABOUT ME</h6>
            </SlideLeft>
            <SlideUp>
              <h1 className="a-black">A developer focused on building things that <span className="a-blue">work</span>.</h1>
            </SlideUp>
            <div className="row g-2 mt-5 d-flex align-items-center">
              <div className="col-md-6">
                <p className="a-grey-d">Hi I'm Aiky, an independent web developer focused on creating modern, responsive and functional web experiences.</p>
                <p className="a-grey-d">
                  My main area of expertise is frontend development, where I enjoy transforming ideas into clean and interactive interfaces.
                  I also work with backend technologies to implement features such as authentification, database operations and file management.
                </p>
                <p className="a-grey-d">
                  Beyond web development, I have experience exploring 3D modeling and game development, which has helped me develop an interest in interactive digital experiences.
                </p>
              </div>
              <div className="col-md-6">
                <img src="/ailogo.svg" alt="logo" className="w-100" />
              </div>
            </div>
          </div>
        </section>
        <section className="black-bg py-5" id="contact">
          <div className="container">
            <div className="row g-1">
              <div className="col-md-6">
                <SlideLeft>
                  <h6 className="a-blue">/CONTACT</h6>
                </SlideLeft>
                <SlideUp>
                  <h1 className="a-white">Have a <span className="a-blue">project</span> in mind? Let's <span className="a-blue">build</span> it.</h1>
                </SlideUp>
                <TypeWriter text="Whether you need a business website, an e-commerce platform or a custom web experience, I'd love to hear about your idea." as="p" className="a-grey" />
                <SlideLeft>
                  <h6 className="a-white">Contact:</h6>
                </SlideLeft>
                <SlideUp>
                  <div className="b-box p-3">
                    <div className="d-flex justify-content-between align-items-center">
                      <h5 className="a-white mb-0"><span className="a-blue"><i className="bi bi-envelope"></i></span> Email</h5>
                      <p className="a-white mb-0">aiscuti@outlook.com</p>
                    </div>
                    <hr className="my-3 a-white" />
                    <div className="d-flex justify-content-between align-items-center">
                      <h5 className="a-white mb-0"><span className="a-blue"><i className="bi bi-github"></i></span> GitHub</h5>
                      <a href="https://github.com/aiky234rsa-cpu" className="a-link mb-0" target="_blank" rel="noopener noreferrer">Profile <i className="bi bi-arrow-up-right"></i></a>
                    </div>
                    <hr className="my-3 a-white" />
                    <div className="d-flex justify-content-between align-items-center">
                      <h5 className="a-white mb-0"><span className="a-blue"><i className="bi bi-discord"></i></span> Discord</h5>
                      <p className="a-white mb-0">aiky12rsa</p>
                    </div>
                    <hr className="my-3 a-white" />
                    <div className="d-flex justify-content-between align-items-center">
                      <h5 className="a-white mb-0"><span className="a-blue"><i className="bi bi-suitcase-lg"></i></span> Fiverr</h5>
                      <a href="https://www.fiverr.com/ai_scuti?public_mode=true" className="a-link mb-0" target="_blank" rel="noopener noreferrer">Hire me <i className="bi bi-arrow-up-right"></i></a>
                    </div>
                    <hr className="my-3 a-white" />
                    <div className="d-flex justify-content-between align-items-center">
                      <h5 className="a-white mb-0"><span className="a-blue"><i className="bi bi-linkedin"></i></span> LinkedIn</h5>
                      <a href="https://www.linkedin.com/in/aiky-avisoa-rasoamanana-022b71452" className="a-link mb-0" target="_blank" rel="noopener noreferrer">See profile <i className="bi bi-arrow-up-right"></i></a>
                    </div>
                  </div>
                </SlideUp>
              </div>
              <div className="col-md-6">
                <ModelViewer url="/contact.glb" w="100%" h="100%" />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

export default App