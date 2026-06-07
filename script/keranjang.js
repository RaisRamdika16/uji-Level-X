const namaUser = sessionStorage.getItem("nama");
const cartKey = `keranjang_${namaUser || "guest"}`;

// TAMBAH KE KERANJANG
function keranjang(id) {
  let cart = JSON.parse(localStorage.getItem(cartKey)) || [];

  let product =
    typeof products !== "undefined"
      ? products.find((p) => p.id == id)
      : null;

  if (!product) {
    alert("Produk tidak ditemukan!");
    return;
  }

  let item = cart.find((p) => p.id == id);

  if (item) {
    item.qty += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      description: product.description,
      price: Number(
        product.price.replace("Rp", "").replace(/\./g, "").trim()
      ),
      image: product.image,
      qty: 1,
      checked: false,
    });
  }

  localStorage.setItem(cartKey, JSON.stringify(cart));

  alert("Produk berhasil ditambahkan!");
}

// TAMPILKAN KERANJANG
function tampilkan() {
  const container = document.getElementById("cart");

  if (!container) return;

  let cart = JSON.parse(localStorage.getItem(cartKey)) || [];

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="bg-white rounded-xl shadow p-10 text-center">
        <p class="text-gray-500">
          Keranjang masih kosong
        </p>
      </div>
    `;
    return;
  }

  container.innerHTML = cart
    .map(
      (p) => `
      
      <div class="bg-white rounded-xl shadow-sm border p-4 mb-4">

        <div class="flex items-center gap-4">

          <input
            type="checkbox"
            class="w-5 h-5 accent-indigo-600"
            onchange="checkbox(${p.id})"
            ${p.checked ? "checked" : ""}
          >

          <img
            src="${p.image}"
            class="w-24 h-24 object-contain border rounded-lg p-2" >

          <div class="flex-1">

            <h3 class="font-semibold text-gray-800">
              ${p.name}
            </h3>

            <p class="text-indigo-600 font-bold mt-2">
              Rp ${p.price.toLocaleString("id-ID")}
            </p>
            <p class="text-gray-600 text-sm mt-1">
              Subtotal: Rp ${(p.price * p.qty).toLocaleString("id-ID")}
            </p>

            <button
              onclick="hapusItem(${p.id})"
              class="text-red-500 text-sm mt-2 hover:underline">
              Hapus
            </button>

          </div>

          <div class="flex items-center gap-3">

            <button
              onclick="kurang_qty(${p.id})"
              class="w-8 h-8 border rounded-lg hover:bg-gray-100">
              -
            </button>

            <span class="font-semibold  text-center">
              ${p.qty}
            </span>

            <button
              onclick="tambah_qty(${p.id})"
              class="w-8 h-8 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
              +
            </button>

          </div>

        </div>

      </div>

    `
    )
    .join("");
}

// CHECKBOX
function checkbox(id) {
  let cart = JSON.parse(localStorage.getItem(cartKey)) || [];

  let item = cart.find((p) => p.id == id);

  if (!item) return;

  item.checked = !item.checked;

  localStorage.setItem(cartKey, JSON.stringify(cart));

  tampilkanTotal();
}

// TOTAL
let total = 0;

function tampilkanTotal() {
  const totalHarga = document.getElementById("totalHarga");

  if (!totalHarga) return;

  let cart = JSON.parse(localStorage.getItem(cartKey)) || [];

  total = cart.reduce((sum, item) => {
    return sum + item.price * item.qty;
  }, 0);

  totalHarga.innerHTML = total.toLocaleString("id-ID");
}

// TAMBAH QTY
function tambah_qty(id) {
  let cart = JSON.parse(localStorage.getItem(cartKey)) || [];

  let item = cart.find((p) => p.id == id);

  if (!item) return;

  item.qty++;

  localStorage.setItem(cartKey, JSON.stringify(cart));

  tampilkan();
  tampilkanTotal();
}

// KURANG QTY
function kurang_qty(id) {
  let cart = JSON.parse(localStorage.getItem(cartKey)) || [];

  let item = cart.find((p) => p.id == id);

  if (!item) return;

  item.qty--;

  if (item.qty <= 0) {
    cart = cart.filter((p) => p.id != id);
  }

  localStorage.setItem(cartKey, JSON.stringify(cart));

  tampilkan();
  tampilkanTotal();
}

// HAPUS ITEM
function hapusItem(id) {
  let cart = JSON.parse(localStorage.getItem(cartKey)) || [];

  cart = cart.filter((item) => item.id != id);

  localStorage.setItem(cartKey, JSON.stringify(cart));

  tampilkan();
  tampilkanTotal();
}

// HAPUS SEMUA
function hapusSemua() {
  if (confirm("Kosongkan keranjang?")) {
    localStorage.removeItem(cartKey);
    tampilkan();
    tampilkanTotal();
  }
}

// CHECKOUT
function checkout() {
  let cart = JSON.parse(localStorage.getItem(cartKey)) || [];

  let adaProduk = cart.some((item) => item.checked);

  if (!adaProduk) {
    alert("Pilih produk terlebih dahulu");
    return;
  }

  alert(
    `Checkout berhasil\nTotal : Rp ${total.toLocaleString("id-ID")}`
  );

  cart = cart.filter((item) => !item.checked);

  localStorage.setItem(cartKey, JSON.stringify(cart));

  tampilkan();
  tampilkanTotal();
}

tampilkan();
tampilkanTotal();