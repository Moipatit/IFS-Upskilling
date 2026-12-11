// Local course knowledge base
const courses = [
    {
        title: "Introduction to JavaScript",
        description: "Learn the fundamentals of JavaScript, including variables, functions, arrays, objects and DOM manipulation.",
        level: "Beginner",
        skills: ["JavaScript", "Programming", "DOM Manipulation"]
    },
    {
        title: "React Development",
        description: "Learn how to build interactive user interfaces using React, components, props, state and hooks.",
        level: "Intermediate",
        skills: ["React", "JavaScript", "Components", "Hooks"]
    },
    {
        title: "Introduction to Artificial Intelligence",
        description: "Explore artificial intelligence concepts, machine learning fundamentals and practical AI applications.",
        level: "Beginner",
        skills: ["AI", "Machine Learning", "Python"]
    },
    {
        title: "Software Testing",
        description: "Understand software testing principles, test cases, debugging and automated testing techniques.",
        level: "Intermediate",
        skills: ["Testing", "Debugging", "Quality Assurance"]
    },
    {
        title: "Database Management and SQL",
        description: "Learn relational database concepts, SQL queries, database design and data management.",
        level: "Beginner",
        skills: ["SQL", "Databases", "Database Design"]
    }
];

// Retrieve the courses that match the user's question
function retrieveCourses(question){
    const searchTerm = question.toLowerCase().split(/\s+/).map(word => word.replace(/[^\w]/g, ""));

    // Remove words that won't help with searching
    const stopWords =  ["which", "what", "are", "the", "is", "a", "an", "about", "teach", "learn", "courses", "course"];
    const keywords = searchTerm.filter(word => word.length > 2 && !stopWords.includes(word));

    // Find courses that have a matching keyword
    const matchingCourses = courses.filter(course => {
        //combine the course information into one string
        const courseContent = `${course.title} ${course.description} ${course.level} ${course.skills.join(" ")}`.toLowerCase();

        // Extract words from the course information and count how many keywords match
        const courseWords = courseContent.match(/\b[\w]+\b/g) || [];
        const matchCount = keywords.filter(keyword => courseWords.includes(keyword)).length;

        //Require at least 2 matches for questions that have multiple keywords
        const minimumMatches = keywords.length > 1 ? 2 : 1;

        return matchCount >= minimumMatches;
    });

    // Return the top 3 matching courses
    return matchingCourses.slice(0, 3);
}


// Generate a natural-language response using retrieved courses
function generateResponse(question) {

    // Fetch the relevant courses and handle cases where no courses are found
    const matchingCourses = retrieveCourses(question);
    if (matchingCourses.length === 0) {
        return "I could not find a matching course. Try asking about JavaScript, React, AI, testing, or databases.";
    }

    // Start building the assistant's response
    let response = "I found the following courses that may interest you:\n\n";
    matchingCourses.forEach(course => {
        response += `Course: ${course.title}\n`;
        response += `Description: ${course.description}\n`;
        response += `Level: ${course.level}\n`;
        response += `Skills: ${course.skills.join(", ")}\n\n`;
    });

    // Return the completed response
    return response;
}

// The application's monitoring metrics
const metrics = {
    totalQuestions: 0,
    lastResponseTime: 0,
    cacheHits: 0,
    errors: 0
};

// Update the monitoring dashboard
function updateDashboard(){
    document.getElementById("total-questions").textContent = metrics.totalQuestions;
    document.getElementById("response-time").textContent = `${metrics.lastResponseTime} ms`;
    document.getElementById("cache-hits").textContent = metrics.cacheHits;
    document.getElementById("error-count").textContent = metrics.errors;
}

// Records a question and its response time
function recordQuestions(responseTime){
    metrics.totalQuestions++;
    metrics.lastResponseTime = responseTime;
    updateDashboard();
}

// Stores previously generated responses
const responseCache = {};

// Checks whether a question already has a cached response
function getCachedResponse(question){
    const cacheKey = question.trim().toLowerCase();

    // Check if the question exists in the cache
    if(Object.prototype.hasOwnProperty.call(responseCache, cacheKey)){
        metrics.cacheHits++;
        updateDashboard();
        return responseCache[cacheKey];
    }

    // Return null if no cached response exists
    return null;
}

// Saves a response in the cache 
function saveToCache(question, response){
    const cacheKey = question.trim().toLowerCase();
    responseCache[cacheKey] = response;
}

// Function to handle errors
function handleError(message){
    //increase the error count
    metrics.errors++;
    updateDashboard();

    //display the error message
    document.getElementById("response-container").textContent = message;
}

// Record the application activity
function logActivity(question, fromCache, responseTime, status){
    // Get the activity log container 
    const activityLog = document.getElementById("activity-log");

    //Remove the initial placeholder message
    if (activityLog.querySelector("p")?.textContent === "No activity yet."){
        activityLog.innerHTML = "";
    }

    // Create a new activity entry
    const logEntry = document.createElement("div");
    logEntry.classList.add("log-entry");

    // Create activity details
    const questionText = document.createElement("p");
    questionText.textContent = `Question: ${question}`;

    const cacheText = document.createElement("p");
    cacheText.textContent = `From Cache: ${fromCache ? "Yes" : "No"}`;

    const timeText = document.createElement("p");
    timeText.textContent = `Response Time: ${responseTime} ms`;

    const statusText = document.createElement("p");
    statusText.textContent = `Status ${status}`;

    // Add the details to the log entry
    logEntry.appendChild(questionText);
    logEntry.appendChild(cacheText);
    logEntry.appendChild(timeText);
    logEntry.appendChild(statusText);

    // Add the newest entry to the top
    activityLog.prepend(logEntry);
}

// Connect the assistant form to the application workflow
document.getElementById("question-form").addEventListener("submit", function(event){
    event.preventDefault();

    const question = document.getElementById("question-input").value.trim();

    // Start measuring response time
    const startTime = performance.now();

    // Handle an empty question
    if(!question){
        const responseTime = Math.round(performance.now() - startTime);
        recordQuestions(responseTime);
        handleError("Please enter a question before submitting.");
        logActivity("Empty question", false, responseTime, "Error");
        return;
    }

    try {
        // Check if the question has a cached response
        const cachedResponse = getCachedResponse(question);

        //Handle cached response
        if (cachedResponse !== null){
            const responseTime = Math.round(performance.now() - startTime);
            recordQuestions(responseTime);
            document.getElementById("response-container").textContent = "This response was fetched from the cache.\n\n" + cachedResponse;
            logActivity(question, true, responseTime, "success");
            return;
        }

        // Create a new response if no cached response exists and save it to the cache
        const response = generateResponse(question);
        saveToCache(question, response);

        //Calculate the response time
        const responseTime = Math.random(performance.now() - startTime);
        recordQuestions(responseTime)

        // Display the response
        document.getElementById("response-container").textContent = response;
        logActivity(question, false, responseTime, "success");

    } catch (error){
        const responseTime = Math.round(performance.now() - startTime);
        recordQuestions(responseTime);
        handleError("Sorry, something went wrong. Please try again.");
        logActivity(question, false, responseTime, "Error");
        console.error("Assistant error:", error);
    }
});