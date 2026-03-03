function renderProducts(data) {
    const cards = document.getElementById("cards");

    cards.innerHTML = data.map(p => `
        <div class="card" data-id="${p.id}">
            <div class="thumb">
                <img src="${p.thumbnail}" alt="${p.title}" loading="lazy">
                ${p.discountPercentage ? `<div class="discount">-${Math.round(p.discountPercentage)}%</div>` : ''}
                ${p.rating ? `<div class="rating">★ ${Number(p.rating).toFixed(1)}</div>` : ''}
            </div>
            <div class="body">
                <div class="title">${p.title}</div>
                <div class="desc">${p.description}</div>
                <div class="row">
                    <div class="price">$${p.price} <small>USD</small></div>
                    <div class="mini">${p.category}</div>
                </div>
            </div>
        </div>
    `).join("");
}


fetch("http://localhost:3000/users")
    .then(res => res.json())
    .then(data => {
        console.log(data);
        renderProducts(data.products);
    });

document.querySelectorAll(".cat").forEach(cat => {
    cat.addEventListener("click", () => {
        document.querySelectorAll(".cat").forEach(c => c.classList.remove("active"));
        cat.classList.add("active");

        const category = cat.querySelector(".name").textContent;
        document.getElementById("activeCatBadge").textContent = category;

        fetch(`http://localhost:3000/users?category=${encodeURIComponent(category)}`)
            .then(res => res.json())
            .then(data => renderProducts(data.products));
    });
});
const modal = document.getElementById("modal");

document.getElementById("cards").addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (!card) return;

    const id = card.dataset.id;

    fetch(`http://localhost:3000/product/${id}`)
        .then(res => res.json())
        .then(p => {

            // head
            document.getElementById("modalHead").textContent = `#${p.id} • ${p.category}`;

            // image
            document.getElementById("modalImg").innerHTML =
                `<img src="${p.thumbnail}" alt="${p.title}">`;

            // title
            document.getElementById("mTitle").textContent = p.title;

            // description
            document.getElementById("mDesc").textContent = p.description;

            // price
            document.getElementById("mPrice").textContent = `$${p.price}`;

            // stock
            document.getElementById("mStock").textContent = `stock: ${p.stock}`;

            // pills
            document.getElementById("mPills").innerHTML = `
                <span class="pill"><b>Brand:</b> ${p.brand}</span>
                <span class="pill"><b>Rating:</b> ★ ${p.rating}</span>
                <span class="pill"><b>Discount:</b> -${Math.round(p.discountPercentage)}%</span>
            `;

            modal.classList.add("open");
        });
});
document.getElementById("closeModal").addEventListener("click", () => {
    modal.classList.remove("open");
});

window.addEventListener("click", (e) => {
    if (e.target.id === "modal") {
        modal.classList.remove("open");
    }
});
const searchInput = document.querySelector(".searchInput");

searchInput.addEventListener("input", () => {
    const value = searchInput.value.trim();

    fetch(`http://localhost:3000/users?search=${encodeURIComponent(value)}`)
        .then(res => res.json())
        .then(data => renderProducts(data.products));
});
function renderPagination(totalPages, activePage) {
    const pagination = document.getElementById("pagination");

    pagination.innerHTML = "";

    for (let i = 1; i <= totalPages; i++) {
        pagination.innerHTML += `
            <button class="page-btn ${i === activePage ? "active" : ""}" data-page="${i}">
                ${i}
            </button>
        `;
    }
}

let currentPage = 1;
let currentLimit = 30;
let totalProducts = 0;

function fetchProducts() {
    fetch(`http://localhost:3000/users?page=${currentPage}&limit=${currentLimit}`)
        .then(res => res.json())
        .then(data => {
            renderProducts(data.products);

            totalProducts = data.total;

            updatePager();
        });
}
function updatePager() {
    const prevBtn = document.getElementById("prev");
    const nextBtn = document.getElementById("next");
    const rangeInfo = document.getElementById("rangeInfo");
    const skipBadge = document.getElementById("skipBadge");

    const start = (currentPage - 1) * currentLimit + 1;
    const end = Math.min(currentPage * currentLimit, totalProducts);

    rangeInfo.textContent = `Showing ${start}-${end} of ${totalProducts}`;
    skipBadge.textContent = (currentPage - 1) * currentLimit;

    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = end >= totalProducts;

    prevBtn.style.opacity = currentPage === 1 ? "0.5" : "1";
    nextBtn.style.opacity = end >= totalProducts ? "0.5" : "1";
}
document.getElementById("prev").addEventListener("click", () => {
    if (currentPage > 1) {
        currentPage--;
        fetchProducts();
    }
});

document.getElementById("next").addEventListener("click", () => {
    if (currentPage * currentLimit < totalProducts) {
        currentPage++;
        fetchProducts();
    }
});
document.getElementById("limit").addEventListener("change", (e) => {
    currentLimit = parseInt(e.target.value);
    currentPage = 1;
    fetchProducts();
});
document.addEventListener("DOMContentLoaded", () => {
    fetchProducts();
});
  //       usersList.addEventListener("click", (e) => {
  //           const clickedItem = e.target.closest(".user-item");
  //
  //           if (!clickedItem) return;
  //
  //           document.querySelectorAll(".user-item")
  //               .forEach(item => item.classList.remove("active"));
  //
  //           clickedItem.classList.add("active");
  //           let userId = clickedItem.dataset.id;
  //           fetch(`http://localhost:3000/debts/${userId}`).then(res=> {
  //               res.json().then(data=> {
  //                   const ordersList = document.querySelector("#ordersTbody");
  //                   console.log(data);
  //                   console.log(ordersList);
  //                   ordersList.innerHTML =data
  //                       .map(debt => `
  //   <tr>
  //     <td>
  //       <div class="fw-semibold">dsfsd</div>
  //        <div class="small-muted">dsfsdf</div>
  //     </td>
  //     <td class="fw-bold">sdfsd</td>
  //     <td class="text-end">
  //       <button class="btn btn-ghost btn-sm me-1" data-action="edit">Edit</button>
  //       <button class="btn btn-danger-soft btn-sm" data-action="delete">Delete</button>
  //     </td>
  //   </tr>
  // `)
  //                       .join("");
  //                   console.log(ordersList);
  //               })
  //           })
  //
  //       });
  //   });
//
// fetch('http://localhost:3000/user',{
//     method: "POST",
//     headers: {
//         Accept: "application/json",
//         "Content-Type": "application/json",
//
//     },
//     body:JSON.stringify({name:"Grno",email:"grno@mail.com"})
// }).then(res=> {
//     console.log(res);
//     return res.json()
//     .then(data=> {
//         console.log(data);
//     })
// })

// fetch ('http://localhost:3000/users/10',{
//     method: "DELETE",
//     headers: {
//         Accept: "application/json",
//         "Content-Type": "application/json",
//     }
//
// }).then(res=> {res.json().then(data=> {
//     console.log(data);
// })})