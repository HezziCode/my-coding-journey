"use client";
import Link from "next/link";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

export default function Offer() {
  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-black text-white text-xs sm:text-sm font-medium flex justify-between sm:justify-center items-center px-6 py-1">
        <div className="flex items-center space-x-2 sm:space-x-3 sm:max-w-full max-w-xs mx-auto">
          <span className="truncate"> {/* Truncate text to avoid overflow on small screens */}
            Winter Sale For All Swim Suits And Free Express Delivery - OFF 50% 
          </span>
          <Link className="font-semibold underline pl-3" href={"/"}>
            Shop Now
          </Link>
        </div>

        {/* Language Toggle Navigation Menu */}
        <NavigationMenu className="bg-black sm:w-auto w-full">
          <NavigationMenuList className="flex sm:flex-row flex-col items-center sm:space-x-4 space-y-2 sm:space-y-0">
            <NavigationMenuItem className="bg-black">
              <NavigationMenuTrigger className="text-white bg-black">
                {/* Display English initially */}
                <span id="language-toggle">English</span>
              </NavigationMenuTrigger>
              <NavigationMenuContent className="bg-black">
                <ul className="p-4 space-y-2">
                  <li>
                    <Link href="/english">
                      <NavigationMenuLink
                        className="text-white"
                        onClick={(e) => {
                          e.preventDefault();
                          const languageText = document.getElementById("language-toggle");
                          if (languageText) {
                            if (languageText.innerText === "English") {
                              languageText.innerText = "Urdu";
                            } else if (languageText.innerText === "Urdu") {
                              languageText.innerText = "Russian"; 
                            } else if (languageText.innerText === "Russian") {
                              languageText.innerText = "French"; 
                            } else {
                              languageText.innerText = "English"; 
                            }
                          }
                        }}
                      >
                        Urdu
                      </NavigationMenuLink>
                    </Link>
                  </li>
                  <li>
                    <Link href="/russian">
                      <NavigationMenuLink
                        className="text-white"
                        onClick={(e) => {
                          e.preventDefault();
                          const languageText = document.getElementById("language-toggle");
                          if (languageText) {
                            languageText.innerText = "Russian"; 
                          }
                        }}
                      >
                        Russian
                      </NavigationMenuLink>
                    </Link>
                  </li>
                  <li>
                    <Link href="/french">
                      <NavigationMenuLink
                        className="text-white"
                        onClick={(e) => {
                          e.preventDefault();
                          const languageText = document.getElementById("language-toggle");
                          if (languageText) {
                            languageText.innerText = "French"; 
                          }
                        }}
                      >
                        French
                      </NavigationMenuLink>
                    </Link>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>


     
    </>
  );
}
