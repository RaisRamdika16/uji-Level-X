const params = new URLSearchParams(window.location.search);
const id = params.get("id");

function addToCart(id) {
  const namaUser = sessionStorage.getItem("nama");
  const cartKey = `keranjang_${namaUser || "guest"}`;

  const product = window.detailProduct;
  if (!product || String(product.id) !== String(id)) {
    alert("Produk tidak ditemukan!");
    return;
  }

  const cart = JSON.parse(localStorage.getItem(cartKey)) || [];
  const existingItem = cart.find((p) => String(p.id) === String(id));

  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      description: product.description,
      price: Number(
        product.price
          .replace("Rp", "")
          .replace(/\./g, "")
          .trim()
      ),
      image: product.image,
      qty: 1,
      checked: false,
    });
  }

  localStorage.setItem(cartKey, JSON.stringify(cart));
  alert("Produk berhasil ditambahkan ke keranjang!");
}

window.addToCart = addToCart;

async function loadApiData() {
  try {
    const module = await import('../api.json', { assert: { type: 'json' } });
    return module.default;
  } catch (error) {
    return fetch('../api.json').then((res) => res.json());
  }
}

async function init() {
  const data = await loadApiData();
  const item = data.find((el) => String(el.id) === String(id));
  if (!item) {
    document.getElementById("detail").innerHTML =
      "<p>Item tidak ditemukan.</p>";
    return;
  }

    const element = item;
    window.detailProduct = element;
    const hasil = `
       
<div class="flex items-center justify-center min-h-screen">
  <div class="grid grid-cols-1 md:grid-cols-3 items-start bg-neutral-primary-soft p-6 md:max-w-4xl gap-6 w-full">

    <!-- Image left -->
    <div class="md:col-span-1 flex items-start">
      <a href="../view/detail.html?id=${element.id}" class="w-full">
        <img class="rounded-base h-64 md:w-full object-contain" src="${element.image}" alt="">
      </a>
    </div>

    <!-- Description (spans right) -->
    <div class="md:col-span-2 flex flex-col justify-between">
      <div>
        <a href="../view/detail.html?id=${element.id}" class="no-underline">
          <h1 class="mb-4 text-2xl font-bold tracking-tight text-heading">${element.name}</h1>
        </a>

        <div class="flex items-center space-x-1 rtl:space-x-reverse mb-4">
          <svg class="w-5 h-5 text-fg-yellow" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M13.849 4.22c-.684-1.626-3.014-1.626-3.698 0L8.397 8.387l-4.552.361c-1.775.14-2.495 2.331-1.142 3.477l3.468 2.937-1.06 4.392c-.413 1.713 1.472 3.067 2.992 2.149L12 19.35l3.897 2.354c1.52.918 3.405-.436 2.992-2.15l-1.06-4.39 3.468-2.938c1.353-1.146.633-3.336-1.142-3.477l-4.552-.36-1.754-4.17Z"/></svg>
          <svg class="w-5 h-5 text-fg-yellow" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M13.849 4.22c-.684-1.626-3.014-1.626-3.698 0L8.397 8.387l-4.552.361c-1.775.14-2.495 2.331-1.142 3.477l3.468 2.937-1.06 4.392c-.413 1.713 1.472 3.067 2.992 2.149L12 19.35l3.897 2.354c1.52.918 3.405-.436 2.992-2.15l-1.06-4.39 3.468-2.938c1.353-1.146.633-3.336-1.142-3.477l-4.552-.36-1.754-4.17Z"/></svg>
          <svg class="w-5 h-5 text-fg-yellow" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M13.849 4.22c-.684-1.626-3.014-1.626-3.698 0L8.397 8.387l-4.552.361c-1.775.14-2.495 2.331-1.142 3.477l3.468 2.937-1.06 4.392c-.413 1.713 1.472 3.067 2.992 2.149L12 19.35l3.897 2.354c1.52.918 3.405-.436 2.992-2.15l-1.06-4.39 3.468-2.938c1.353-1.146.633-3.336-1.142-3.477l-4.552-.36-1.754-4.17Z"/></svg>
          <svg class="w-5 h-5 text-fg-yellow" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M13.849 4.22c-.684-1.626-3.014-1.626-3.698 0L8.397 8.387l-4.552.361c-1.775.14-2.495 2.331-1.142 3.477l3.468 2.937-1.06 4.392c-.413 1.713 1.472 3.067 2.992 2.149L12 19.35l3.897 2.354c1.52.918 3.405-.436 2.992-2.15l-1.06-4.39 3.468-2.938c1.353-1.146.633-3.336-1.142-3.477l-4.552-.36-1.754-4.17Z"/></svg>
          <svg class="w-5 h-5 text-fg-yellow" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M13.849 4.22c-.684-1.626-3.014-1.626-3.698 0L8.397 8.387l-4.552.361c-1.775.14-2.495 2.331-1.142 3.477l3.468 2.937-1.06 4.392c-.413 1.713 1.472 3.067 2.992 2.149L12 19.35l3.897 2.354c1.52.918 3.405-.436 2.992-2.15l-1.06-4.39 3.468-2.938c1.353-1.146.633-3.336-1.142-3.477l-4.552-.36-1.754-4.17Z"/></svg>
        </div>

        <div class="mb-6 text-body leading-loose">
          <p>${element.description}</p>
        </div>
      </div>

      <!-- Price & Add to Cart aligned bottom-right -->
      <div class="flex justify-end items-end mt-4">
        <div class="text-right">
          <span class="text-3xl font-extrabold text-heading block">${element.price}</span>
          <button type="button" onclick="addToCart(${element.id})" class="inline-flex items-center mt-3 text-white bg-brand hover:bg-brand-strong box-border border border-transparent focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-3 py-2 focus:outline-none">
            <svg class="w-4 h-4 me-1.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 4h1.5L9 16m0 0h8m-8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm-8.5-3h9.25L19 7H7.312"/></svg>
            Add to cart
          </button>
        </div>
      </div>
    </div>

  </div>
</div>
        `;

    document.getElementById("detail").innerHTML = hasil;

    // Rekomendasi produk horizontal 6 item
    const rekom = data
      .filter((p) => String(p.id) !== String(id))
      .slice(0, 6);

    if (rekom.length) {
      let rekomHtml = `
      <div class=" mx-auto mt-8">
        <h2 class="text-xl font-bold mb-4">Rekomendasi Produk</h2>
        <div class="grid grid-cols-2 md:grid-cols-6 gap-4">
      `;

      rekom.forEach((p) => {
        const img = p.image || "../img/LENOVO LEGION.png";
        rekomHtml += `
          <a href="../view/detail.html?id=${p.id}" class="bg-white rounded-lg shadow p-3 text-center">
            <img src="${img}" class="w-full h-32 object-contain mb-2" alt="${p.name}">
            <p class="text-sm font-semibold mb-1 truncate">${p.name}</p>
            <p class="text-black font-bold">${p.price}</p>
          </a>
        `;
      });

      rekomHtml += `</div></div>`;

      document.getElementById("detail").insertAdjacentHTML("beforeend", rekomHtml);
    }
}

init();
