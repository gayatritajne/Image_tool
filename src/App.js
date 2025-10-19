// src/App.jsx
import React, { useRef, useState } from "react";
import html2canvas from "html2canvas";
import Toolbar from "./components/Toolbar";

function App() {
  // 1. Create a ref for the element to be captured
  const viewportRef = useRef(null);
  const [downloadLink, setDownloadLink] = useState(null);

  // Define the default filename for the prompt
  const defaultFilename = `key-image-${new Date().toISOString().slice(0, 10)}`;

  // Define the capture and download function
  const handleCaptureKeyImage = async () => {
    if (!viewportRef.current) {
      console.error("Viewport element not found for capture.");
      return;
    }

    try {
      // 1. Capture the viewport content using html2canvas
      const canvas = await html2canvas(viewportRef.current, {
        logging: false, 
        allowTaint: true,
        useCORS: true,
      });

      // Convert the canvas to a data URL (PNG format)
      const image = canvas.toDataURL('image/png');
      
      // 2. Prompt the user for a filename
      const filenameInput = prompt("Enter a filename for the Key Image:", defaultFilename);

      // Check if the user cancelled the prompt or entered an empty name
      if (filenameInput === null || filenameInput.trim() === '') {
          alert("Key Image capture cancelled or filename was empty.");
          return;
      }
      
      // 3. Create a temporary link element to trigger the download
      const link = document.createElement('a');
      link.href = image;
      // Use the user-provided filename, ensuring it ends with .png
      link.download = `${filenameInput.trim().replace(/\.png$/i, '')}.png`;

      // 4. Programmatically click the link to start the automatic download
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      console.log(`Key Image saved as: ${link.download}`);

    } catch (error) {
      console.error("Error capturing or downloading image:", error);
      alert("Failed to capture Key Image.");
    }
  };

  return (
    <div className="App">
      {/*  Pass the capture function to the Toolbar */}
      <Toolbar onCaptureKeyImage={handleCaptureKeyImage} />
      {/* 4. Attach the ref to the element you want to capture */}
      <div ref={viewportRef}>
        <h2>Main Viewport Content</h2>
        <p>This is the area that will be captured by the "Key Image" tool.</p>
      </div>
      {/* Optional: Display the captured image if needed */}
        {/* {downloadLink && (
          <div style={{ margin: '20px', border: '1px solid #ccc' }}>
            <h3>Captured Image Preview (for reference)</h3>
            <img src={downloadLink} alt="Captured Key Image" style={{ maxWidth: '100%' }} />
          </div>
        )} */}
    </div>
  );
}

export default App;
