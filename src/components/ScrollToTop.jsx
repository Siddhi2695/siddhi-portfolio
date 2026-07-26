import { useEffect, useState } from "react";


function ScrollProgress() {

  const [scroll, setScroll] = useState(0);



  useEffect(() => {

    const handleScroll = () => {

      const totalHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;


      const progress =
        (window.scrollY / totalHeight) * 100;


      setScroll(progress);

    };



    window.addEventListener(
      "scroll",
      handleScroll
    );


    handleScroll();



    return () => {

      window.removeEventListener(
        "scroll",
        handleScroll
      );

    };


  }, []);




  return (

    <div
      className="
        fixed
        top-0
        left-0
        h-1
        bg-gradient-to-r
        from-[#22D3EE]
        via-[#3B82F6]
        to-[#8B5CF6]
        shadow-[0_0_15px_#8B5CF6]
        z-[9999]
        transition-all
        duration-150
      "
      style={{
        width: `${scroll}%`,
      }}
    ></div>

  );

}


export default ScrollProgress;