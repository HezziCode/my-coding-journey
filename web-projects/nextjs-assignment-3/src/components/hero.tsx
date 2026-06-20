/* eslint-disable react/no-unescaped-entities */
"use client";

import Image from "next/image";
import { useSpring, animated, config } from "@react-spring/web";
import { useState, useEffect } from "react";
import image from "../../public/image.jpg";
import logos from "../../public/logos.png";
import Button from "./button";

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const fadeIn = useSpring({
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? "translateY(0)" : "translateY(50px)",
    config: config.molasses,
  });

  const imageAnimation = useSpring({
    transform: isVisible ? "scale(1) rotate(0deg)" : "scale(0.8) rotate(-10deg)",
    config: config.wobbly,
  });

  const logoAnimation = useSpring({
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? "translateY(0)" : "translateY(30px)",
    delay: 600,
    config: config.molasses,
  });

  return (
    <main className="px-4 sm:px-6 lg:px-8 py-16 lg:py-24 relative overflow-hidden bg-gradient-to-b from-black to-gray-900">
      <div className="flex flex-col items-center">
        <div className="flex flex-col lg:flex-row items-center justify-between w-full max-w-screen-xl mx-auto">
          <animated.div
            style={fadeIn}
            className="flex flex-col items-center lg:items-start text-center lg:text-left mb-12 lg:mb-0 lg:pr-4 w-full lg:max-w-xl"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 px-4 lg:px-0 leading-tight">
              Hi, I'm{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-blue-500">
                Muhammad Huzaifa
              </span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-8 px-4 lg:px-0 leading-relaxed">
              A passionate Front-end web developer with 2 months of experience. I specialize in crafting beautiful and
              functional websites using cutting-edge technologies.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <Button
                title="Download CV"
                href="/MY-C.V.pdf"
                className="custom-class px-8 py-3 text-lg font-semibold rounded-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 transition-all duration-300 transform hover:scale-105 text-white"
              />
              <Button
                title="View Projects"
                href="#projects"
                className="custom-class px-8 py-3 text-lg font-semibold rounded-full bg-transparent border-2 border-green-500 text-green-500 hover:bg-green-500 hover:text-white transition-all duration-300 transform hover:scale-105"
              />
            </div>
          </animated.div>
          <animated.div style={imageAnimation} className="flex justify-center lg:justify-end mb-8 lg:mb-0">
            <div className="relative">
              <Image
                src={image || "/placeholder.svg"}
                alt="Portfolio Photo"
                width={300}
                height={300}
                className="rounded-full w-full max-w-[250px] sm:max-w-[300px] lg:max-w-[350px] h-auto shadow-lg"
              />
              {/* Removed the color overlay animation from the image */}
            </div>
          </animated.div>
        </div>
        {/* Bottom logos */}
        <animated.div style={logoAnimation} className="w-full mt-16 lg:mt-24">
          <div className="flex justify-center">
            <Image
              src={logos || "/placeholder.svg"}
              alt="Technology Logos"
              width={1400}
              height={100}
              className="h-auto w-full max-w-[280px] sm:max-w-[500px] md:max-w-[700px] lg:max-w-[1000px] xl:max-w-[1400px] opacity-80 hover:opacity-100 transition-opacity duration-300"
            />
          </div>
        </animated.div>
      </div>
    </main>
  );
}
