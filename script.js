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

function renderJobs() {
    jobContainer.innerHTML = "";

    const filtered = currentTab === "all"
        ? jobs
        : jobs.filter(job => job.status === currentTab);

    tabCount.textContent = filtered.length + " Jobs";

    if (filtered.length === 0) {
        emptyMessage.classList.remove("hidden");
    } else {
        emptyMessage.classList.add("hidden");
    }

    filtered.forEach(job => {
        const card = document.createElement("div");
        card.className = "bg-gray-50 p-4 rounded-xl shadow";

        card.innerHTML = `
            <h3 class="text-lg font-bold">${job.companyName}</h3>
            <p class="font-semibold">${job.position}</p>
            <p>${job.location}</p>
            <p>${job.type}</p>
            <p>${job.salary}</p>
            <p class="text-sm text-gray-600 mb-3">${job.description}</p>

            <div class="flex gap-2 flex-wrap">
                <button onclick="updateStatus(${job.id}, 'interview')" 
                    class="bg-blue-500 text-white px-3 py-1 rounded">
                    Interview
                </button>

                <button onclick="updateStatus(${job.id}, 'rejected')" 
                    class="bg-red-500 text-white px-3 py-1 rounded">
                    Rejected
                </button>

                <button onclick="deleteJob(${job.id})" 
                    class="bg-gray-700 text-white px-3 py-1 rounded">
                    Delete
                </button>
            </div>
        `;

        jobContainer.appendChild(card);
    });

    updateCounts();
}

function updateStatus(id, status) {
    const job = jobs.find(j => j.id === id);

    if (job.status === status) {
        job.status = "all";
    } else {
        job.status = status;
    }

    renderJobs();
}

function deleteJob(id) {
    const index = jobs.findIndex(j => j.id === id);
    jobs.splice(index, 1);
    renderJobs();
}

document.querySelectorAll(".tabBtn").forEach(btn => {
    btn.addEventListener("click", function () {
        currentTab = this.dataset.tab;
        renderJobs();
    });
});

renderJobs();