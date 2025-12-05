/**
 * @desc    ROOT request
 * @route   GET /
 * @access  PUBLIC
 * @return  {object} - JSON containing HTTP status code, github repo URL and twitter url
 */

export const root = (req, res) => {
    try {
        // TODO: consider returning to landing page => res.redirect("https://zenpedia.netlify.app")
        return res.status(200).json({
            status: 200,
            githubRepo: "https://www.github.com/jordansmalls/zenpedia",
            contact: "https://www.x.com/@jsmallsdev",
        });
    } catch (err) {
        console.error("There was an error on the ROOT request:", err);
        return res.status(500).json({ message: "Internal Server Error" });
    }
};

/**
 * @desc    Hello request
 * @route   GET /hello
 * @access  PUBLIC
 * @return  {object} - simple JSON object response for anyone fiddling with the API service
 */

export const hello = (req, res) => {
    try {
        return res.status(200).json({ hello: "world" });
    } catch (err) {
        console.error("There was an error on the hello GET request:", err);
        return res.status(500).json({ message: "Internal Server Error" });
    }
};

/**
 * @desc    Health Check
 * @route   GET /server/health
 * @access  PUBLIC
 * @return  {object} - JSON containing information for: status, timestamp, server uptime, memory usage and current version of node running
 */

export const healthCheck = (req, res) => {
    try {
        return res.status(200).json({
            status: 200,
            timestamp: new Date().toISOString(),
            uptime: process.uptime(),
            memory: process.memoryUsage(),
            node_version: process.version,
        });
    } catch (err) {
        console.error(
            "There was an error on the healthCheck GET request:",
            err,
        );
        return res.status(500).json({ message: "Internal Server Error" });
    }
};
