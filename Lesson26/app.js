const ORDER_STATUSES = {
  received: 'Received',
  preparing: 'Preparing',
  ready: 'Ready',
  served: 'Served',
};

let ORDERS = [];

const form = document.getElementById('order-form');
const nameInput = document.getElementById('name-input');
const orderInput = document.getElementById('order-input');
const totalOrders = document.getElementById('total-orders');
const activeOrders = document.getElementById('active-orders');
const servedOrders = document.getElementById('served-orders');
const ordersList = document.getElementById('orders-list');

const statusMessage = document.getElementById('status-message');

/*
1. User goes to the web page and enters name and order details in the form
2. User  clicks the submit button on the form
3. JS receives form data, validate the data, and shows errors in the data does not meet requirements
4. Store order data in the ORDERS array
5. Display UI for the newly added order (card, name, order details, update status button, delete button)
6. Update the statistics based on the order received

*/

function transitonStatus(status) {
  switch (status) {
    case ORDER_STATUSES.received:
      return ORDER_STATUSES.preparing;
    case ORDER_STATUSES.preparing:
      return ORDER_STATUSES.ready;
    case ORDER_STATUSES.ready:
      return ORDER_STATUSES.served;
    case ORDER_STATUSES.served:
      console.warn(`[Unsupported transition requested]: from ${status}`);
      return ORDER_STATUSES.served;
  }
}

function handleFormSubmit(event) {
  event.preventDefault();
  const nameValue = nameInput.value.trim();
  const orderValue = orderInput.value.trim();
  // TODO: add regex to validate nameValue and orderValue input (should only allow letters and common punctuation chars)
  if (nameValue.length < 1 && orderValue.length < 10) {
    statusMessage.textContent =
      'Name should be at least 1 char and order must be at least 10 chars.';
    return;
  }
  const newOrder = {
    id: Date.now(),
    name: nameValue,
    order: orderValue,
    status: ORDER_STATUSES.received,
  };
  ORDERS.push(newOrder);
  displayOrder(newOrder);
  updateStats()
  // TODO: validate the inputs, create a new order object, add it to ORDERS and show it
}

function handleOrderStatusChange(orderId) {
  // TODO: move the order to the next status (Received -> Preparing -> Ready -> Served)
  for (let i = 0; i < ORDERS.length; i++) {
    if (ORDERS[i].id === orderId) {
      const newState = transitonStatus(ORDERS[i].status);
      ORDERS[i].status = newState;
      updateOrderDetails(ORDERS[i]);
      updateStats();
    }
  }
}

function updateOrderDetails(order) {
  // TODO: update the status text of the order card in the DOM
  const statusText = document.getElementById(order.id);
  statusText.textContent = order.status;
}

function updateStats() {
  // TODO: update total, active and served order counts
  totalOrders.textContent = ORDERS.length;
  activeOrders.textContent = ORDERS.filter(order => order.status !== ORDER_STATUSES.served).length;
  servedOrders.textContent = ORDERS.filter(order => order.status === ORDER_STATUSES.served).length;
}

function deleteOrder(orderId) {
  // Delete the order
}

function displayOrder(orderToShow) {
  // TODO: build the order card (li) with createElement and append it to ordersList
  const card = document.createElement('li');

  const name = document.createElement('h3');
  name.textContent = orderToShow.name;
  const status = document.createElement('h4');
  status.textContent = orderToShow.status;
  status.id = orderToShow.id;

  const text = document.createElement('p');
  text.textContent = orderToShow.order;

  const updateStatusButton = document.createElement('button');
  updateStatusButton.textContent = 'Update Status';
  updateStatusButton.addEventListener('click', () =>
    handleOrderStatusChange(orderToShow.id),
  );

  const deleteButton = document.createElement('button');

  deleteButton.textContent = 'Delete Order';
  deleteButton.addEventListener('click', () => deleteOrder(orderToShow.id));

  card.appendChild(name);
  card.appendChild(status);
  card.appendChild(text);
  card.appendChild(updateStatusButton);
  card.appendChild(deleteButton);

  ordersList.appendChild(card);
}

form.addEventListener('submit', handleFormSubmit);
