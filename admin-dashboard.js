
// VRIDHI TRADERS - ADMIN DASHBOARD

const $ = id => document.getElementById(id);

let currentUser = null;

// Show messages
function message(text, isError = false) {
  $("message").textContent = text;
  $("message").style.color = isError ? "#ff7777" : "#8ee5a1";
}

// Verify the logged-in user is an authorized administrator
async function verifyAdmin(user) {
  const { data, error } = await supabaseClient
    .from("admin_users")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (error || !data) {
    await supabaseClient.auth.signOut();
    throw new Error("This account is not authorized as an administrator.");
  }

  return true;
}

// Show dashboard
function showDashboard(user) {
  currentUser = user;
  $("loginPanel").classList.add("hidden");
  $("dashboard").classList.remove("hidden");
  $("logoutBtn").classList.remove("hidden");
  $("adminEmail").textContent = "Logged in as: " + user.email;
  loadProducts();
}

// Login
$("loginForm").addEventListener("submit", async event => {
  event.preventDefault();

  const email = $("email").value.trim();
  const password = $("password").value;

  $("loginMessage").textContent = "Checking login...";

  const { data, error } = await supabaseClient.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    $("loginMessage").textContent = error.message;
    return;
  }

  try {
    await verifyAdmin(data.user);
    showDashboard(data.user);
    $("loginMessage").textContent = "";
  } catch (err) {
    $("loginMessage").textContent = err.message;
  }
});

// Load products
async function loadProducts() {
  message("Loading products...");

  const { data, error } = await supabaseClient
    .from("products")
    .select("id,name,brand,price,stock_quantity,category_id,description")
    .order("created_at", { ascending: false });

  if (error) {
    message(error.message, true);
    return;
  }

  const { data: categories } = await supabaseClient
    .from("categories")
    .select("id,name");

  const categoryMap = new Map(
    (categories || []).map(c => [c.id, c.name])
  );

  $("productList").textContent = "";

  data.forEach(product => {
    const card = document.createElement("div");
    card.className = "product";

    const name = document.createElement("h3");
    name.textContent = product.name;

    const details = document.createElement("p");
    details.textContent =
      "Category: " + (categoryMap.get(product.category_id) || "Uncategorised") +
      " | Brand: " + (product.brand || "-") +
      " | Price: ₹" + Number(product.price).toFixed(2) +
      " | Stock: " + product.stock_quantity;

    const edit = document.createElement("button");
    edit.textContent = "Edit price / stock";
    edit.onclick = () => editProduct(product);

    const remove = document.createElement("button");
    remove.textContent = "Delete";
    remove.className = "danger";
    remove.onclick = () => deleteProduct(product);

    card.append(name, details, edit, remove);
    $("productList").appendChild(card);
  });

  $("productCount").textContent = data.length;

  $("stockCount").textContent = data.reduce(
    (total, p) => total + Number(p.stock_quantity || 0), 0
  );

  message("Products loaded successfully.");
}

// Find or create category
async function getCategoryId(name) {
  const { data: existing, error: findError } = await supabaseClient
    .from("categories")
    .select("id")
    .eq("name", name)
    .limit(1);

  if (findError) throw findError;
  if (existing.length) return existing[0].id;

  const { data, error } = await supabaseClient
    .from("categories")
    .insert({ name, is_active: true })
    .select("id")
    .single();

  if (error) throw error;
  return data.id;
}

// Add product
$("productForm").addEventListener("submit", async event => {
  event.preventDefault();

  try {
    message("Adding product...");

    const categoryId = await getCategoryId(
      $("productCategory").value.trim()
    );

    const product = {
      name: $("productName").value.trim(),
      category_id: categoryId,
      brand: $("productBrand").value.trim() || null,
      price: Number($("productPrice").value),
      stock_quantity: Number($("productStock").value),
      description: $("productDescription").value.trim() || null,
      is_active: true
    };

    const { error } = await supabaseClient
      .from("products")
      .insert(product);

    if (error) throw error;

    $("productForm").reset();
    await loadProducts();
    message("Product added successfully!");
  } catch (error) {
    message(error.message, true);
  }
});

// Edit product
async function editProduct(product) {
  const price = prompt("Enter new price:", product.price);
  if (price === null) return;

  const stock = prompt(
    "Enter new stock quantity:",
    product.stock_quantity
  );
  if (stock === null) return;

  if (price.trim() === "" || !Number.isFinite(Number(price)) ||
      Number(price) < 0 ||
      stock.trim() === "" ||
      !Number.isInteger(Number(stock)) ||
      Number(stock) < 0) {
    message("Enter a valid price and non-negative whole stock quantity.", true);
    return;
  }

  const { error } = await supabaseClient
    .from("products")
    .update({
      price: Number(price),
      stock_quantity: Number(stock),
      updated_at: new Date().toISOString()
    })
    .eq("id", product.id);

  if (error) {
    message(error.message, true);
    return;
  }

  await loadProducts();
  message("Product updated successfully!");
}

// Delete product
async function deleteProduct(product) {
  if (!confirm("Delete " + product.name + "?")) return;

  const { error } = await supabaseClient
    .from("products")
    .delete()
    .eq("id", product.id);

  if (error) {
    message(error.message, true);
    return;
  }

  await loadProducts();
  message("Product deleted successfully!");
}

// Refresh
$("refreshBtn").addEventListener("click", loadProducts);

// Logout
$("logoutBtn").addEventListener("click", async () => {
  await supabaseClient.auth.signOut();
  location.reload();
});

// Restore login session after page refresh
async function initialize() {
  const { data, error } = await supabaseClient.auth.getSession();

  if (error || !data.session) return;

  try {
    await verifyAdmin(data.session.user);
    showDashboard(data.session.user);
  } catch (err) {
    $("loginMessage").textContent = err.message;
  }
}

initialize();
