// "use client";

// import { useEffect, useState } from "react";
// import { motion } from "framer-motion";
// import { ChevronDown, ChevronUp } from "lucide-react";
// import ProjectModal from "@/components/ProjectModal";

// type Repo = {
//     id: number;
//     name: string;
//     description: string;
//     html_url: string;
//     homepage?: string;
//     language: string;
//     stargazers_count: number;
//     topics?: string[];
// };

// const Projects = () => {
//     const [showAll, setShowAll] = useState(false);
//     const [repos, setRepos] = useState<Repo[]>([]);
//     const [selectedProject, setSelectedProject] =
//         useState<Repo | null>(null);

//     useEffect(() => {
//         const fetchRepos = async () => {

//             try {

//                 const res = await fetch("/api/github");

//                 const data = await res.json();

//                 // Repositories I don't want to show
//                 const hiddenRepos = [
//                     "rahul-portfolio",
//                     "rahul-codehub",
//                 ];

//                 // const filteredRepos = data.filter(
//                 //     (repo: Repo) =>
//                 //         !hiddenRepos.includes(repo.name.toLowerCase())
//                 // );

//                 // setRepos(filteredRepos);

//                 const filteredRepos = data.filter(
//     (repo: Repo) =>
//         !hiddenRepos.includes(repo.name.toLowerCase())
// );

// // Always keep CampusIQ as the first project
// const sortedRepos = [...filteredRepos].sort((a, b) => {
//     const aIsCampusIQ =
//         a.name.toLowerCase() === "campusiq" ||
//         a.name.toLowerCase() === "campus-ai-management-system";

//     const bIsCampusIQ =
//         b.name.toLowerCase() === "campusiq" ||
//         b.name.toLowerCase() === "campus-ai-management-system";

//     if (aIsCampusIQ && !bIsCampusIQ) return -1;
//     if (!aIsCampusIQ && bIsCampusIQ) return 1;

//     return 0;
// });

// setRepos(sortedRepos);

//             } catch (error) {

//                 console.error("Failed to fetch repos:", error);

//             }

//         };

//         fetchRepos();
//     }, []);

//     return (
//         <section
//             id="projects"
//             className="py-16 md:py-20"
//         >
//             <div className="max-w-6xl mx-auto px-4">

//                 {/* Heading */}
//                 <motion.h2
//                     initial={{ opacity: 0, y: 40 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     transition={{ duration: 0.7 }}
//                     viewport={{ once: true }}
//                     className="text-4xl md:text-5xl font-bold text-center mb-12 gradient-text"
//                 >
//                     GitHub Projects
//                 </motion.h2>

//                 {/* Projects Grid */}
//                 <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

//                     {(showAll ? repos : repos.slice(0, 3)).map(
//                         (repo, index) => (

//                             <motion.div
//                                 key={repo.id}
//                                 initial={{
//                                     opacity: 0,
//                                     y: 40,
//                                 }}
//                                 whileInView={{
//                                     opacity: 1,
//                                     y: 0,
//                                 }}
//                                 transition={{
//                                     duration: 0.5,
//                                     delay: index * 0.1,
//                                 }}
//                                 viewport={{ once: true }}
//                                 onClick={() =>
//                                     setSelectedProject(repo)
//                                 }
//                                 className="
//                                     group
//                                     glass
//                                     rounded-3xl
//                                     p-6
//                                     border
//                                     border-transparent
//                                     hover:border-blue-400/30
//                                     hover:-translate-y-3
//                                     transition-all
//                                     duration-500
//                                     cursor-pointer
//                                     overflow-hidden
//                                 "
//                             >
//                                 {/* Title */}
//                                 <div className="flex items-center justify-between mb-4">

//                                     <h3 className="text-2xl font-semibold capitalize group-hover:text-blue-400 transition-colors">

//                                         {repo.name}

//                                     </h3>

//                                 </div>

//                                 {/* Description */}
//                                 <p
//                                     className="
//                                         text-gray-400
//                                         leading-relaxed
//                                         mb-6
//                                         min-h-[96px]
//                                     "
//                                 >
//                                     {repo.description ||
//                                         "No description available."}
//                                 </p>

