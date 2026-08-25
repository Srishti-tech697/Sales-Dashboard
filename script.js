const SUPABASE_URL = "https://tosucvfpuazgtraapqbl.supabase.co";
const SUPABASE_KEY = "sb_publishable_ppNjasKQSXB-kBfDBnsWFw_kh_8kCMp";

const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

let latestSalesData = [];

const salesData = {
  revenue: 842500,
  orders: 1284,
  customers: 892,
  months: ["Mar", "Apr", "May", "Jun", "Jul", "Aug"],
  monthlyRevenue: [92000, 118000, 104000, 152000, 136500, 240000],
  categories: [38, 27, 21, 14],
  recentOrders: [
    {
      id: "#ORD-1048",
      customer: "Aarav Sharma",
      product: "Wireless Headphones",
      amount: "₹8,499",
      status: "Completed",
    },
    {
      id: "#ORD-1047",
      customer: "Ananya Gupta",
      product: "Smart Watch",
      amount: "₹5,999",
      status: "Completed",
    },
    {
      id: "#ORD-1046",
      customer: "Rohan Singh",
      product: "Laptop Stand",
      amount: "₹2,499",
      status: "Pending",
    },
    {
      id: "#ORD-1045",
      customer: "Priya Verma",
      product: "Bluetooth Speaker",
      amount: "₹3,799",
      status: "Completed",
    },
    {
      id: "#ORD-1044",
      customer: "Kabir Jain",
      product: "Mechanical Keyboard",
      amount: "₹2,199",
      status: "Cancelled",
    },
  ],
  products: [
    {
      shortName: "WH",
      name: "Wireless Headphones",
      sold: "142 sold",
      revenue: "₹1.21L",
      percentage: 88,
    },
    {
      shortName: "SW",
      name: "Smart Watch",
      sold: "118 sold",
      revenue: "₹70.8K",
      percentage: 74,
    },
    {
      shortName: "BS",
      name: "Bluetooth Speaker",
      sold: "96 sold",
      revenue: "₹36.5K",
      percentage: 61,
    },
    {
      shortName: "KB",
      name: "Mechanical Keyboard",
      sold: "71 sold",
      revenue: "₹15.6K",
      percentage: 46,
    },
  ],
};

document.getElementById("revenue").textContent =
  "₹" + salesData.revenue.toLocaleString("en-IN");
document.getElementById("orders").textContent =
  salesData.orders.toLocaleString("en-IN");
document.getElementById("customers").textContent =
  salesData.customers.toLocaleString("en-IN");

const initialAverageOrderValue = Math.round(
  salesData.revenue / salesData.orders,
);
document.getElementById("averageOrder").textContent =
  "₹" + initialAverageOrderValue.toLocaleString("en-IN");

