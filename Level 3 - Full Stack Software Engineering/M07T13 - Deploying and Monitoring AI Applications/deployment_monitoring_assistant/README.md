# Deployment Monitoring Assistant

## Project Overview

The Deployment Monitoring Assistant is a browser-based AI Course Assistant that demonstrates basic deployment monitoring concepts, response caching, activity logging and error handling.

The application uses a local course knowledge base and a mock AI response generator to answer questions about available courses. It does not require an external AI API or API keys.

## Features

- **Local Course Knowledge Base:** Stores information about five courses, including descriptions, difficulty levels and skills.
- **Course Retrieval:** Uses keyword matching to identify relevant courses based on user questions.
- **Mock AI Responses:** Generates natural-language responses using retrieved course information.
- **Monitoring Dashboard:** Tracks total questions asked, last response time, cache hits and errors.
- **Response Caching:** Stores previously generated responses to avoid repeating retrieval work.
- **Friendly Error Handling:** Displays helpful messages when users submit empty questions or unexpected errors occur.
- **Activity Logging:** Records questions, cache usage, response times and request statuses.
- **Production Readiness Report:** Explains monitoring, caching, error handling and the differences between a mock and production AI application.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Browser DOM API

## Project Structure

```text
deployment_monitoring_assistant/
│
├── index.html
├── styles.css
├── script.js
└── README.md
```

## How to Run the Application

1. Download or clone the project repository.
2. Open the `deployment_monitoring_assistant` folder.
3. Open `index.html` in a web browser.
4. Enter a question into the assistant's text area.
5. Click **Ask Assistant** to receive a response.

No additional dependencies, backend server or API configuration are required.

## Monitoring Metrics

The application tracks four monitoring metrics:

| Metric | Description |
|---|---|
| Total Questions Asked | Tracks the number of submitted questions. |
| Last Response Time | Measures the time taken to generate or retrieve the latest response. |
| Cache Hits | Counts responses retrieved from the cache. |
| Errors | Tracks invalid requests and unexpected application errors. |

## Caching Strategy

The application uses a JavaScript object to store previously generated responses.

Questions are converted to lowercase and trimmed before being used as cache keys. When a repeated question is submitted, the application retrieves the saved response rather than repeating the course retrieval process.

## Error Handling

The application validates user input and prevents empty questions from being processed. Friendly error messages are displayed when invalid input or unexpected errors occur.

## Limitations

This project uses a local knowledge base and a mock AI response generator rather than a real AI model.

It does not use a deployed database, external AI API, authentication system or production hosting infrastructure.

A production implementation would require additional security controls, infrastructure, persistent storage, scalable monitoring and integration with a real AI service.

## Conclusion

This project demonstrates how basic monitoring, caching, activity logging and error handling can improve the reliability and performance of an AI-style application. It also provides an introduction to concepts involved in preparing applications for production deployment.