//                                 {/* Footer */}
//                                 <div className="flex items-center justify-between">

//                                     <span
//                                         className="
//                                             px-4
//                                             py-2
//                                             rounded-full
//                                             text-sm
//                                             bg-white/10
//                                             border
//                                             border-white/10
//                                         "
//                                     >
//                                         {repo.language || "Code"}
//                                     </span>

//                                     <span
//                                         className="
//                                             text-blue-400
//                                             group-hover:translate-x-1
//                                             transition-transform
//                                         "
//                                     >
//                                         View Details →
//                                     </span>

//                                 </div>

//                             </motion.div>
//                         )
//                     )}

//                 </div>

//                 {/* View More Button */}
//                 {repos.length > 3 && (

//                     <div className="flex justify-center mt-12">

//                         <button
//                             onClick={() =>
//                                 setShowAll(!showAll)
//                             }
//                             className="
//                                 flex
//                                 items-center
//                                 gap-2
//                                 px-6
//                                 py-3
//                                 rounded-2xl
//                                 glass
//                                 border
//                                 border-white/10
//                                 hover:border-blue-400
//                                 hover:bg-blue-500/10
//                                 transition-all
//                                 duration-300
//                                 font-medium
//                             "
//                         >

//                             {showAll ? (
//                                 <>
//                                     Show Less
//                                     <ChevronUp size={18} />
//                                 </>
//                             ) : (
//                                 <>
//                                     View All Projects
//                                     <ChevronDown size={18} />
//                                 </>
//                             )}

//                         </button>

//                     </div>

//                 )}

//                 {/* Modal */}
//                 <ProjectModal
//                     project={selectedProject}
//                     onClose={() =>
//                         setSelectedProject(null)
//                     }
//                 />

//             </div>
//         </section>
//     );
// };

// export default Projects;

"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import ProjectModal from "@/components/ProjectModal";

type Repo = {
    id: number;
    name: string;
    description: string | null;
    html_url: string;
    homepage?: string | null;
    language: string | null;
    stargazers_count: number;
    topics?: string[];
    created_at: string;
    updated_at: string;
};

