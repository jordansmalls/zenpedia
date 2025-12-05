<h1 align="center">Zenpedia<br> a Better Wikipedia Experience</h1>

<p align="center">
    <img src="./demo.gif" width=600 alt="Demo usage of Zenpedia" />
</p>

<p align="center">Zenpedia is a simple and fast web application designed to fetch Wikipedia articles, strip away clutter (sidebars, navigation, infoboxes, etc.), and display only the core content for a focused, minimal, "zen" reading experience. This project is split into a pure JavaScript/HTML frontend and a lightweight Express.js backend.</p>

<p align="center">
  <a href="#features">Features</a> •
  <a href="#getting-started">Getting Started</a> •
  <a href="#technical-stack">Technical Stack</a> •
  <a href="#development--configuration">Dev & Config</a> •
  <a href="#project-philosophy-and-roadmap">Project Roadmap</a> •
  <a href="#contributing">Contributing</a>
</p>

---

## Features

  * **Clutter Free Reading:** Removes intrusive elements like infoboxes, sidebars, table of contents, and metadata.

  * **Adaptive Theme Support:** Respects user system preferences to automatically switch between Light Mode and Dark Mode, adhering to the principle of reducing eye strain based on ambient light conditions.

  * **Fast API:** Dedicated backend for scraping and cleaning HTML content quickly.

  * **URL Quick Fill:** Provides instant article loading by accepting the full Wikipedia URL in the input field and immediately fetching the cleaned content.

  * **Fully Responsive Design:** Ensures an optimized and clean reading experience across all device sizes (desktop, tablet, and mobile).

  * **Open Source:** Built for the community—contributions are welcome\!

## Getting Started

Follow these steps to set up and run Zenpedia locally.

### Prerequisites

