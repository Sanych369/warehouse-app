async function getJson(url) {
    const response = await fetch(url);
    if (!response.ok) {
        const error = await response.json().catch(() => null);
        throw new Error(error?.message || `HTTP ${response.status}`);
    }
    return response.json();
}

async function postOrder(url, data) {
    const options = {method: 'POST', redirect: 'error'};
    if (data !== undefined) {
        options.headers = {'Content-Type': 'application/json'};
        options.body = JSON.stringify(data);
    }
    const response = await fetch(url, options);
    if (![200, 201, 204].includes(response.status)) {
        const error = await response.json().catch(() => null);
        throw new Error(error?.message || `HTTP ${response.status}`);
    }
}

function showOrderError(error) {
    alert(error.message || 'Не удалось выполнить запрос.');
}
