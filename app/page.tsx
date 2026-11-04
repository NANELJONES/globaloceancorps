"use client"
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import UNDirective from "./components/UNDirective";
import MissionVision from "./components/MissionVision";
import WhatWeDo from "./components/WhatWeDo";
import Subsidiaries from "./components/Subsidiaries";
import Team from "./components/Team";
import Newcontact from "./components/Newcontact";
import AffiliatedActions from "./components/AffiliatedActions";

export default function Home() {
  return (
    <>
      <Navbar />
      <div id="top" className="flex max-w-[1600px] gap-12 md:gap-[4em] flex-col mx-auto h-full min-h-screen text-white p-8 md:p-12 lg:p-16 pt-4 md:pt-6 lg:pt-8">
        <Header />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <UNDirective />
          <div className="flex flex-col gap-12">
            <section id="mission">
              <MissionVision />
            </section>
            <section id="what-we-do">
              <WhatWeDo />
            </section>
          </div>
        </div>
        <AffiliatedActions />
        <section id="initiatives">
          <Subsidiaries />
        </section>
        <section id="team">
          <Team />
        </section>
        <section id="contact">
          <Newcontact />
        </section>
      </div>
    </>
  );
}
