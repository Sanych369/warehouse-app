function renderOrderItems(items) {
    const tbody = document.querySelector('#orderGoodsTable tbody');
    tbody.replaceChildren();

    for (const item of items) {
        const row = tbody.insertRow();
        row.insertCell().textContent = item.goodName;

        const quantity = document.createElement('input');
        quantity.type = 'number';
        quantity.min = '1';
        quantity.step = '1';
        quantity.value = item.quantity;
        quantity.addEventListener('change', () => {
            if (quantity.reportValidity() && quantity.value !== '') {
                queueQuantityChange(item.id, quantity.valueAsNumber);
            }
        });
        row.insertCell().append(quantity);

        row.insertCell().textContent = item.sum;

        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'delete-button';
        button.textContent = 'Удалить';
        button.addEventListener('click', () => deleteGoods(item.id));
        row.insertCell().append(button);
    }
}
