/**
 * fetchModel - Fetch a model from the web server.
 *
 * @param {string} url      The URL to issue the GET request.
 *
 */
async function fetchModel(url) {
  try {
    const res = await fetch(url);

    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    const models = await res.json();
    return models;
  } catch (err) {
    console.error("fetchModel error:", err);
    throw err;
  }
}

export default fetchModel;
