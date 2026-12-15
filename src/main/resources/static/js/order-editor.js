function submitOrder() {
    const companyId = document.getElementById('companySelect').value;
    if (!companyId) {
        alert('Выберите компанию!');
        return;
    }

    if (goodsToNewOrderAdd.length === 0) {
        alert('Добавьте хотя бы один товар.');
        return;
    }

    const createOrderDto = {
        companyId: parseInt(companyId, 10),
        goodOrders: goodsToNewOrderAdd.map(item => ({
            goodId: item.goodId,
            quantity: item.quantity,
        })),
    };

    postOrder('/orders/create', createOrderDto).then(() => {
        alert('Заказ успешно создан!');
        goodsToNewOrderAdd = [];
        document.getElementById('newOrderDetailsModal').style.display = 'none';
        renderNewAddedGoods();
        updateOrderDetailsWithGoods();
        if (document.body.dataset.refreshOrders) applyFilters();
    }, showOrderError);
}

function saveAllChanges() {
    if (changesQueue.length === 0) {
        alert('Нет изменений для сохранения.');
        viewOrderDetails(currentOrderId);
    } else {
        postOrder('/orders/change', changesQueue).then(() => {
            alert('Изменения сохранены');
            changesQueue = [];
            viewOrderDetails(currentOrderId);
        }, showOrderError);
    }
}

function deleteGoods(goodsId) {
    postOrder(`/orders/delete-good?ordersGoodsId=${goodsId}`).then(() => {
        alert('Товар успешно удалён');
        viewOrderDetails(currentOrderId);
    }, showOrderError);
}

function confirmAddGoods() {
    if (goodsToAdd.length === 0) {
        alert('Нет изменений для сохранения.');
        return;
    }

    postOrder('/orders/add-goods', goodsToAdd).then(() => {
        alert('Изменения успешно сохранены!');
        goodsToAdd = [];
        renderAddedProducts();
        closeAddGoodForm();
        toggleAddGoodFormVisibility();
    }, showOrderError);
}
