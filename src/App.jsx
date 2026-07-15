import React from "react";
import { Canvas } from "@react-three/fiber";
import "./style.css";
import { Environment, OrbitControls, ScrollControls } from "@react-three/drei";
import MacContainer from "./MacContainer";

const App = () => {
  return (
    <div className="w-full  h-screen ">
      <div className="navbar line pt-10 pb-3 flex gap-5 py-10 absolute top-0 left-1/2 -translate-x-1/2">
        {[
          "iPhone",
          "iPad",
          "services",
          "ios",
          "mac",
          "products",
          "iPhone",
          "iPad",
          "services",
          "ios",
          "mac",
          "products",
        ].map((e, index) => (
          <a
            key={index}
            href=""
            className="text-white font-[400] text-md capitalize"
          >
            {e}
          </a>
        ))}
      </div>
      <div className="absolute flex flex-col items-center text-white top-40 left-1/2 -translate-x-1/2">
        <h3 className="masked text-7xl tracking-tighter font-[700]">
          macbook pro.
        </h3>
        <h5>Oh so pro !</h5>



      </div>
      <Canvas camera={{ fov: 12, position: [0, -10, 220] }}>
        <OrbitControls />
        <Environment
          files={["/small_studio.hdr"]} />
        <ScrollControls pages={3}>
          <MacContainer />
        </ScrollControls>
      </Canvas>
    </div>
  );


}

export default App