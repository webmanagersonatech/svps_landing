import Image from "next/image";
import React, { useEffect, useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import Link from "next/link";
import {
    FaChalkboardTeacher,
    FaBook,
    FaFutbol,
    FaLaptopCode,
    FaUtensils,
    FaBus,
} from "react-icons/fa";

type NodeType = {
    id: number;
    label: string;
    imageUrl: string;
    color: string;
    href?: string;
    accentIcon: React.ReactNode;
};

const nodes: NodeType[] = [
    {
        id: 1,
        label: "Classrooms",
        imageUrl: "/homeimages/classrooms.webp",
        href: "/infrastructure-facilities/classrooms",
        color: "#2563EB",
        accentIcon: <FaChalkboardTeacher />,
    },
    {
        id: 2,
        label: "Library",
        imageUrl: "/infra/library/canvas3.png",
        href: "/infrastructure-facilities/library",
        color: "#059669",
        accentIcon: <FaBook />,
    },
    {
        id: 3,
        label: "Playground",
        imageUrl: "/infra/sports/football.webp",
        href: "/infrastructure-facilities/indoor-outdoor-and-traditional-games",
        color: "#D97706",
        accentIcon: <FaFutbol />,
    },
    {
        id: 4,
        label: "Computer Lab",
        imageUrl: "/homeimages/computer-lab.webp",
        href: "/infrastructure-facilities/computer-lab",
        color: "#7C3AED",
        accentIcon: <FaLaptopCode />,
    },
    {
        id: 5,
        label: "Cafeteria",
        imageUrl: "/homeimages/eating.webp",
        href: "/infrastructure-facilities/pantry-and-dining",
        color: "#DC2626",
        accentIcon: <FaUtensils />,
    },
    {
        id: 6,
        label: "Transport",
        imageUrl: "/infra/transport.webp",
        href: "/infrastructure-facilities/transport-facilities",
        color: "#0891B2",
        accentIcon: <FaBus />,
    },
    {
        id: 7,
        label: "Auditorium",
        imageUrl: "/infra/auditorium-1.webp",
        href: "/infrastructure-facilities/auditorium",
        color: "#DB2777",
        accentIcon: <FaChalkboardTeacher />, // Replace with FaMicrophone or FaTheaterMasks if you prefer
    },
];

// ---------- Shared responsive sizes: every card uses these ----------
const LABEL_CLASS = "text-sm sm:text-base lg:text-lg font-bold leading-tight";
const ICON_CLASS = "text-lg sm:text-xl lg:text-2xl mb-0.5 sm:mb-1";
const HOVER_ICON_CLASS = "text-xl sm:text-2xl lg:text-3xl mb-1 sm:mb-2";
const HOVER_TEXT_CLASS = "text-xs sm:text-sm lg:text-base font-semibold";

// ---------- Animation variants ----------
const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.08,
        },
    },
};

const itemVariants = {
    hidden: {
        opacity: 0,
        y: 30,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
        },
    },
};

// ---------- Reusable card ----------
function InfraCard({
    node,
    className = "",
}: {
    node: NodeType;
    className?: string;
}) {
    return (
        <motion.div
            variants={itemVariants}
            className={`group relative overflow-hidden rounded-sm ${className}`}
        >
            <Link href={node.href || "#"}>
                <div className="w-full h-full relative">
                    <Image
                        src={node.imageUrl}
                        alt={node.label}
                        width={1200}
                        height={800}
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-all duration-300" />

                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                        <div className="text-white text-center px-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                            <div className={HOVER_ICON_CLASS}>{node.accentIcon}</div>
                            <p className={HOVER_TEXT_CLASS}>Explore {node.label}</p>
                        </div>
                    </div>

                    {/* Default label */}
                    <div className="absolute bottom-2 left-2 sm:bottom-3 sm:left-3 text-white z-10 group-hover:opacity-0 transition-opacity duration-300">
                        <div className={ICON_CLASS}>{node.accentIcon}</div>
                        <h3 className={LABEL_CLASS}>{node.label}</h3>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
}

// ---------- Grid ----------
export default function InfrastructureGrid() {
    const containerRef = useRef<HTMLDivElement>(null);

    const isInView = useInView(containerRef, {
        once: true,
        amount: 0.2,
    });

    const controls = useAnimation();

    useEffect(() => {
        if (isInView) {
            controls.start("visible");
        }
    }, [isInView, controls]);

    return (
        <section ref={containerRef} className="w-full py-4 md:px-4">
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate={controls}
                className="
                    max-w-7xl mx-auto
                    grid grid-cols-1 md:grid-cols-4
                    gap-3
                    auto-rows-[110px]
                "
            >
                {/* LEFT BIG CARD */}
                <InfraCard node={nodes[0]} className="md:col-span-2 md:row-span-2" />

                {/* TOP RIGHT */}
                <InfraCard node={nodes[1]} className="md:col-span-2" />

                {/* MIDDLE RIGHT */}
                <InfraCard node={nodes[2]} className="md:col-span-2" />

                {/* BOTTOM CARDS */}
                {nodes.slice(3).map((node) => (
                    <InfraCard key={node.id} node={node} />
                ))}
            </motion.div>
        </section>
    );
}