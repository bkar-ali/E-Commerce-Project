import React from "react";
import Light from "../../assets/light-m.png";
import Dark from "../../assets/dark-m.png";
import { useState } from "react";
import { useEffect } from "react";

function DarkMode() {
  let [theme, setTheme] = useState(
    localStorage.getItem("theme") ? localStorage.getItem("theme") : "light"
  );

  let ele = document.documentElement;
  useEffect(() => {
    if (theme === "dark") {
      ele.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      ele.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  });

  /*
  ? Better Code Of Use Effect
  * useEffect(() => {
  * ele.classList.toggle("dark", theme === "dark");
  * localStorage.setItem("theme", theme);
  * }, [theme]);
  */

  return (
    <div>
      {/* <img
        src={Light}
        onClick={() => {
          setTheme(theme === "light" ? "dark" : "light");
        }}
        alt=""
        className="w-12 cursor-pointer drop-shadow-[1px_1px_1px_rgba(0,0,0,0.1)] transition-all duration-300 absolute right-0 z-10"
      /> */}
      <img
        src={theme === "light" ? Light : Dark}
        onClick={() => {
          setTheme(theme === "light" ? "dark" : "light");
          /* 
         ? More Simple and Do The Same Jop Of Use Effect
        *   let ele = document.documentElement;
        *   ele.classList.toggle("dark")
              */
        }}
        alt=""
        className="w-12 cursor-pointer drop-shadow-[1px_1px_1px_rgba(0,0,0,0.1)] transition-all duration-300 "
      />
    </div>
  );
}

export default DarkMode;