const revenueChart = new Chart(document.getElementById("revenueChart"), {
  type: "line",
  data: {
    labels: salesData.months,
    datasets: [
      {
        label: "Revenue",
        data: salesData.monthlyRevenue,
        borderColor: "#6657e8",
        backgroundColor: "rgba(102,87,232,0.10)",
        fill: true,
        tension: 0.4,
        pointRadius: 4,
        pointBackgroundColor: "#6657e8",
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      y: {
        grid: { color: "#edf0f5" },
        ticks: {
          callback: function (value) {
            return "₹" + value / 1000 + "k";
          },
          font: { size: 10 },
        },
      },
      x: { grid: { display: false }, ticks: { font: { size: 10 } } },
    },
  },
});

const categoryChart = new Chart(document.getElementById("categoryChart"), {
  type: "doughnut",
  data: {
    labels: ["Electronics", "Fashion", "Home", "Others"],
    datasets: [
      {
        data: salesData.categories,
        backgroundColor: ["#6657e8", "#4f9cf7", "#35b981", "#f3a54a"],
        borderWidth: 0,
      },
    ],
  },
  options: { cutout: "72%", plugins: { legend: { display: false } } },
});

const ordersTable = document.getElementById("ordersTable");

function displayRecentOrders(orders) {
  if (!ordersTable) return;
  ordersTable.innerHTML = "";
  orders.forEach(function (order) {
    const row = document.createElement("tr");
    const statusClass = String(order.status || "").toLowerCase();
    row.innerHTML = `
      <td>${order.id || ""}</td>
      <td>${order.customer || ""}</td>
      <td>${order.product || ""}</td>
      <td><b>₹${Number(order.amount || 0).toLocaleString("en-IN")}</b></td>
      <td><span class="status ${statusClass}">${order.status || ""}</span></td>
    `;
    ordersTable.appendChild(row);
  });
}

displayRecentOrders(salesData.recentOrders);

const allOrdersTable = document.getElementById("allOrdersTable");

function displayAllOrders(data) {
  if (!allOrdersTable) return;
  allOrdersTable.innerHTML = "";
  if (data.length === 0) {
    allOrdersTable.innerHTML = `<tr><td colspan="5" style="text-align:center; color:#8a93a4; padding:20px;">No orders found.</td></tr>`;
    return;
  }
  data.forEach(function (sale) {
    const row = document.createElement("tr");
    const statusClass = String(sale.status || "").toLowerCase();
    row.innerHTML = `
      <td>#${sale.order_id || ""}</td>
      <td>${sale.customer_name || ""}</td>
      <td>${sale.product_name || ""}</td>
      <td><b>₹${Number(sale.amount || 0).toLocaleString("en-IN")}</b></td>
      <td><span class="status ${statusClass}">${sale.status || ""}</span></td>
    `;
    allOrdersTable.appendChild(row);
  });
}

const customersContainer = document.getElementById("customersContainer");

function displayCustomers(data) {
  if (!customersContainer) return;
  const customerMap = {};
  data.forEach(function (sale) {
    const name = sale.customer_name;
    if (!name) return;
    if (!customerMap[name])
      customerMap[name] = { name: name, totalSpent: 0, orderCount: 0 };
    customerMap[name].totalSpent += Number(sale.amount || 0);
    customerMap[name].orderCount += 1;
  });

  const customers = Object.values(customerMap).sort(function (a, b) {
    return b.totalSpent - a.totalSpent;
  });
  customersContainer.innerHTML = "";

  if (customers.length === 0) {
    customersContainer.innerHTML = `<p style="color:#8a93a4;">No customers yet.</p>`;
    return;
  }

  customers.forEach(function (customer) {
    const words = customer.name.trim().split(" ");
    const initials =
      words.length >= 2
        ? (words[0][0] + words[1][0]).toUpperCase()
        : customer.name.substring(0, 2).toUpperCase();
    const card = document.createElement("div");
    card.className = "customer-card";
    card.innerHTML = `
      <div class="avatar">${initials}</div>
      <h4>${customer.name}</h4>
      <p>${customer.orderCount} order${customer.orderCount > 1 ? "s" : ""}</p>
      <p><b>₹${customer.totalSpent.toLocaleString("en-IN")}</b> total spent</p>
    `;
    customersContainer.appendChild(card);
  });
}

const productsContainer = document.getElementById("products");

function displayProducts(products) {
  if (!productsContainer) return;
  productsContainer.innerHTML = "";
  products.forEach(function (product) {
    const productElement = document.createElement("div");
    productElement.className = "product";
    productElement.innerHTML = `
      <div class="product-image">${product.shortName}</div>
      <div>
        <h4>${product.name}</h4>
        <small>${product.sold}</small>
        <div class="progress"><div class="progress-bar" style="width: ${product.percentage}%"></div></div>
      </div>
      <strong>${product.revenue}</strong>
    `;
    productsContainer.appendChild(productElement);
  });
}

displayProducts(salesData.products);

const allProductsContainer = document.getElementById("allProductsContainer");

function formatProductList(data) {
  const productTotals = {};
  data.forEach(function (sale) {
    const name = sale.product_name;
    if (!name) return;
    if (!productTotals[name])
      productTotals[name] = { name: name, revenue: 0, soldCount: 0 };
    productTotals[name].revenue += Number(sale.amount || 0);
    productTotals[name].soldCount += 1;
  });

  const sorted = Object.values(productTotals).sort(function (a, b) {
    return b.revenue - a.revenue;
  });
  if (sorted.length === 0) return [];

  const highestRevenue = sorted[0].revenue;

  return sorted.map(function (product) {
    const words = product.name.trim().split(" ");
    const shortName =
      words.length >= 2
        ? (words[0][0] + words[1][0]).toUpperCase()
        : product.name.substring(0, 2).toUpperCase();
    let formattedRevenue;
    if (product.revenue >= 100000)
      formattedRevenue = "₹" + (product.revenue / 100000).toFixed(2) + "L";
    else if (product.revenue >= 1000)
      formattedRevenue = "₹" + (product.revenue / 1000).toFixed(1) + "K";
    else formattedRevenue = "₹" + product.revenue;
    const percentage =
      highestRevenue > 0
        ? Math.round((product.revenue / highestRevenue) * 100)
        : 0;
    return {
      shortName: shortName,
      name: product.name,
      sold: product.soldCount + " sold",
      revenue: formattedRevenue,
      percentage: percentage,
    };
  });
}

function displayAllProducts(data) {
  if (!allProductsContainer) return;
  const formatted = formatProductList(data);
  if (formatted.length === 0) {
    allProductsContainer.innerHTML = `<p style="color:#8a93a4;">No product data yet.</p>`;
    return;
  }
  allProductsContainer.innerHTML = "";
  formatted.forEach(function (product) {
    const productElement = document.createElement("div");
    productElement.className = "product";
    productElement.innerHTML = `
      <div class="product-image">${product.shortName}</div>
      <div>
        <h4>${product.name}</h4>
        <small>${product.sold}</small>
        <div class="progress"><div class="progress-bar" style="width: ${product.percentage}%"></div></div>
      </div>
      <strong>${product.revenue}</strong>
    `;
    allProductsContainer.appendChild(productElement);
  });
}

function updateRevenueChart(data) {
  const monthlyTotals = {};
  data.forEach(function (sale) {
    if (!sale.order_date) return;
    const dateObj = new Date(sale.order_date);
    const monthLabel = dateObj.toLocaleString("en-US", { month: "short" });
    const monthKey = dateObj.getFullYear() + "-" + dateObj.getMonth();
    if (!monthlyTotals[monthKey])
      monthlyTotals[monthKey] = {
        label: monthLabel,
        total: 0,
        sortKey: dateObj.getFullYear() * 100 + dateObj.getMonth(),
      };
    monthlyTotals[monthKey].total += Number(sale.amount || 0);
  });
  const sortedMonths = Object.values(monthlyTotals).sort(function (a, b) {
    return a.sortKey - b.sortKey;
  });
  revenueChart.data.labels = sortedMonths.map(function (m) {
    return m.label;
  });
  revenueChart.data.datasets[0].data = sortedMonths.map(function (m) {
    return m.total;
  });
  revenueChart.update();
}

function updateCategoryChart(data) {
  const categoryTotals = { Electronics: 0, Fashion: 0, Home: 0, Others: 0 };
  data.forEach(function (sale) {
    const cat = sale.category;
    if (categoryTotals.hasOwnProperty(cat))
      categoryTotals[cat] += Number(sale.amount || 0);
    else categoryTotals.Others += Number(sale.amount || 0);
  });
  const values = [
    categoryTotals.Electronics,
    categoryTotals.Fashion,
    categoryTotals.Home,
    categoryTotals.Others,
  ];
  categoryChart.data.datasets[0].data = values;
  categoryChart.update();

  const grandTotal = values.reduce(function (a, b) {
    return a + b;
  }, 0);
  const donutTextStrong = document.querySelector(".donut-text strong");
  if (donutTextStrong)
    donutTextStrong.textContent = "₹" + (grandTotal / 100000).toFixed(1) + "L";

  const legendItems = document.querySelectorAll(".legend > div");
  legendItems.forEach(function (item, index) {
    const strongTag = item.querySelector("strong");
    if (strongTag && grandTotal > 0)
      strongTag.textContent =
        Math.round((values[index] / grandTotal) * 100) + "%";
    else if (strongTag) strongTag.textContent = "0%";
  });
}

function updateTopProducts(data) {
  const formatted = formatProductList(data).slice(0, 4);
  if (formatted.length === 0) {
    productsContainer.innerHTML = "<p>No product data yet.</p>";
    return;
  }
  displayProducts(formatted);
}

async function loadSalesData(daysBack = 30) {
  let query = supabaseClient
    .from("sales_data")
    .select("*")
    .order("id", { ascending: false });

  if (daysBack !== "all") {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - Number(daysBack));
    query = query.gte("order_date", cutoffDate.toISOString().split("T")[0]);
  }

  const { data, error } = await query;
  if (error) {
    console.error("Supabase Error:", error.message);
    return;
  }

  latestSalesData = data;

  const totalRevenue = data.reduce(function (total, sale) {
    return total + Number(sale.amount || 0);
  }, 0);
  const totalOrders = data.length;
  const uniqueCustomers = new Set(
    data.map(function (sale) {
      return sale.customer_name;
    }),
  );
  const totalCustomers = uniqueCustomers.size;
  const averageOrderValue =
    totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0;

  document.getElementById("revenue").textContent =
    "₹" + totalRevenue.toLocaleString("en-IN");
  document.getElementById("orders").textContent =
    totalOrders.toLocaleString("en-IN");
  document.getElementById("customers").textContent =
    totalCustomers.toLocaleString("en-IN");
  document.getElementById("averageOrder").textContent =
    "₹" + averageOrderValue.toLocaleString("en-IN");

  const recentOrders = data.slice(0, 5).map(function (sale) {
    return {
      id: "#" + sale.order_id,
      customer: sale.customer_name,
      product: sale.product_name,
      amount: Number(sale.amount || 0),
      status: sale.status,
    };
  });

  displayRecentOrders(recentOrders);
  updateRevenueChart(data);
  updateCategoryChart(data);
  updateTopProducts(data);
  displayAllOrders(data);
  displayCustomers(data);
  displayAllProducts(data);
}

