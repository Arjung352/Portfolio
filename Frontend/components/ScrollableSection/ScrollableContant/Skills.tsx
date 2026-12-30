import React from "react";

function Skills() {
  const categoryColors = {
    frontend: "bg-green-500/20 text-green-400",
    backend: "bg-purple-500/20 text-purple-400",
    databasesAndOrm: "bg-red-500/20 text-red-400",
    realTimeSystems: "bg-cyan-500/20 text-cyan-400",
    authenticationAndSecurity: "bg-orange-500/20 text-orange-400",
    cloudAndDevops: "bg-blue-500/20 text-blue-400",
    testingAndTools: "bg-yellow-500/20 text-yellow-400",
    csFundamentals: "bg-pink-500/20 text-pink-400",
  } as const;

  const skills = {
    languages: ["JavaScript", "TypeScript", "Python", "Java"],

    frontend: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "Redux Toolkit",
      "Tailwind CSS",
      "Shadcn UI",
      "Monaco Editor",
    ],

    backend: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Socket.IO",
      "WebSockets",
    ],

    databasesAndOrm: ["PostgreSQL", "MongoDB", "Redis", "Prisma ORM"],

    realTimeSystems: [
      "Yjs",
      "WebSocket Communication",
      "Real-Time Collaborative Editing",
    ],

    authenticationAndSecurity: [
      "Clerk",
      "JWT",
      "RBAC",
      "bcrypt",
      "Helmet",
      "Rate Limiting",
    ],

    cloudAndDevops: [
      "Docker",
      "AWS (S3, EC2, Lambda – Basic)",
      "Linux",
      "Vagrant",
    ],

    testingAndTools: [
      "Jest",
      "Postman",
      "Git",
      "GitHub",
      "Swagger",
      "Vercel",
      "Netlify",
    ],

    csFundamentals: [
      "Data Structures & Algorithms",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  };

  return (
    <div className="mb-8">
      <section id="Skills">
        <h2 className="text-3xl font-bold mb-6 text-gray-100">Skills</h2>

        {Object.entries(skills).map(([category, items], index) => {
          // ✅ Type-safe cast
          const categoryKey = category as keyof typeof categoryColors;

          return (
            <div key={index} className="mb-6">
              <h4 className="text-xl font-semibold mb-3 text-gray-200 capitalize">
                {category.replace(/([A-Z])/g, " $1")}
              </h4>

              <div className="flex flex-wrap gap-2">
                {items.map((item, i) => (
                  <span
                    key={i}
                    className={`inline-block px-3 py-1.5 text-xs font-medium rounded-full ${
                      categoryColors[categoryKey] ||
                      "bg-gray-500/20 text-gray-400"
                    }`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}

export default Skills;
