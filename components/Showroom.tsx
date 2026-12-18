"use client";

import { useState } from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import Intro from "./Intro";
import Collection from "./Collection";
import VehicleDetail from "./VehicleDetail";
import Gallery from "./Gallery";
import About from "./About";
import Contact from "./Contact";
import Footer from "./Footer";
import { vehicles } from "@/lib/vehicles";
import { scrollToId } from "@/lib/site";

export default function Showroom() {
  const [activeId, setActiveId] = useState(vehicles[0].id);
  const [inquiryId, setInquiryId] = useState("");

  const active = vehicles.find((v) => v.id === activeId) ?? vehicles[0];

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <Collection
          activeId={activeId}
          onOpen={(id) => {
            setActiveId(id);
            setTimeout(() => scrollToId("detail"), 50);
          }}
        />
        <VehicleDetail
          vehicle={active}
          onSelect={setActiveId}
          onInquire={(id) => {
            setInquiryId(id);
            scrollToId("kontak");
          }}
        />
        <Gallery />
        <About />
        <Contact vehicleId={inquiryId} onVehicleChange={setInquiryId} />
      </main>
      <Footer />
    </>
  );
}
