const jobs = [
    {
        id: 1,
        companyName: "Google",
        position: "Frontend Developer",
        location: "California, USA",
        type: "Full-time",
        salary: "$120,000",
        description: "Build scalable user interfaces using modern JavaScript frameworks.",
        status: "all"
    },
    {
        id: 2,
        companyName: "Microsoft",
        position: "Backend Engineer",
        location: "Seattle, USA",
        type: "Full-time",
        salary: "$115,000",
        description: "Develop and maintain cloud-based backend services.",
        status: "all"
    },
    {
        id: 3,
        companyName: "Amazon",
        position: "DevOps Engineer",
        location: "Texas, USA",
        type: "Full-time",
        salary: "$110,000",
        description: "Maintain CI/CD pipelines and cloud infrastructure.",
        status: "all"
    },
    {
        id: 4,
        companyName: "Tesla",
        position: "Software Engineer",
        location: "Nevada, USA",
        type: "Full-time",
        salary: "$125,000",
        description: "Develop software systems for electric vehicles.",
        status: "all"
    },
    {
        id: 5,
        companyName: "Spotify",
        position: "UI Designer",
        location: "Stockholm, Sweden",
        type: "Remote",
        salary: "$90,000",
        description: "Design intuitive user interfaces for streaming apps.",
        status: "all"
    },
    {
        id: 6,
        companyName: "Netflix",
        position: "Full Stack Developer",
        location: "Los Angeles, USA",
        type: "Full-time",
        salary: "$130,000",
        description: "Build and maintain streaming platform features.",
        status: "all"
    },
    {
        id: 7,
        companyName: "Meta",
        position: "React Developer",
        location: "New York, USA",
        type: "Full-time",
        salary: "$118,000",
        description: "Develop interactive social media features.",
        status: "all"
    },
    {
        id: 8,
        companyName: "Adobe",
        position: "Software Engineer",
        location: "San Jose, USA",
        type: "Full-time",
        salary: "$112,000",
        description: "Build creative software tools.",
        status: "all"
    }
];

let currentTab = "all";

const jobContainer = document.getElementById("jobContainer");
const totalCount = document.getElementById("totalCount");
const interviewCount = document.getElementById("interviewCount");
const rejectedCount = document.getElementById("rejectedCount");
const tabCount = document.getElementById("tabCount");
const emptyMessage = document.getElementById("emptyMessage");

function updateCounts() {
    totalCount.textContent = jobs.length;
    interviewCount.textContent = jobs.filter(j => j.status === "interview").length;
    rejectedCount.textContent = jobs.filter(j => j.status === "rejected").length;
}

