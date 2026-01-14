module.exports = [
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/src/app/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/layout.tsx [app-rsc] (ecmascript)"));
}),
"[project]/src/data/studio.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Classes data - All ages 18 months through adults
__turbopack_context__.s([
    "classes",
    ()=>classes,
    "contactMethods",
    ()=>contactMethods,
    "events",
    ()=>events,
    "faqs",
    ()=>faqs,
    "instructors",
    ()=>instructors,
    "parentTestimonials",
    ()=>parentTestimonials,
    "studentSpotlights",
    ()=>studentSpotlights,
    "testimonials",
    ()=>testimonials
]);
const classes = [
    {
        id: 1,
        name: "Mommy & Me Dance",
        style: "Ballet/Movement",
        ageGroup: "18mo-3yo",
        level: "Beginner",
        time: "Tue 9:30 AM",
        duration: "30 mins",
        attire: "Comfortable clothes, soft shoes or barefoot",
        description: "Introduce your little one to dance with parent participation",
        instructor: "Taylor Thompson",
        recommended: true
    },
    {
        id: 2,
        name: "Ballet Basics",
        style: "Ballet",
        ageGroup: "3-5",
        level: "Beginner",
        time: "Mon & Wed 4:00 PM",
        duration: "45 mins",
        attire: "Pink leotard, pink tights, pink ballet shoes",
        description: "Introduction to classical ballet fundamentals",
        instructor: "Bella",
        recommended: true
    },
    {
        id: 3,
        name: "Tap for Kids",
        style: "Tap",
        ageGroup: "5-7",
        level: "Beginner",
        time: "Wed 5:00 PM",
        duration: "45 mins",
        attire: "Black dance pants, tap shoes, white shirt",
        description: "Learn the basics of tap dance rhythm and technique",
        instructor: "Taylor Thompson",
        recommended: true
    },
    {
        id: 4,
        name: "Jazz for Kids",
        style: "Jazz",
        ageGroup: "6-8",
        level: "Beginner",
        time: "Tue & Thu 4:00 PM",
        duration: "50 mins",
        attire: "Black dance pants, tank top, jazz shoes",
        description: "Fun and energetic jazz dance techniques",
        instructor: "Charli",
        recommended: true
    },
    {
        id: 5,
        name: "Hip Hop Groove",
        style: "Hip Hop",
        ageGroup: "8-12",
        level: "Intermediate",
        time: "Mon & Wed 5:00 PM",
        duration: "55 mins",
        attire: "Comfortable athletic wear, sneakers",
        description: "Modern hip hop moves and rhythm",
        instructor: "Payton",
        recommended: false
    },
    {
        id: 6,
        name: "Ballet Intermediate",
        style: "Ballet",
        ageGroup: "9-12",
        level: "Intermediate",
        time: "Tue & Thu 5:30 PM",
        duration: "60 mins",
        attire: "Pink leotard, pink tights, pink ballet shoes",
        description: "Advanced ballet technique and performance",
        instructor: "Bella",
        recommended: false
    },
    {
        id: 7,
        name: "Pom Squad",
        style: "Pom",
        ageGroup: "9-13",
        level: "Beginner",
        time: "Thu 6:00 PM",
        duration: "55 mins",
        attire: "Black dance pants, pom uniform, pom shoes",
        description: "Learn pom techniques and choreography",
        instructor: "Charli",
        recommended: false
    },
    {
        id: 8,
        name: "Lyrical & Contemporary",
        style: "Contemporary",
        ageGroup: "13-17",
        level: "Advanced",
        time: "Mon & Wed 6:30 PM",
        duration: "60 mins",
        attire: "Black dance pants/shorts, tank top, barefoot or contemporary shoes",
        description: "Expressive lyrical and contemporary dance fusion",
        instructor: "Mason Brickley",
        recommended: false
    },
    {
        id: 9,
        name: "Adult Jazz",
        style: "Jazz",
        ageGroup: "18+",
        level: "All Levels",
        time: "Tue & Thu 7:00 PM",
        duration: "60 mins",
        attire: "Black dance pants, tank top, jazz shoes",
        description: "Jazz for adult beginners and returning dancers",
        instructor: "Charli",
        recommended: false
    },
    {
        id: 10,
        name: "Zumba Party",
        style: "Zumba",
        ageGroup: "10+",
        level: "All Levels",
        time: "Sat 10:00 AM",
        duration: "50 mins",
        attire: "Comfortable athletic wear, sneakers",
        description: "Fun fitness dance party with Latin rhythms",
        instructor: "Payton",
        recommended: false
    }
];
const instructors = [
    {
        id: 1,
        name: "Taylor Thompson",
        title: "Co-Owner & Instructor",
        specialties: [
            "Tap",
            "Ballet",
            "Jazz",
            "Lyrical",
            "Clogging",
            "Hip Hop",
            "Production"
        ],
        bio: "Taylor trained for 10 years in Tap and Ballet at Tippy Toes School of Dance under Jenni Gaither. She competed nationally and danced at Disney World Orlando. Taylor also danced on her varsity school dance team for 3 years and studied at Center Stage Dance Academy under Michelle Bergdoll. She is passionate about teaching the next generation of young dancers.",
        experience: "15+ years",
        philosophy: "I want to share my love of dance with the next generation and build their confidence on the dance floor.",
        image: "/instructors/taylot.webp"
    },
    {
        id: 2,
        name: "Mason Brickley",
        title: "Co-Owner & Instructor",
        specialties: [
            "Lyrical",
            "Jazz",
            "Ballet"
        ],
        bio: "Mason started dancing after supporting his sister through her early journey. He danced on Mooresville Arts Partnership's competitive team and was the first male Falconette at Perry Meridian High School. Training under Michelle Bergdoll at Center Stage Dance Academy, Mason assisted with teaching classes and performed at Disney World.",
        experience: "14+ years",
        philosophy: "I want to share the discipline and love of dance that shaped my life with all our students.",
        image: "/instructors/mason.jpg"
    },
    {
        id: 3,
        name: "Bella",
        title: "Instructor (Part of the \"Fab Five\")",
        specialties: [
            "Ballet",
            "Pointe",
            "Tap",
            "Lyrical",
            "Jazz",
            "Pom"
        ],
        bio: "Bella began her 17+ year dance journey at age 2 at Tippy Toes School of Dance. She was a competitive dancer for 10 years at Center Stage Dance Academy and a 4-year member of the Perry Meridian Falconette Dance Team. A 2025 National Champion with the UINDY Greyhounds Dance Team, Bella is currently a Sophomore at University of Indianapolis studying nursing while balancing her dance team schedule and family business responsibilities.",
        experience: "17+ years",
        philosophy: "I love sharing my passion for dance with the next generation of 'Jelly Beans' and watching them grow.",
        image: "/instructors/bella.jpg"
    },
    {
        id: 4,
        name: "Charli",
        title: "Instructor (Part of the \"Fab Five\")",
        specialties: [
            "Ballet",
            "Pointe",
            "Tap",
            "Jazz",
            "Lyrical",
            "Clogging",
            "Hip Hop",
            "Musical Theatre"
        ],
        bio: "Charli began dancing at age 2 at Tippy Toes School of Dance and trained at multiple studios including TGC, Perfect 10, and Mooresville Arts Partnership. She competed for 11 seasons at Center Stage Dance Academy and performed at Walt Disney World in both 2016 and 2024. Charli's solo choreographed by Taylor Thompson received numerous awards. She attended Riverside High School and now studies Culinary Arts at Vincennes University.",
        experience: "17+ years",
        philosophy: "I want to create a space where the community can fall in love with dance and explore their passions openly.",
        image: "/instructors/charli.jpg"
    },
    {
        id: 5,
        name: "Payton",
        title: "Instructor (Part of the \"Fab Five\")",
        specialties: [
            "Hip Hop",
            "Jazz",
            "Acro",
            "Pom",
            "Ballet",
            "Lyrical",
            "Production"
        ],
        bio: "Payton began her 15+ year dance journey at Tippy Toes School of Dance after watching her sister Taylor perform. She competed at Mooresville Arts Partnership and trained at Center Stage Dance Academy under Michelle Bergdoll. She performed at Walt Disney World in 2016 and was a member of the first Junior Falconette Dance Team. Currently a Junior at Perry Meridian High School where she is a varsity cheerleader, she continues private lessons at Perfect 10.",
        experience: "15+ years",
        philosophy: "My passion for hip hop shines through in every class, and I want to inspire students to find their own passion in dance.",
        image: "/instructors/payton.jpg"
    }
];
const testimonials = [
    {
        id: 1,
        name: "Jennifer & Tommy (Parent)",
        quote: "My son dreaded exercise until he started hip hop at Vandy. Now he can't wait for class! The instructors truly care about each kid's confidence.",
        rating: 5
    },
    {
        id: 2,
        name: "Marcus, age 14",
        quote: "Everyone here is super supportive. I was nervous starting dance, but the teachers made me feel like I belonged immediately.",
        rating: 5
    },
    {
        id: 3,
        name: "Rebecca (Parent)",
        quote: "Best investment we made for our daughter's self-esteem. She's stronger, more confident, and has found her people.",
        rating: 5
    },
    {
        id: 4,
        name: "David, age 16",
        quote: "The choreography is challenging but fun. I've learned so much about dance and about myself.",
        rating: 5
    }
];
const faqs = [
    {
        id: 1,
        question: "What age should my child start dance?",
        answer: "Most dance schools accept children starting at age 3-4 for basic movement classes. However, there's no wrong age to start! We have classes for toddlers through adults, and beginner programs for all ages."
    },
    {
        id: 2,
        question: "Do I need dance experience to take a class?",
        answer: "Absolutely not! We welcome complete beginners. Our instructors design classes to accommodate various skill levels, and we have specific beginner programs for every age group."
    },
    {
        id: 3,
        question: "What should my child wear?",
        answer: "Each class has specific attire requirements listed on the schedule. Generally, dancers wear a leotard or comfortable dance clothes with proper dance shoes. We provide a detailed attire guide for each class."
    },
    {
        id: 4,
        question: "Can I watch the class?",
        answer: "Parents are welcome to observe from the studio lobby or via video feed. Let us know if you'd like to arrange a specific observation time!"
    },
    {
        id: 5,
        question: "What if my child doesn't like the first class?",
        answer: "We offer a free trial class! Many students benefit from trying a different style or instructor. We'll help you find the perfect fit."
    },
    {
        id: 6,
        question: "Do you offer summer camps or recitals?",
        answer: "Yes! We host seasonal camps, workshops, and end-of-year recitals where students can showcase their progress. Check our events page for details."
    }
];
const events = [
    {
        id: 1,
        name: "Spring Recital 2026",
        date: "May 15, 2026",
        time: "7:00 PM",
        location: "Greenwood High School Auditorium",
        description: "Our students showcase all they've learned this season in a spectacular evening performance featuring solos, group numbers, and special performances.",
        type: "Recital",
        daysUntil: 120
    },
    {
        id: 2,
        name: "Summer Dance Camp",
        date: "June 21 - June 25, 2026",
        time: "9:00 AM - 12:00 PM",
        location: "Vandy Dance Studio",
        description: "Week-long intensive camp featuring multiple dance styles. Perfect for students wanting to dive deeper into their craft.",
        type: "Camp",
        daysUntil: 158
    },
    {
        id: 3,
        name: "Regional Dance Competition",
        date: "April 10, 2026",
        time: "8:00 AM",
        location: "Indianapolis Convention Center",
        description: "Our competitive team competes against other studios showcasing their choreographed pieces.",
        type: "Competition",
        daysUntil: 86
    }
];
const studentSpotlights = [
    {
        id: 1,
        name: "Emma, age 8",
        startedWith: "No dance experience",
        achievement: "Regional Competition Winner - Ballet Solo",
        story: "Emma started just one year ago and has grown tremendously. Her dedication and passion led her to win first place in the regional competition!",
        styles: [
            "Ballet"
        ]
    },
    {
        id: 2,
        name: "Marcus, age 14",
        startedWith: "Always wanted to try dance",
        achievement: "Lead Performer - Spring Recital",
        story: "Marcus overcame his initial nervousness and discovered a love for hip hop. He's now helping choreograph routines for other students.",
        styles: [
            "Hip Hop"
        ]
    },
    {
        id: 3,
        name: "Sophia, age 6",
        startedWith: "Shy and timid",
        achievement: "Most Improved Student Award",
        story: "Sophia found her confidence through dance. Her parents say they've never seen her so happy and self-assured.",
        styles: [
            "Jazz",
            "Ballet"
        ]
    },
    {
        id: 4,
        name: "James, age 16",
        startedWith: "Athletic background",
        achievement: "Accepted to Pre-Professional Dance Program",
        story: "James joined our studio three years ago and has excelled. He's been accepted to a prestigious summer program for aspiring professionals.",
        styles: [
            "Contemporary",
            "Ballet"
        ]
    }
];
const parentTestimonials = [
    {
        id: 1,
        name: "Susan M. (Parent of Emma & Lucas)",
        quote: "Vandy Dance has been transformative for both my kids. The instructors genuinely care about each student's growth, not just in dance but as people.",
        rating: 5
    },
    {
        id: 2,
        name: "Michael T. (Parent of Marcus)",
        quote: "Great studio with reasonable pricing and flexible scheduling. My son has made amazing friends and developed real confidence.",
        rating: 5
    },
    {
        id: 3,
        name: "Jennifer W. (Parent of Sophia)",
        quote: "The 'Fab Five' really do make Vandy Dance special. They remember every child's name and create such a welcoming environment.",
        rating: 5
    }
];
const contactMethods = [
    {
        id: 1,
        name: 'WhatsApp',
        description: 'Message us on WhatsApp for quick responses',
        link: 'https://wa.me/13176812424?text=Hi%20Vandy%20Dance!%20I%20have%20a%20question%20about%20your%20classes.',
        icon: 'MessageCircle',
        color: 'bg-green-500 hover:bg-green-600'
    },
    {
        id: 2,
        name: 'Phone',
        description: 'Call us during business hours',
        link: 'tel:+13176812424',
        icon: 'Phone',
        color: 'bg-blue-500 hover:bg-blue-600'
    },
    {
        id: 3,
        name: 'Email',
        description: 'Send us an email anytime',
        link: 'mailto:vandydancecompany@gmail.com',
        icon: 'Mail',
        color: 'bg-purple-500 hover:bg-purple-600'
    }
];
}),
"[project]/src/app/instructors/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>InstructorsPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$studio$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/studio.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Award$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/award.js [app-rsc] (ecmascript) <export default as Award>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/users.js [app-rsc] (ecmascript) <export default as Users>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/star.js [app-rsc] (ecmascript) <export default as Star>");
;
;
;
;
function InstructorsPage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "bg-gradient-to-r from-primary to-secondary text-white py-12 md:py-20",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            className: "text-4xl md:text-5xl font-bold mb-4",
                            children: "Meet Our Instructors"
                        }, void 0, false, {
                            fileName: "[project]/src/app/instructors/page.tsx",
                            lineNumber: 11,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-xl text-white/90",
                            children: "Experienced educators passionate about dance and student growth"
                        }, void 0, false, {
                            fileName: "[project]/src/app/instructors/page.tsx",
                            lineNumber: 12,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/instructors/page.tsx",
                    lineNumber: 10,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/instructors/page.tsx",
                lineNumber: 9,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "py-16 md:py-24",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid md:grid-cols-2 gap-12 animate-stagger",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$studio$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["instructors"].map((instructor)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition hover-lift flex flex-col",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                        src: instructor.image,
                                        alt: instructor.name,
                                        className: "w-full aspect-[4/3] object-cover object-top"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/instructors/page.tsx",
                                        lineNumber: 23,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "p-8",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                className: "text-2xl font-bold text-primary mb-1",
                                                children: instructor.name
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/instructors/page.tsx",
                                                lineNumber: 31,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-lg text-gray-600 font-semibold mb-4",
                                                children: instructor.title
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/instructors/page.tsx",
                                                lineNumber: 32,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-4 mb-6",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                className: "font-bold text-sm text-gray-700 mb-2",
                                                                children: "Specialties"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/instructors/page.tsx",
                                                                lineNumber: 36,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex flex-wrap gap-2",
                                                                children: instructor.specialties.map((spec)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold",
                                                                        children: spec
                                                                    }, spec, false, {
                                                                        fileName: "[project]/src/app/instructors/page.tsx",
                                                                        lineNumber: 39,
                                                                        columnNumber: 27
                                                                    }, this))
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/instructors/page.tsx",
                                                                lineNumber: 37,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/instructors/page.tsx",
                                                        lineNumber: 35,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                className: "font-bold text-sm text-gray-700 mb-2",
                                                                children: "Experience"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/instructors/page.tsx",
                                                                lineNumber: 50,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center gap-2 text-gray-600",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Award$3e$__["Award"], {
                                                                        size: 16,
                                                                        className: "text-primary"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/instructors/page.tsx",
                                                                        lineNumber: 52,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        children: instructor.experience
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/instructors/page.tsx",
                                                                        lineNumber: 53,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/instructors/page.tsx",
                                                                lineNumber: 51,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/instructors/page.tsx",
                                                        lineNumber: 49,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/instructors/page.tsx",
                                                lineNumber: 34,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mb-6 pb-6 border-b border-gray-200",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "font-bold text-sm text-gray-700 mb-2",
                                                        children: "Background"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/instructors/page.tsx",
                                                        lineNumber: 59,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-gray-600 text-sm leading-relaxed",
                                                        children: instructor.bio
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/instructors/page.tsx",
                                                        lineNumber: 60,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/instructors/page.tsx",
                                                lineNumber: 58,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mb-6",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "font-bold text-sm text-gray-700 mb-2 flex items-center gap-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                                                size: 16,
                                                                className: "text-yellow-400"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/instructors/page.tsx",
                                                                lineNumber: 65,
                                                                columnNumber: 23
                                                            }, this),
                                                            "Teaching Philosophy"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/instructors/page.tsx",
                                                        lineNumber: 64,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-gray-600 text-sm italic",
                                                        children: [
                                                            '"',
                                                            instructor.philosophy,
                                                            '"'
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/instructors/page.tsx",
                                                        lineNumber: 68,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/instructors/page.tsx",
                                                lineNumber: 63,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex gap-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                                        href: "/trial",
                                                        className: "flex-1 text-center px-4 py-3 border-2 border-primary text-primary rounded-lg hover:bg-primary/5 transition font-bold text-sm",
                                                        children: "Book Trial"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/instructors/page.tsx",
                                                        lineNumber: 72,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                                        href: "/contact",
                                                        className: "flex-1 text-center px-4 py-3 bg-primary text-white rounded-lg hover:bg-secondary transition font-bold text-sm",
                                                        children: "Ask a Question"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/instructors/page.tsx",
                                                        lineNumber: 78,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/instructors/page.tsx",
                                                lineNumber: 71,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/instructors/page.tsx",
                                        lineNumber: 30,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, instructor.id, true, {
                                fileName: "[project]/src/app/instructors/page.tsx",
                                lineNumber: 21,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/app/instructors/page.tsx",
                        lineNumber: 19,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/instructors/page.tsx",
                    lineNumber: 18,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/instructors/page.tsx",
                lineNumber: 17,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "bg-gray-50 py-16",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-3xl font-bold text-center mb-12 animate-fade-in",
                            children: "Why Parents Trust Our Instructors"
                        }, void 0, false, {
                            fileName: "[project]/src/app/instructors/page.tsx",
                            lineNumber: 95,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid md:grid-cols-3 gap-8 animate-stagger",
                            children: [
                                {
                                    icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Award$3e$__["Award"], {
                                        className: "w-8 h-8"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/instructors/page.tsx",
                                        lineNumber: 99,
                                        columnNumber: 23
                                    }, this),
                                    title: 'Professionally Trained',
                                    desc: 'All instructors have formal dance training and ongoing professional development'
                                },
                                {
                                    icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"], {
                                        className: "w-8 h-8"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/instructors/page.tsx",
                                        lineNumber: 104,
                                        columnNumber: 23
                                    }, this),
                                    title: 'Student-Focused',
                                    desc: 'We prioritize individual growth, confidence, and creating a supportive environment'
                                },
                                {
                                    icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                        className: "w-8 h-8"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/instructors/page.tsx",
                                        lineNumber: 109,
                                        columnNumber: 23
                                    }, this),
                                    title: 'Passionate Educators',
                                    desc: 'Our team loves dance and genuinely care about inspiring the next generation'
                                }
                            ].map((item, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-center hover-lift transition p-6 bg-white rounded-lg",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex justify-center mb-4 text-primary",
                                            children: item.icon
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/instructors/page.tsx",
                                            lineNumber: 115,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "font-bold text-lg mb-2",
                                            children: item.title
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/instructors/page.tsx",
                                            lineNumber: 118,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-gray-600",
                                            children: item.desc
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/instructors/page.tsx",
                                            lineNumber: 119,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, i, true, {
                                    fileName: "[project]/src/app/instructors/page.tsx",
                                    lineNumber: 114,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/app/instructors/page.tsx",
                            lineNumber: 96,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/instructors/page.tsx",
                    lineNumber: 94,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/instructors/page.tsx",
                lineNumber: 93,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "py-16 bg-gradient-to-r from-primary to-secondary text-white",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-3xl font-bold mb-6",
                            children: "Find Your Perfect Instructor"
                        }, void 0, false, {
                            fileName: "[project]/src/app/instructors/page.tsx",
                            lineNumber: 129,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-xl mb-8 text-white/90",
                            children: "Start with a free trial class and experience our teaching style"
                        }, void 0, false, {
                            fileName: "[project]/src/app/instructors/page.tsx",
                            lineNumber: 130,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                            href: "/trial",
                            className: "inline-block px-8 py-4 bg-white text-primary font-bold rounded-lg hover:bg-gray-100 transition text-lg",
                            children: "Book Free Trial →"
                        }, void 0, false, {
                            fileName: "[project]/src/app/instructors/page.tsx",
                            lineNumber: 133,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/instructors/page.tsx",
                    lineNumber: 128,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/instructors/page.tsx",
                lineNumber: 127,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/instructors/page.tsx",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/app/instructors/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/instructors/page.tsx [app-rsc] (ecmascript)"));
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__28afa221._.js.map