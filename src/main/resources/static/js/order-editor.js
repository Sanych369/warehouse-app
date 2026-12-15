function submitOrder() {
    if (!document.getElementById('newOrderForm').reportValidity()) return;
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

let goodsToNewOrderAdd = [];
const amountFormat = new Intl.NumberFormat('ru-RU', {maximumFractionDigits: 2});

function renderCatalogRow(body, good) {
    const row = body.insertRow();
    for (const value of [good.name, good.category?.name, amountFormat.format(good.salePrice), good.balance]) {
        row.insertCell().textContent = value;
    }
    const input = document.createElement('input');
    input.type = 'number';
    input.required = true;
    input.min = input.step = input.value = '1';
    input.max = good.balance;
    input.setAttribute('aria-label', 'Количество — ' + good.name);
    row.insertCell().append(input);

    const add = document.createElement('button');
    add.className = 'add-button';
    add.disabled = good.balance < 1;
    add.textContent = add.disabled ? 'Нет в наличии' : 'Добавить';
    add.onclick = () => {
        const item = goodsToNewOrderAdd.find(x => x.goodId === good.id);
        const quantity = (item?.quantity || 0) + input.valueAsNumber;
        input.setCustomValidity(quantity > good.balance ? 'С учётом заказа доступно ещё ' + Math.max(0, good.balance - (item?.quantity || 0)) : '');
        if (!input.reportValidity()) return;
        const line = {goodId: good.id, name: good.name, price: good.salePrice, balance: good.balance, quantity};
        if (item) Object.assign(item, line);
        else goodsToNewOrderAdd.push(line);
        input.value = '1';
        updateOrderDetailsWithGoods();
    };
    input.oninput = () => input.setCustomValidity('');
    row.insertCell().append(add);
}

function updateOrderDetailsWithGoods() {
    const body = document.querySelector('#newOrderDetailsTable tbody');
    body.replaceChildren();
    for (const item of goodsToNewOrderAdd) {
        const row = body.insertRow();
        row.insertCell().textContent = item.name;
        const input = document.createElement('input');
        input.type = 'number';
        input.min = input.step = '1';
        input.max = item.balance;
        input.required = true;
        input.value = item.quantity;
        input.setAttribute('aria-label', 'Количество — ' + item.name);
        row.insertCell().append(input);
        const sum = row.insertCell();
        sum.textContent = amountFormat.format(item.price * item.quantity);
        input.oninput = () => {
            if (!input.validity.valid) return;
            item.quantity = input.valueAsNumber;
            sum.textContent = amountFormat.format(item.price * item.quantity);
            refreshTotals();
        };
        const remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'delete-button';
        remove.textContent = 'Удалить';
        remove.onclick = () => {
            goodsToNewOrderAdd = goodsToNewOrderAdd.filter(x => x !== item);
            updateOrderDetailsWithGoods();
        };
        row.insertCell().append(remove);
    }
    refreshTotals();
}

function refreshTotals() {
    const count = goodsToNewOrderAdd.reduce((n, x) => n + x.quantity, 0);
    const total = goodsToNewOrderAdd.reduce((n, x) => n + x.price * x.quantity, 0);
    const label = count ? count + ' шт. · Итого ' + amountFormat.format(total) : 'Товары пока не выбраны';
    document.querySelectorAll('.draft-total').forEach(el => el.textContent = label);
    document.querySelector('#newOrderForm .btn-success').disabled = !count;
}
