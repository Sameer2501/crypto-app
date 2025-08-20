import React from "react";
import { ClipLoader } from "react-spinners";

const Loader = () => {
  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
      <ClipLoader color="#36d7b7" size={80} />
    </div>
  );
};

export default Loader;
