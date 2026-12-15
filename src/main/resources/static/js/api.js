async function getJson(url) {
    const response = await fetch(url);
    if (!response.ok) {
        const error = await response.json().catch(() => null);
        throw new Error(error?.message || `HTTP ${response.status}`);
    }
    return response.json();
}
