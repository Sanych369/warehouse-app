function prevOrdersPage() {
    if (currentOrdersPage <= 0) return;
    currentOrdersPage--;
    applyFilters();
}

function nextOrdersPage() {
    if (currentOrdersPage >= totalOrdersPages - 1) return;
    currentOrdersPage++;
    applyFilters();
}

function setAmountOrdersPerPage(amount) {
    amountPerPage = amount;
    currentOrdersPage = 0;
    applyFilters();
}

function prevGoodsPage() {
    if (currentGoodsPage <= 0) return;
    currentGoodsPage--;
    applyGoodsSearch();
}

function nextGoodsPage() {
    if (currentGoodsPage >= totalGoodsPages - 1) return;
    currentGoodsPage++;
    applyGoodsSearch();
}

function setAmountGoodsPerPage(size) {
    amountGoodsPerPage = size;
    currentGoodsPage = 0;
    applyGoodsSearch();
}

function prevNewOrderGoodsPage() {
    if (currentNewOrdersGoodsPage <= 0) return;
    currentNewOrdersGoodsPage--;
    applyNewOrdersGoodsSearch();
}

function nextNewOrderGoodsPage() {
    if (currentNewOrdersGoodsPage >= totalNewOrderGoodsPages - 1) return;
    currentNewOrdersGoodsPage++;
    applyNewOrdersGoodsSearch();
}

function setAmountNewOrderGoodsPerPage(size) {
    amountNewOrderGoodsPerPage = size;
    currentNewOrdersGoodsPage = 0;
    applyNewOrdersGoodsSearch();
}
