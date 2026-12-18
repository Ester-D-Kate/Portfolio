import { About } from "@/components/sections/about";
import { Capabilities } from "@/components/sections/capabilities";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { Journey } from "@/components/sections/journey";
import { Projects } from "@/components/sections/projects";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";

function BranchShadow() {
  return (
    <svg className="bough" aria-hidden="true" viewBox="0 0 440 560" fill="#683311">
      <defs>
        <path id="shadow-leaf" d="M0 0Q12-44 96-40Q70-7 0 0"/>
        <g id="shadow-sprig">
          <path d="M0 0Q85-18 188-2Q87-13 0 4"/>
          <use href="#shadow-leaf" transform="translate(18 -2) rotate(-14)"/>
          <use href="#shadow-leaf" transform="translate(48 -5) rotate(50)"/>
          <use href="#shadow-leaf" transform="translate(92 -6) rotate(-6) scale(.86)"/>
          <use href="#shadow-leaf" transform="translate(119 -5) rotate(44) scale(.8)"/>
          <use href="#shadow-leaf" transform="translate(155 -3) rotate(19) scale(.87)"/>
        </g>
      </defs>
      <path d="M-24 32Q49 174 267 194Q91 199-24 82"/>
      <use href="#shadow-sprig" transform="translate(-56 23) rotate(9) scale(1.15)"/>
      <use href="#shadow-sprig" transform="translate(-66 148) rotate(45) scale(1.42)"/>
      <use href="#shadow-sprig" transform="translate(58 138) rotate(47) scale(1.12)"/>
      <use href="#shadow-sprig" transform="translate(132 173) rotate(10) scale(1.05)"/>
      <use href="#shadow-sprig" transform="translate(-85 236) rotate(63) scale(1.32)"/>
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <a className="fixed left-4 top-4 z-[100] -translate-y-20 rounded-full bg-espresso px-4 py-2 text-xs font-bold text-paper-light transition focus:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mocha" href="#main">
        Skip to content
      </a>
      <BranchShadow />
      <div className="grain" aria-hidden="true" />

      <SiteHeader />

      <main id="main">
        <Hero />
        <About />
        <Projects />
        <Capabilities />
        <Journey />
        <Contact />
      </main>

      <SiteFooter />
    </>
  );
}
