const api = "../api.json";

fetch(api)
  .then((respon) => respon.json())
  .then((data) => {
    console.log(data);
    let hasil = "<div class='grid grid-cols-5 gap-8'>";
    data.forEach((element) => {
      const productImage = element.image || "../img/LENOVO LEGION.png";
      hasil += `  
    
    <div class="flex flex-col items-center gap-0 bg-neutral-primary-soft w-70 h-100 p-6 border border-default  shadow-md  rounded-lg " >
    
    <a href="../view/detail.html?id=${element.id}">
    <!--image-->
        <img class=" flex justify-center rounded-lg w-35 h-35 mt-3" src="${productImage}" alt="${element.name}" />
    </a>

    <p class="mt-10 text-sm font-medium text-body">${element.category}</p>

    <!-- title -->
    <a href="../view/detail.html?id=${element.id}">
        <p class="flex justify-center mt-1 mb-2 text-lg font-semibold text-heading truncate w-62">${element.name}</p>
    </a>
    <!-- mini Spec -->
    <p class="mt-1 text-sm text-body">${element.miniSpec}</p>   

    <!-- Harga dan Keranjang-->
    <div class="flex items-center justify-between mt-8 w-full">
        <span class="text-2xl font-medium text-heading">${element.price}</span>
        <span class="flex items-center text-body bg-neutral-secondary-medium box-border border  border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">
         <img src="../asset/img/shopping-cart.png" class="w-5 h-5 " alt="Cart icon" />
         <allert ></allert>
        </span>
     </div>
    </a>
</div> 
`;
    });
    document.getElementById("container").innerHTML = hasil;
  });
