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

function handleFormSubmit(event) {
  event.preventDefault();
  // TODO: validate the inputs, create a new order object, add it to ORDERS and show it
}

function handleOrderStatusChange(orderId) {
  // TODO: move the order to the next status (Received -> Preparing -> Ready -> Served)
}

function updateOrderDetails(orderId) {
  // TODO: update the status text of the order card in the DOM
}

function updateStats() {
  // TODO: update total, active and served order counts
}

function displayOrder(orderToShow) {
  // TODO: build the order card (li) with createElement and append it to ordersList
}

form.addEventListener('submit', handleFormSubmit);
