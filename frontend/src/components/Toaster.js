import React from "react";
import { Toaster as SonnerToaster } from "sonner";

const Toaster = () => {
  return (
    <SonnerToaster 
      theme="dark"
      position="top-right"
      toastOptions={{
        style: {
          background: '#1e293b',
          border: '1px solid #374151',
          color: '#f8fafc',
        },
      }}
    />
  );
};

export default Toaster;