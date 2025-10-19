// src/components/Toolbar.jsx
import React, { useEffect, useState } from "react";
import ToolButton from "./ToolButton";
import ToolSection from "./ToolSection";
import {
  MdOutlineCrop,
  MdOutlineZoomIn,
  MdOutlineStraighten,
  MdOutlineCropFree,
} from "react-icons/md";
import { TbZoom } from "react-icons/tb";
import { FaRegStar } from "react-icons/fa";
import { LuPrinter } from "react-icons/lu";
import { RiFile4Line } from "react-icons/ri";
import { LiaSaveSolid } from "react-icons/lia";
import { RxCrossCircled } from "react-icons/rx";
import { MdCalendarViewWeek, MdOutlineGridOn } from "react-icons/md";
import { ImCrop } from "react-icons/im";
import { BsGraphUpArrow, BsBadge3D } from "react-icons/bs";
import { RiFileEditLine } from "react-icons/ri";
import { TbFileSettings } from "react-icons/tb";
import { HiOutlineSquare3Stack3D } from "react-icons/hi2";
import { GiMove } from "react-icons/gi";
import { FaArrowDownWideShort } from "react-icons/fa6";
import { MdMan2, MdOutlineImageNotSupported } from "react-icons/md";
import { IoIosMan, IoIosWoman } from "react-icons/io";
import { HiArrowPath, HiArrowRightEndOnRectangle } from "react-icons/hi2";
import { GoArrowUpLeft } from "react-icons/go";
import { RiGalleryView2 } from "react-icons/ri";
import { TbHexagonLetterO } from "react-icons/tb";
import { VscSettings } from "react-icons/vsc";
import { IoCaretForwardCircle } from "react-icons/io5";
// --- Tool Data Structure ---
const toolbarData = [
  {
    id: "frequently-used",
    title: "Frequently Used",
    tools: [
      { id: "TbZoom", icon: TbZoom, label: "TbZoom" },
      { id: "crop", icon: MdOutlineCrop, label: "Crop" },
      {
        id: "MdOutlineStraighten",
        icon: MdOutlineStraighten,
        label: "MdOutlineStraighten",
      },
      { id: "BsGraphUpArrow", icon: BsGraphUpArrow, label: "BsGraphUpArrow" },
      { id: "RiFileEditLine", icon: RiFileEditLine, label: "RiFileEditLine" },
      { id: "TbFileSettings", icon: TbFileSettings, label: "TbFileSettings" },
      {
        id: "IoCaretForwardCircle",
        icon: IoCaretForwardCircle,
        label: "IoCaretForwardCircle",
      },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    tools: [
      // Add the new 'key-image' tool here
      {
        id: "key-image",
        icon: MdOutlineCropFree,
        label: "Key Image",
        action: "capture", // Custom action identifier
      },
      { id: "zoom", icon: MdOutlineZoomIn, label: "Zoom" },
      {
        id: "HiOutlineSquare3Stack3D",
        icon: HiOutlineSquare3Stack3D,
        label: "HiOutlineSquare3Stack3D",
      },
      { id: "tool-a", icon: ImCrop, label: "ImCrop" },
      { id: "BsBadge3D", icon: BsBadge3D, label: "BsBadge3D" },
      { id: "GiMove", icon: GiMove, label: "GiMove" },
      {
        id: "FaArrowDownWideShort",
        icon: FaArrowDownWideShort,
        label: "FaArrowDownWideShort",
      },
      { id: "MdMan2", icon: MdMan2, label: "MdMan2" },
      { id: "IoIosMan", icon: IoIosMan, label: "IoIosMan" },
      { id: "IoIosWoman", icon: IoIosWoman, label: "IoIosWoman" },
      { id: "HiArrowPath", icon: HiArrowPath, label: "HiArrowPath" },
    ],
  },
  {
    id: "measurement",
    title: "Measurement & Annotation",
    tools: [
      {
        id: "MdOutlineStraighten-1",
        icon: MdOutlineStraighten,
        label: "MdOutlineStraighten",
      },
      { id: "GoArrowUpLeft", icon: GoArrowUpLeft, label: "GoArrowUpLeft" },
      { id: "BsGraphUpArrow-1", icon: BsGraphUpArrow, label: "BsGraphUpArrow" },
      { id: "RiFileEditLine-1", icon: RiFileEditLine, label: "RiFileEditLine" },
      { id: "TbFileSettings-1", icon: TbFileSettings, label: "TbFileSettings" },
      {
        id: "HiArrowRightEndOnRectangle",
        icon: HiArrowRightEndOnRectangle,
        label: "HiArrowRightEndOnRectangle ",
      },
      {
        id: "MdCalendarViewWeek-2",
        icon: MdCalendarViewWeek,
        label: " MdCalendarViewWeek",
      },
    ],
  },
  {
    id: "other",
    title: "Other",
    tools: [
      { id: "RiFile4Line", icon: RiFile4Line, label: "RiFile4Line" },
      { id: "RiGalleryView2", icon: RiGalleryView2, label: "RiGalleryView2" },
      {
        id: "TbHexagonLetterO",
        icon: TbHexagonLetterO,
        label: "TbHexagonLetterO",
      },
      { id: "VscSettings", icon: VscSettings, label: "VscSettings" },
      {
        id: "MdOutlineImageNotSupported",
        icon: MdOutlineImageNotSupported,
        label: "MdOutlineImageNotSupported ",
      },
      { id: "zoom-1", icon: MdOutlineZoomIn, label: "Zoom" },
      {
        id: "HiArrowRightEndOnRectangle-1",
        icon: HiArrowRightEndOnRectangle,
        label: "HiArrowRightEndOnRectangle ",
      },
      {
        id: "MdCalendarViewWeek-1",
        icon: MdCalendarViewWeek,
        label: " MdCalendarViewWeek",
      },
      {
        id: "MdOutlineGridOn",
        icon: MdOutlineGridOn,
        label: " MdOutlineGridOn",
      },
    ],
  },
  {
    id: "invariable-options",
    title: "Invariable Options",
    tools: [
      { id: "Invariable-1", icon: FaRegStar, label: "FaRegStar" },
      { id: "Invariable-2", icon: LuPrinter, label: "LuPrinter" },
      { id: "Invariable-3", icon: RiFile4Line, label: "RiFile4Line" },
      { id: "Invariable-4", icon: LiaSaveSolid, label: "LiaSaveSolid" },
      { id: "Invariable-5", icon: RxCrossCircled, label: "RxCrossCircled" },
      { id: "Invariable-6", label: "Finished" },
    ],
  },
];

export const iconMap = {
  TbZoom: TbZoom,
  crop: MdOutlineCrop,
  MdOutlineStraighten: MdOutlineStraighten,
  BsGraphUpArrow: BsGraphUpArrow,
  RiFileEditLine: RiFileEditLine,
  TbFileSettings: TbFileSettings,
  IoCaretForwardCircle: IoCaretForwardCircle,

  // tools section
  "key-image": MdOutlineCropFree,
  zoom: MdOutlineZoomIn,
  HiOutlineSquare3Stack3D: HiOutlineSquare3Stack3D,
  "tool-a": ImCrop,
  BsBadge3D: BsBadge3D,
  GiMove: GiMove,
  FaArrowDownWideShort: FaArrowDownWideShort,
  MdMan2: MdMan2,
  IoIosMan: IoIosMan,
  IoIosWoman: IoIosWoman,
  HiArrowPath: HiArrowPath,

  // measurement section
  "MdOutlineStraighten-1": MdOutlineStraighten,
  GoArrowUpLeft: GoArrowUpLeft,
  "BsGraphUpArrow-1": BsGraphUpArrow,
  "RiFileEditLine-1": RiFileEditLine,
  "TbFileSettings-1": TbFileSettings,
  HiArrowRightEndOnRectangle: HiArrowRightEndOnRectangle,
  "MdCalendarViewWeek-2": MdCalendarViewWeek,

  // other section
  RiFile4Line: RiFile4Line,
  RiGalleryView2: RiGalleryView2,
  TbHexagonLetterO: TbHexagonLetterO,
  VscSettings: VscSettings,
  MdOutlineImageNotSupported: MdOutlineImageNotSupported,
  "zoom-1": MdOutlineZoomIn,
  "HiArrowRightEndOnRectangle-1": HiArrowRightEndOnRectangle,
  "MdCalendarViewWeek-1": MdCalendarViewWeek,
  MdOutlineGridOn: MdOutlineGridOn,

  // invariable options
  "Invariable-1": FaRegStar,
  "Invariable-2": LuPrinter,
  "Invariable-3": RiFile4Line,
  "Invariable-4": LiaSaveSolid,
  "Invariable-5": RxCrossCircled,
};
//  Accept the new prop: onCaptureKeyImage
const Toolbar = ({ onCaptureKeyImage }) => {
  const [favoriteTools, setFavoriteTools] = useState([]);

  // Load favorites from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("favoriteTools");
    if (saved) {
      const parsed = JSON.parse(saved);
      const restored = parsed.map((tool) => ({
        ...tool,
        icon: iconMap[tool.id], // restore the icon here
      }));
      setFavoriteTools(restored);
    }
  }, []);

  // Save favorites when they change
  useEffect(() => {
    localStorage.setItem("favoriteTools", JSON.stringify(favoriteTools));
  }, [favoriteTools]);

  //  Define a generic click handler
  const handleToolClick = (tool) => {
    if (tool.action === "capture" && onCaptureKeyImage) {
      onCaptureKeyImage();
    }
    // Add logic for other tools here if needed
    console.log(`Tool clicked: ${tool.label}`);
  };

  // Handle drag start
  const handleDragStart = (tool) => (e) => {
    console.log("dragStart fired", tool);
    const payload = { id: tool.id, label: tool.label };
    e.dataTransfer.setData("application/json", JSON.stringify(payload));
  };

  // Handle drop to favorite section
  const handleDrop = (e) => {
    e.preventDefault();
    const data = e.dataTransfer.getData("application/json");
    if (!data) return;

    const dropped = JSON.parse(data);
    const icon = iconMap[dropped.id]; // 👈 map back to component

    if (!favoriteTools.find((t) => t.id === dropped.id)) {
      setFavoriteTools((prev) => [...prev, { ...dropped, icon }]);
    }
  };
  return (
    <nav className="main-toolbar">
      {/* Favorite Tools Section */}
      <ToolSection title="Favorite Tools" onDrop={handleDrop}>
        {favoriteTools.map((tool) => (
          <ToolButton
            key={tool.id}
            icon={tool.icon}
            label={tool.label}
            // onClick={() => handleToolClick(tool)}
            draggable
            onDragStart={handleDragStart(tool)}
          />
        ))}
      </ToolSection>

      {toolbarData.map((section) => (
        <ToolSection key={section.id} title={section.title}>
          {section.tools.map((tool) => (
            // Pass the handler and tool data to ToolButton
            <ToolButton
              key={tool.id}
              icon={tool.icon}
              label={tool.label}
              onClick={() => handleToolClick(tool)}
              draggable
              onDragStart={handleDragStart(tool)}
            />
          ))}
        </ToolSection>
      ))}

      {/* Separate sections like the right-most "Invariable Options" and "Finished" button */}
      {/* <ToolSection className="invariable-options-section"> */}
      {/* <ToolButton icon={MdSettings} label="Inv. Opt 1" /> */}
      {/* <ToolButton icon={MdOutlinePalette} label="Inv. Opt 2" /> */}
      {/* </ToolSection> */}

      {/* <div className="finished-button-container">
        <button className="finished-button">
          <MdCheck size={20} />
          <span>Finished</span>
        </button>
      </div> */}
    </nav>
  );
};

export default Toolbar;