const dateRangeSelect = document.getElementById("dateRangeSelect");
if (dateRangeSelect) {
  dateRangeSelect.addEventListener("change", function () {
    loadSalesData(dateRangeSelect.value);
  });
}

const sidebarLinks = document.querySelectorAll(".sidebar nav a");
const pageViews = document.querySelectorAll(".page-view");

function switchToPage(pageName) {
  pageViews.forEach(function (view) {
    view.classList.toggle("active", view.id === "view-" + pageName);
  });
  sidebarLinks.forEach(function (link) {
    link.classList.toggle("active", link.dataset.page === pageName);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

sidebarLinks.forEach(function (link) {
  link.addEventListener("click", function (event) {
    event.preventDefault();
    const page = link.dataset.page;
    if (page) switchToPage(page);
  });
});

const viewAllButton = document.querySelector(".view-button");
if (viewAllButton) {
  viewAllButton.addEventListener("click", function () {
    switchToPage("orders");
  });
}

const searchIcon = document.querySelectorAll(".icon-button")[0];
const searchInput = document.getElementById("searchInput");

if (searchIcon && searchInput) {
  searchIcon.addEventListener("click", function () {
    searchInput.classList.toggle("show");
    if (searchInput.classList.contains("show")) searchInput.focus();
  });

  searchInput.addEventListener("input", function () {
    const term = searchInput.value.toLowerCase();
    document.querySelectorAll("#ordersTable tr").forEach(function (row) {
      row.style.display = row.textContent.toLowerCase().includes(term)
        ? ""
        : "none";
    });
  });
}

const bellIcon = document.querySelectorAll(".icon-button")[1];
const notifDropdown = document.getElementById("notifDropdown");

if (bellIcon && notifDropdown) {
  bellIcon.addEventListener("click", function (event) {
    event.stopPropagation();
    notifDropdown.classList.toggle("show");
  });
  document.addEventListener("click", function (event) {
    if (!notifDropdown.contains(event.target) && event.target !== bellIcon)
      notifDropdown.classList.remove("show");
  });
}

const orderModal = document.getElementById("orderModal");
const closeModal = document.getElementById("closeModal");
const cancelOrder = document.getElementById("cancelOrder");
const orderForm = document.getElementById("orderForm");
const addOrderButton = document.querySelector(".add-button");

if (addOrderButton) {
  addOrderButton.addEventListener("click", function () {
    orderModal.style.display = "flex";
  });
}

function closeOrderModal() {
  orderModal.style.display = "none";
}

if (closeModal) closeModal.addEventListener("click", closeOrderModal);
if (cancelOrder) cancelOrder.addEventListener("click", closeOrderModal);

if (orderModal) {
  orderModal.addEventListener("click", function (event) {
    if (event.target === orderModal) closeOrderModal();
  });
}

if (orderForm) {
  orderForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const orderId = document.getElementById("orderId").value.trim();
    const customerName = document.getElementById("customerName").value.trim();
    const productName = document.getElementById("productName").value.trim();
    const category = document.getElementById("category").value;
    const amount = Number(document.getElementById("amount").value);
    const status = document.getElementById("status").value;
    const orderDate = document.getElementById("orderDate").value;

    const { data, error } = await supabaseClient
      .from("sales_data")
      .insert([
        {
          order_id: orderId,
          customer_name: customerName,
          product_name: productName,
          category: category,
          amount: amount,
          status: status,
          order_date: orderDate,
        },
      ])
      .select();

    if (error) {
      console.error("Error adding order:", error);
      alert("Failed to add order. Check Console.");
      return;
    }

    alert("Order added successfully! 🎉");
    orderForm.reset();
    closeOrderModal();
    await loadSalesData(dateRangeSelect ? dateRangeSelect.value : 30);
  });
}

loadSalesData(30);
