// Selecting the HTML elements
const questionForm = document.getElementById("question-form");
const questionInput = document.getElementById("question-input");
const responseText = document.getElementById("response-text");
const retrievedContext = document.getElementById("retrieved-context");
const augmentedPrompt = document.getElementById("augmented-prompt");
const submitButton = document.getElementById("submit-button");

//Handle form submission
questionForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    // Getting the user's question
    const question = questionInput.value.trim();

    // Checking the user has actually submitted a question
    if(!question){
        return;
    }

    // Sending the question to the Express api
    try {
        submitButton.disabled = true;
        submitButton.textContent = "Thinking...";

        const response = await fetch("/api/ask", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ question })
        });
        
        const result = await response.json();

        if(!response.ok){
            throw new Error(result.error || "Something went wrong.");
        }

        // Displaying the assistant's response
        responseText.textContent = result.response;

        //Displaying the retrieved course information
        retrievedContext.textContent = result.retrievedChunks.map(item => {
            return `${item.chunk.courseTitle} (${item.chunk.type})\n${item.chunk.content}`;
        })
        .join("\n\n");

        //Displaying the augmented prompt
        augmentedPrompt.textContent = result.augmentedPrompt;

    } catch (error){
        console.error("Error", error);
        responseText.textContent = error.message || "Unable to connect to the assistant. Please try again.";
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Ask Assistant";
    }


});