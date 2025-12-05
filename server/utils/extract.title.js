/**
 * @description Extracts a human readable title from the URL path. Assumes the title is the last segment of the URL path, decodes URL-encoded characters, and replaces underscores with spaces. Returns null if the URL is invalid.
 * @param {string} url - the URL string to extract the title from (ex: 'https://en.wikipedia.org/wiki/Artificial_intelligence').
 * @returns {string | null} - the extracted title or null if the URL is invalid.
 */

const extractTitle = function (url) {
    try {
        const urlParts = new URL(url).pathname.split("/");
        // The title is typically the last segment after /wiki/
        const title = urlParts[urlParts.length - 1];
        return decodeURIComponent(title).replace(/_/g, " ");
    } catch (err) {
        console.error("INVALID URL:", err);
        return null;
    }
};

export default extractTitle;
