import axios from "axios";
import extractTitle from "../utils/extract.title.js";

/**
 * @desc    Fetch Wikipedia HTML content query
 * @route   GET /api/article?:wikiUrl
 * @access  PUBLIC
 * @return  {object} - JSON containing wikipedia article title and selected HTML content from their API response
 */

export const fetchArticle = async (req, res) => {
    const wikiUrl = req.query.wikiUrl;

    if (!wikiUrl) {
        return res.status(400).json({ message: "Missing wikiUrl parameter." });
    }

    const title = extractTitle(wikiUrl);

    if (!title) {
        return res
            .status(400)
            .json({ message: "Invalid Wikipedia URL provided." });
    }

    const WIKIPEDIA_API_URL = "https://en.wikipedia.org/w/api.php";

    try {
        const response = await axios.get(WIKIPEDIA_API_URL, {
            params: {
                action: "parse",
                page: title,
                format: "json",
                prop: "text",
            },
            headers: {
                "User-Agent":
                    "Zen-Wikipedia-Viewer/1.0 (contact: jsmallsdev@gmail.com)",
            },
        });

        const htmlContent = response.data.parse.text["*"];

        return res.status(200).json({
            title: response.data.parse.title,
            htmlContent: htmlContent,
        });
    } catch (err) {
        console.error("ERROR FETCHING WIKIPEDIA ARTICLE:", err);
        return res
            .status(500)
            .json({ messgage: "Could not fetch Wikipedia article content." });
    }
};
