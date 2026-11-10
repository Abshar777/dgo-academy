"use client";
import React, { useState, useEffect, Suspense } from "react";
import Preloader from "./preloader";
import Header from "../global/header";
// import Footer from "../global/footer";
import { Toaster } from "sonner";
import MainFooter from "../global/footer";
import WhatsappButton from "./whatsapp";
import SidebarCTABox from "../global/cta";
import RevealAnimations from "./revealAnimations";

const Indexlayout = ({ children }: { children: React.ReactNode }) => {

  return (
    <>
      {/* <WhatsappButton /> */}
        <Toaster position="bottom-right" richColors />
      <RevealAnimations />
      <Preloader />
      <Header />
        <Suspense fallback={<div></div>}>{children}</Suspense>
     
      <MainFooter />
    </>
  );
};

export default Indexlayout;
