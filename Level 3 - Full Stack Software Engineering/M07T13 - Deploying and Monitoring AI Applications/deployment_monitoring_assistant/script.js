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
    const searchTerm = question.toLowerCase().split(/\s+/);

    // Remove words that won't help with searching
    const stopWords = ["which", "what", "are", "the", "is", "a", "an", "about", "teach", "learn"];
    const keywords = searchTerm.filter(word => word.length > 2 && !stopWords.includes(word));

    // Find courses that have a matching keyword
    const matchingCourses = courses.filter(course => {
        //combine the course information into one string
        const courseContent = `${course.title} ${course.description} ${course.level} ${course.skills.join(" ")}`.toLowerCase();

        return keywords.some(keyword => courseContent.includes(keyword));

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