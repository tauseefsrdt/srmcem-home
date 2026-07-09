import React from "react";
import img1 from "../../assets/course/image1.webp";
import img2 from "../../assets/course/image2.webp";
import img3 from "../../assets/course/image3.webp";
import img4 from "../../assets/course/image4.webp";
import img5 from "../../assets/course/image5.webp";
import img6 from "../../assets/course/image6.webp";
import img7 from "../../assets/course/image7.webp";
import img8 from "../../assets/course/image8.webp";
import img9 from "../../assets/course/image9.webp";
import img10 from "../../assets/course/image10.webp";
import ProgramGrid, { Course } from "./ProgramCard";

const courses: Course[] = [
    { id: 1, name: "Computer Science & Engineering", icon: img1, path: "/department/cse-ai-ml", tags: ["CSE", "B.Tech", "M.Tech"] },
    { id: 2, name: "Computer Science & Engg (AI & ML)", icon: img2, path: "/department/cse-ai-ml", tags: ["CSE", "AI & ML", "B.Tech"] },
    { id: 3, name: "Computer Science & Engg (Data Science)", icon: img3, path: "/department/data-science", tags: ["CSE", "DS", "B.Tech"] },
    { id: 4, name: "Computer Science & Engg (IOT)", icon: img4, path: "/department/iot", tags: ["CSE", "IOT", "B.Tech"] },
    { id: 5, name: "Computer Science & Engg (Cyber Security)", icon: img5, path: "/department/cyber-cecurity", tags: ["CSE", "Cyber Sec", "B.Tech"] },
    { id: 6, name: "Electronic & Communication Engineering", icon: img10, path: "/department/electronics&communication-engineering", tags: ["ECE", "B.Tech"] },
    { id: 7, name: "Information Technology", icon: img6, path: "/department/it", tags: ["IT", "B.Tech"] },
    { id: 8, name: "Mechanical Engineering", icon: img7, path: "/department/mechanical-engineering", tags: ["ME", "Core Engg", "B.Tech"] },
    { id: 9, name: "Civil Engineering", icon: img8, path: "/department/civil-engineering", tags: ["CE", "Core Engg", "B.Tech", "M.Tech"] },
    { id: 10, name: "Electrical Engineering", icon: img9, path: "/department/electrical-engineering", tags: ["EE", "Core Engg", "B.Tech"] },
];

type ProgProps = { images?: string[] };

const Engeenring: React.FC<ProgProps> = ({ images }) => <ProgramGrid courses={courses} images={images} />;

export default Engeenring;
