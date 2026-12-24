
"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Linkedin, MoveRight } from "lucide-react";
import Link from "next/link";
import { Button } from "./../components/ui/button";
import PopUpText from "./ui/PopUpText";

import { usePortfolio } from "@/context/PortfolioProvider";
import { downloadResume } from "@/lib/browserGoogleDrive";

function Hero() {
    const { portfolio, loading, error } = usePortfolio();

    const [skillIndex, setSkillIndex] = useState(0);
    const [resumeLoading, setResumeLoading] = useState(false);

    // Collect skills from all resume skill categories.
    const topSkills = useMemo(() => {
        if (!portfolio) return [];

        const allSkills = [
            ...portfolio.skills.programming,
            ...portfolio.skills.frontend,
            ...portfolio.skills.backend,
            ...portfolio.skills.databases,
            ...portfolio.skills.testing,
            ...portfolio.skills.coreConcepts,
        ];

        // Remove duplicates while preserving resume order.
        return [...new Set(allSkills.map((skill) => skill.trim()).filter(Boolean))]
            .slice(0, 5);
    }, [portfolio]);

    // Rotate through the top five skills.
    useEffect(() => {
        if (topSkills.length <= 1) return;

        const interval = setInterval(() => {
            setSkillIndex((previous) => (previous + 1) % topSkills.length);
        }, 2200);

        return () => clearInterval(interval);
    }, [topSkills]);

    // Open the latest resume PDF in a new browser tab.
    const handleViewResume = async () => {
        const newTab = window.open("about:blank", "_blank");

        if (!newTab) {
            alert("Please allow pop-ups to view the resume.");
            return;
        }

        newTab.opener = null;

        try {
            setResumeLoading(true);

            const pdfData = await downloadResume();

            const pdfBlob = new Blob([pdfData], {
                type: "application/pdf",
            });

            const pdfUrl = URL.createObjectURL(pdfBlob);

            newTab.location.href = pdfUrl;

            // Keep the PDF URL available while the browser opens it.
            setTimeout(() => URL.revokeObjectURL(pdfUrl), 60000);
        } catch (err) {
            newTab.close();

            console.error("Unable to open resume:", err);
            alert("Unable to open your resume. Please try again.");
        } finally {
            setResumeLoading(false);
        }
    };

    const formattedName = portfolio?.name
        .toLowerCase()
        .replace(/\b\w/g, (letter) => letter.toUpperCase());

    const description = portfolio?.summary
        ?.replace(/\s+/g, " ")
        .trim();

    const completeSentences =
    description?.match(/[^.!?]+[.!?]+/g) ?? [];

    const shortDescription =
        completeSentences[0]?.trim() ?? "";

    return (
        <div
            id="home"
            className="relative flex min-h-screen w-full items-center justify-center"
        >
            <div className="container mx-auto w-full">
                  <div className="flex w-full flex-col items-center justify-center gap-8">
                    {/* View Resume */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="pt-6"
                    >
                        <Button
                            variant="secondary"
                            size="sm"
                            className="gap-2 font-bold"
                            onClick={handleViewResume}
                            disabled={loading || resumeLoading}
                        >
                            {resumeLoading ? "Opening..." : "View Resume"}
                            <MoveRight className="w-4 h-4" />
                        </Button>
                    </motion.div>

                    {/* Name */}
                    <motion.div className="flex w-full flex-col items-center gap-4">

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1 }}
                            className="mx-auto w-full max-w-4xl text-center text-5xl md:text-7xl font-regular"
                        >
                            <span className="text-spektr-cyan-50 tracking-tighter">
                                Hi, I&apos;m{" "}
                                <strong className="text-cyan-700 tracking-tight cursor-pointer">
                                    {loading ? (
                                        "Loading..."
                                    ) : portfolio ? (
                                        <PopUpText text={formattedName || " "} />
                                    ) : (
                                        " "
                                    )}
                                </strong>
                            </span>
                        </motion.h1>

                        {/* Professional Summary */}

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.5 }}
                            className="mx-auto max-w-3xl px-4 text-center text-lg md:text-xl leading-relaxed tracking-tight text-muted-foreground"
                        >
                            {loading
                                ? "Loading professional profile..."
                                : shortDescription || error || ""}
                        </motion.p>


                        {/* Rolling Top Five Skills */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.8 }}
                            className="relative flex h-14 w-full justify-center items-center overflow-hidden text-center text-3xl md:text-4xl"
                        >
                            {loading ? (
                                <span className="text-muted-foreground text-lg">
                                    Loading skills...
                                </span>
                            ) : topSkills.length > 0 ? (
                                <AnimatePresence mode="wait">
                                    <motion.span
                                        key={topSkills[skillIndex]}
                                        initial={{ opacity: 0, y: -35 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 35 }}
                                        transition={{ duration: 0.45 }}
                                        className="absolute font-semibold text-cyan-700"
                                    >
                                        {topSkills[skillIndex]}
                                    </motion.span>
                                </AnimatePresence>
                            ) : (
                                <span className="text-muted-foreground text-lg">
                                    Skills will appear here
                                </span>
                            )}
                        </motion.div>

                    </motion.div>

                    {/* GitHub and LinkedIn */}
                    <div className="flex flex-row gap-3">

                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 2 }}
                        >
                            <Link
                                href="https://www.github.com/Nikhithareddy45"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Button size="lg" className="gap-4" variant="outline">
                                    Github <Github className="w-4 h-4" />
                                </Button>
                            </Link>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 2 }}
                        >
                            <Link
                                href="https://www.linkedin.com/in/perugu-nikhitha-reddy-563791247/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Button size="lg" className="gap-4">
                                    LinkedIn <Linkedin className="w-4 h-4" />
                                </Button>
                            </Link>
                        </motion.div>

                    </div>

                </div>
            </div>
        </div>
    );
}

export { Hero };