const Projects = () => {
    const [showAll, setShowAll] = useState(false);
    const [repos, setRepos] = useState<Repo[]>([]);
    const [selectedProject, setSelectedProject] =
        useState<Repo | null>(null);

    useEffect(() => {
        const fetchRepos = async () => {
            try {
                const res = await fetch("/api/github", {
                    cache: "no-store",
                });

                if (!res.ok) {
                    throw new Error(
                        "Failed to fetch repositories"
                    );
                }

                const data: Repo[] = await res.json();

                // Repositories that should not appear
                const hiddenRepos = [
                    "rahul-portfolio",
                    "rahul-codehub",
                ];

                // Filter hidden repositories
                const filteredRepos = data.filter(
                    (repo) =>
                        !hiddenRepos.includes(
                            repo.name.toLowerCase()
                        )
                );

                /*
                 * CampusIQ detection
                 *
                 * This handles:
                 * CampusIQ
                 * CampusIQ-AI-Campus-Management
                 * CampusIQ-AI-Campus-Management-System
                 * campus-ai-management-system
                 *
                 * Any repository containing "campusiq"
                 * will be treated as the CampusIQ project.
                 */
                const isCampusIQ = (repo: Repo) => {
                    const normalizedName = repo.name
                        .toLowerCase()
                        .replace(/[^a-z0-9]/g, "");

                    return (
                        normalizedName.includes("campusiq")
                    );
                };

                /*
                 * Sorting:
                 *
                 * 1. CampusIQ ALWAYS comes first
                 * 2. All remaining repositories are sorted
                 *    by latest GitHub update
                 */
                const sortedRepos = [...filteredRepos].sort(
                    (a, b) => {
                        const aIsCampusIQ =
                            isCampusIQ(a);

                        const bIsCampusIQ =
                            isCampusIQ(b);

                        // CampusIQ → ALWAYS #1
                        if (
                            aIsCampusIQ &&
                            !bIsCampusIQ
                        ) {
                            return -1;
                        }

                        if (
                            !aIsCampusIQ &&
                            bIsCampusIQ
                        ) {
                            return 1;
                        }

                        // Remaining projects:
                        // newest updated project first
                        return (
                            new Date(
                                b.updated_at
                            ).getTime() -
                            new Date(
                                a.updated_at
                            ).getTime()
                        );
                    }
                );

                setRepos(sortedRepos);
            } catch (error) {
                console.error(
                    "Failed to fetch repos:",
                    error
                );
            }
        };

        fetchRepos();
    }, []);

    return (
        <section
            id="projects"
            className="py-16 md:py-20"
        >
            <div className="max-w-6xl mx-auto px-4">

                {/* Heading */}
                <motion.h2
                    initial={{
                        opacity: 0,
                        y: 40,
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0,
                    }}
                    transition={{
                        duration: 0.7,
                    }}
                    viewport={{
                        once: true,
                    }}
                    className="
                        text-4xl
                        md:text-5xl
                        font-bold
                        text-center
                        mb-12
                        gradient-text
                    "
                >
                    GitHub Projects
                </motion.h2>

                {/* Projects Grid */}
                <div
                    className="
                        grid
                        md:grid-cols-2
                        lg:grid-cols-3
                        gap-8
                    "
                >
                    {(showAll
                        ? repos
                        : repos.slice(0, 3)
                    ).map((repo, index) => (
                        <motion.div
                            key={repo.id}
                            initial={{
                                opacity: 0,
                                y: 40,
                            }}
                            whileInView={{
                                opacity: 1,
                                y: 0,
                            }}
                            transition={{
                                duration: 0.5,
                                delay:
                                    index * 0.1,
                            }}
                            viewport={{
                                once: true,
                            }}
                            onClick={() =>
                                setSelectedProject(
                                    repo
                                )
                            }
                            className="
                                group
                                glass
                                rounded-3xl
                                p-6
                                border
                                border-transparent
                                hover:border-blue-400/30
                                hover:-translate-y-3
                                transition-all
                                duration-500
                                cursor-pointer
                                overflow-hidden
                            "
                        >
                            {/* Title */}
                            <div
                                className="
                                    flex
                                    items-center
                                    justify-between
                                    mb-4
                                "
                            >
                                <h3
                                    className="
                                        text-2xl
                                        font-semibold
                                        capitalize
                                        group-hover:text-blue-400
                                        transition-colors
                                    "
                                >
                                    {repo.name}
                                </h3>
                            </div>

                            {/* Description */}
                            <p
                                className="
                                    text-gray-400
                                    leading-relaxed
                                    mb-6
                                    min-h-[96px]
                                "
                            >
                                {repo.description ||
                                    "No description available."}
                            </p>

                            {/* Footer */}
                            <div
                                className="
                                    flex
                                    items-center
                                    justify-between
                                "
                            >
                                <span
                                    className="
                                        px-4
                                        py-2
                                        rounded-full
                                        text-sm
                                        bg-white/10
                                        border
                                        border-white/10
                                    "
                                >
                                    {repo.language ||
                                        "Code"}
                                </span>

                                <span
                                    className="
                                        text-blue-400
                                        group-hover:translate-x-1
                                        transition-transform
                                    "
                                >
                                    View Details →
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* View More Button */}
                {repos.length > 3 && (
                    <div
                        className="
                            flex
                            justify-center
                            mt-12
                        "
                    >
                        <button
                            onClick={() =>
                                setShowAll(
                                    !showAll
                                )
                            }
                            className="
                                flex
                                items-center
                                gap-2
                                px-6
                                py-3
                                rounded-2xl
                                glass
                                border
                                border-white/10
                                hover:border-blue-400
                                hover:bg-blue-500/10
                                transition-all
                                duration-300
                                font-medium
                            "
                        >
                            {showAll ? (
                                <>
                                    Show Less
                                    <ChevronUp
                                        size={18}
                                    />
                                </>
                            ) : (
                                <>
                                    View All Projects
                                    <ChevronDown
                                        size={18}
                                    />
                                </>
                            )}
                        </button>
                    </div>
                )}

                {/* Project Modal */}
                <ProjectModal
                    project={selectedProject}
                    onClose={() =>
                        setSelectedProject(
                            null
                        )
                    }
                />
            </div>
        </section>
    );
};

export default Projects;