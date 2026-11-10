"use client";
import React, { useEffect, useState } from "react";
import Head from "next/head";
import Script from "next/script";

const Heade = () => {
 useEffect(() => {
    const loadStyles = async () => {
      const styles = await Promise.all([
        fetch("/css/bootstrap.min.css").then((res) => res.text()),
        fetch("/css/slicknav.min.css").then((res) => res.text()),

       
        fetch("/css/animate.css").then((res) => res.text()),
        fetch("/css/magnific-popup.css").then((res) => res.text()),
        fetch("/css/mousecursor.css").then((res) => res.text()),
        // fetch("/css/custom.css").then((res) => res.text()),
      ]);
      const styleElements = styles.map((style) => {
        const element = document.createElement("style");
        element.textContent = style;
        return element;
      });
      document.head.append(...styleElements);
    };
    loadStyles();
  }, []);

  // useEffect(() => {
  //   setTimeout(() => {
  //     const link = document.createElement("link");
  //     link.rel = "stylesheet";
  //     link.href = "/css/all.min.css";
  //     link.media = "print"; // avoids blocking
  //     link.onload = () => { link.media = "all"; };
  //     document.head.appendChild(link);
  //   }, 1000);
  // }, []);

  return (
    <Head >
      {/* Meta */}
      <meta charSet="utf-8" />
      <meta name="p:domain_verify" content="0993d6cf29c0d0c63730891dcd11461f"/>
      <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
      <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0, maximum-scale=1"
      />
      <meta
        name="description"
        content="DGO Academy offers expert-led Forex, Crypto and Market courses with transparent fees and global mentors. Start learning online or offline today."
      />
      <meta
        name="keywords"
        content="DGO Academy, Forex, Crypto, Market, Courses, Online, Offline, Mentors, Transparent Fees, Global Mentors"
      />
      <meta name="author" content="DGO Academy" />

      {/* Page Title */}
      <title>DGO Academy</title>


      {/* Google Fonts */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link
        href="https://fonts.googleapis.com/css2?family=Manrope:wght@200..800&family=Sora:wght@100..800&display=swap"
        rel="stylesheet"
      />

      {/* <link href="/css/custom.css" rel="stylesheet" /> */}
    </Head>
  );
};

export default Heade;