You will need the following installed on your machine:

  * [nodejs](https://nodejs.org/) (version 22.13 or higher)
  * npm (comes with Node.js)

### 1\. Clone the Repository

```bash
git clone https://www.github.com/jordansmalls/zenpedia
cd zenpedia
```

### 2\. Configure the Backend

The backend uses environment variables for configuration.

1.  **Create `.env`:** Copy the contents of the provided `.env.example` file into a new file named `.env` in the root directory.

    ```bash
    cp .env.example .env
    ```

2.  **Customize `.env`:** Review and modify the following values in your new `.env` file:

    | Variable | Default | Description |
    | :--- | :--- | :--- |
    | `PORT` | `3000` | The port the Express server will run on. |
    | `FRONTEND_PORT` | `5500` | The port your `index.html` file is being served on (e.g., by VS Code Live Server). **Crucial for CORS.** |
    | `NODE_ENV` | `development` | Should be `development` for local testing. |

### 3\. Install Dependencies and Run

Install dependencies for the backend and start the server:

```bash
# Install backend dependencies
npm install

# Start the Express server
npm start
```

### 4\. Run the Frontend

The frontend is a static HTML/JS/CSS application.

**You must expose the `client/index.html` file to a port.** The backend is configured via CORS to allow the port specified by the `FRONTEND_PORT` in your `.env` file.

**Recommended Method:** Use the **Live Server** extension in VS Code, which typically serves the file on `http://127.0.0.1:5500`.

Open your browser and navigate to the local URL where you are hosting `client/index.html`.

-----

## Technical Stack

The Zenpedia application is built with a focus on simplicity, performance, and security.

* **Frontend:** Vanilla JavaScript, HTML, CSS (static files served separately).
* **Backend Core:** **Node.js** with **Express.js**
* **API Client:** **Axios** (Promise based HTTP client for making requests to external services like Wikipedia).
* **Configuration:** **Dotenv** (Loads environment variables from `.env` files).
* **Security & Middleware:**
    * **Helmet** (A collection of middleware to help secure the Express app by setting various HTTP headers).
    * **CORS** (Enables Cross-Origin Resource Sharing).
    * **express-rate-limit** (Protects the API from excessive requests and abuse).
* **Development Tools:**
    * **Nodemon** (Automatically restarts the node application when file changes are detected).
    * **Prettier** (Code formatter to ensure consistent style across contributions).
    * **Morgan** (HTTP request logger middleware for better debugging and development logging).
* **Package Manager:** **npm/pnpm**.

## Development & Configuration

### Rate Limiting

The API implements strict rate limiting to protect the free tiered hosting environment and prevent abuse:

1.  **Short Term Limit:** 15 requests per minute per IP. (Prevents rapid-fire use)
2.  **Daily Limit:** 100 requests per 24 hours per IP. (Protects hosting costs)

### CORS (Cross-Origin Resource Sharing)

The backend's CORS configuration is dynamic:

  * **Development:** Accepts requests from the origin specified by the **`FRONTEND_PORT`** environment variable on both `localhost` and `127.0.0.1`.
  * **Production:** Strictly limits requests to the deployed domain: `https://zenpedia.netlify.app`.

### Code Formatting

This project uses **Prettier** for code formatting. Please ensure your code conforms to the project's style:

| Setting | Value |
| :--- | :--- |
| **Quotes** | Double Quotes (`"..."`) |
| **Indentation** | 4 Spaces |
| **Semicolons** | Required (`true`) |

-----


## Project Philosophy and Roadmap

This project is built with a focus on maintainability, readability, and a mindful user experience.

### Developer Notes

These are internal notes on the current project structure and design choices:

* **Configuration:** The project uses an `.env` file for local development configuration. Please ensure you copy `.env.example` to `.env` to run the application locally.
* **File Structure:** Application logic has been separated into dedicated directories (controllers, utils, routes) instead of using a single compact file structure. This is designed to ensure ease of understanding and smooth feature implementation in the future.
* **Default Color Scheme:** By default, the color scheme respects the user's system settings (prefers-color-scheme). This aligns with the philosophy that the optimal setup should adapt to a user's natural clock, time of day, and surroundings. Studies suggest using dark or light mode in appropriate settings can help **reduce long-term eye strain**, and I aim to help normalize this adaptive behavior where possible.

### Future Improvements and Optimizations (Roadmap)

The following items are potential features for future development.

* **Bring in Authorization:**
  * Personalization & Content Management:
    * **Reading History**: Track all articles a user has cleaned and viewed. This allows them to quickly resume reading or find an article they previously accessed.

    * **Custom Defaults**: Allow users to save their preferred cleaning settings (e.g., "Always remove images," "Use Sans-Serif font") so that every article they open loads instantly with their optimal view.

    * **Highlights/Annotations**: Enable users to add private, markdown-formatted notes associated with specific articles, or highlight useful excerpts. This is incredibly useful for deep researchers or students.

    * **Reading Lists / Collections**: Users can organize bookmarked articles into themed lists (ex: "History of Computing," "Biology Topics").

  * Customization & Collaboration:
    * **Shared Highlights**: Allow users to make their highlights public and optionally share them with specific groups or links, turning passive reading into a social study tool.

    * **Custom CSS/Theming**: Store a small block of user defined CSS in the database, allowing advanced users to completely customize the look of their Zenpedia experience beyond light/dark mode.

    * **Profile & Stats**: Display reading statistics, such as "Articles read this month," "Top subjects read," or streaks for consecutive daily reading.

    * **API Key Generation (Advanced)**: If deployed still on a platform that offers free usage tiers, unique API keys can be issued to authenticated users to provide a higher rate limits than the public, unauthenticated limit.


* **Styling Consistency:**
    * Bring in a **CSS Reset** or **Normalize.css** stylesheet to systematically reset all remaining default Wikipedia styling received from the API response.
    * Improve the core CSS styling to account for a wider variety of styles present in Wikipedia articles (recognizing there is no universal style sheet due to Wikipedia's complex nature).
* **User Experience (UX) Enhancements:**
    * **Theme Toggle:** Add an explicit light mode/dark mode button for users to toggle the theme manually, even though the default respects system settings.
    * **Font Settings:** Add a setting for users to toggle between a sans-serif font or a traditional serif font for the article content.
* **Link Handling:** Improve how citation links are handled, particularly ensuring they render correctly in list sections and that clicking on them within articles is properly managed.

---

## Contributing

Zenpedia is open for and welcomes contributions\!

1.  Fork the repository.
2.  Create a new branch (`git checkout -b feature/amazing-feature`).
3.  Commit your changes (`git commit -m 'Add amazing feature'`).
4.  Push to the branch (`git push origin feature/amazing-feature`).
5.  Open a Pull Request.

Please ensure your code passes linting/formatting checks before submitting\.

## License

This project is licensed under the **[MIT License](./LICENSE)**.