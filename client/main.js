const form = document.getElementById('urlForm');
const urlInput = document.getElementById('wikiUrl');
const articleContainer = document.getElementById('article-container');
const loadingMessage = document.getElementById('loading-message');
const errorMessage = document.getElementById('error-message');

/**
 * @description Executes the main article fetching and display logic.
 * @param {string} wikiUrl - The full Wikipedia URL to fetch.
 */

const fetchAndDisplayArticle = async (wikiUrl) => {

    console.log(`hey. it's a simple and fast tool to read wikipedia. feel free to contribute to the project https://www.github.com/jordansmalls/zenpedia`)


    // TODO: === UPDATE WITH DEPLOYED BACKEND  === //
    const backendUrl = `http://localhost:3000/api/article?wikiUrl=${encodeURIComponent(wikiUrl)}`;


    articleContainer.innerHTML = '';
    errorMessage.classList.add('hidden');
    loadingMessage.classList.remove('hidden');

    urlInput.value = wikiUrl;

    try {
        const response = await fetch(backendUrl);

        if (!response.ok) {
            const contentType = response.headers.get("content-type");
            let errorData = { message: 'Failed to fetch article from API.' };

            if (contentType && contentType.indexOf("application/json") !== -1) {
                 errorData = await response.json();
            }

            throw new Error(errorData.message || 'Failed to fetch article from API.');
        }

        const data = await response.json();
        const { title, htmlContent } = data;


        const titleElement = document.createElement('h1');
        titleElement.textContent = title;
        articleContainer.prepend(titleElement);

        // Inject the raw HTML content into a temporary container
        const contentWrapper = document.createElement('div');
        contentWrapper.innerHTML = htmlContent;

        const wikiContent = contentWrapper.querySelector('.mw-parser-output');

        // --- CONTENT CLEANUP AND LINK PROCESSING ---
        if (wikiContent) {
            const elementsToRemove = [
                '.infobox',
                '.toc',
                '.navbox',
                '.mbox',
                '.mw-editsection',
                '#siteSub',
                '#contentSub',
                '.metadata',
                '.mw-indicators',
                'hr',
                '.shortdescription',
                'style',
                '.mw-references-columns',
            ];

            elementsToRemove.forEach(selector => {
                wikiContent.querySelectorAll(selector).forEach(el => el.remove());
            });

            // Replace the complex wrapper div's around headings (.mw-heading) with just the inner heading
            wikiContent.querySelectorAll('.mw-heading').forEach(wrapper => {
                const heading = wrapper.querySelector('h2, h3, h4, h5, h6');
                if (heading) {
                    wrapper.parentNode.replaceChild(heading, wrapper);
                } else {
                    wrapper.remove();
                }
            });


            const links = wikiContent.querySelectorAll('a');
            links.forEach(link => {
                const href = link.getAttribute('href');

                // Check for relative Wikipedia links (starting with /wiki/)
                if (href && href.startsWith('/wiki/')) {
                    link.setAttribute('href', `https://en.wikipedia.org${href}`);

                    // Set target="_blank" to open in a new tab
                    link.setAttribute('target', '_blank');
                } else if (href && href.startsWith('http')) {
                    // Set target="_blank" for all external absolute links too
                    link.setAttribute('target', '_blank');
                }
            });

            // Inject the cleaned-up article content
            articleContainer.innerHTML = '';
            articleContainer.appendChild(titleElement);
            articleContainer.innerHTML += wikiContent.innerHTML;
        } else {
             articleContainer.innerHTML = '';
             articleContainer.appendChild(titleElement);
             articleContainer.innerHTML += contentWrapper.innerHTML;
        }

    } catch (err) {
        console.error("Fetch error:", err);
        let displayMessage = err.message;
        if (displayMessage.includes("Failed to fetch")) {
            displayMessage = "Network error: Could not connect to the backend API.";
        }
        errorMessage.textContent = `Error: ${displayMessage}`;
        errorMessage.classList.remove('hidden');
    } finally {
        loadingMessage.classList.add('hidden');
    }
}

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const wikiUrl = urlInput.value;

    if (wikiUrl.trim()) {
        await fetchAndDisplayArticle(wikiUrl);
    }
});
