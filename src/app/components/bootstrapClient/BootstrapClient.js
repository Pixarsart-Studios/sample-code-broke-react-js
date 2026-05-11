"use client";
import React, { useEffect } from "react";

const BootstrapClient = () => {
  useEffect(() => {
    import("bootstrap/dist/js/bootstrap");
  }, []);
};

export default BootstrapClient;
