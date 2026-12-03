
const typeButtons = document.querySelectorAll(".category");
const orderType = document.getElementById("orderType");

const productsSection = document.getElementById("productsSection");
const customerSection = document.getElementById("customerSection");
const sendSection = document.getElementById("sendSection");

const productsContainer = document.getElementById("products");
const template = document.getElementById("productTemplate");

const form = document.getElementById("orderForm");

// اختيار نوع الطلب
typeButtons.forEach(button => {
  button.addEventListener("click", () => {
    typeButtons.forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");

    orderType.value = button.dataset.type;

    productsSection.classList.remove("hidden");
    customerSection.classList.remove("hidden");
    sendSection.classList.remove("hidden");

    productsContainer.innerHTML = "";

    addProduct();
  });
});

// إضافة منتج جديد
function addProduct() {
  const fragment = template.content.cloneNode(true);
  const product = fragment.querySelector(".product");

  const isClothes = orderType.value === "ملابس";

  product.querySelector(".product-title").textContent =
    `المنتج ${productsContainer.children.length + 1}`;

  if (!isClothes) {
    product.querySelector(".size-field").classList.add("hidden");
  }

  product.querySelector(".remove-btn").addEventListener("click", () => {
    product.remove();
    updateProductTitles();
  });

  productsContainer.appendChild(fragment);

  updateProductTitles();
}

// تحديث أرقام المنتجات
function updateProductTitles() {
  [...productsContainer.children].forEach((product, index) => {
    product.querySelector(".product-title").textContent =
      `المنتج ${index + 1}`;

    product.querySelector(".remove-btn").disabled =
      productsContainer.children.length === 1;
  });
}

// زر إضافة منتج
document.getElementById("addProduct")
  .addEventListener("click", addProduct);

// إرسال الأوردر
form.addEventListener("submit", event => {
  event.preventDefault();

  if (!orderType.value) {
    alert("اختار نوع الطلب أولاً");
    return;
  }

  if (!form.reportValidity()) return;

  const message = [];

  message.push("🛍️ طلب جديد");
  message.push("==================");

  message.push(`نوع الطلب: ${orderType.value}`);
  message.push("\nتفاصيل المنتجات:");

  [...productsContainer.children].forEach((product, index) => {
    message.push(`\nالمنتج ${index + 1}`);

    message.push(
      `الاسم: ${product.querySelector(".p-name").value.trim()}`
    );

    message.push(
      `الكمية: ${product.querySelector(".p-qty").value}`
    );

    message.push(
      `اللون: ${product.querySelector(".p-color").value.trim() || "غير محدد"}`
    );

    if (!product.querySelector(".size-field").classList.contains("hidden")) {
      message.push(
        `المقاس: ${product.querySelector(".p-size").value.trim() || "غير محدد"}`
      );
    }

    const details = product.querySelector(".p-notes").value.trim();

    if (details) {
      message.push(`تفاصيل إضافية: ${details}`);
    }
  });

  message.push("\n==================");
  message.push("بيانات العميل:");

  message.push(
    `الاسم: ${document.getElementById("customerName").value.trim()}`
  );

  message.push(
    `الموبايل: ${document.getElementById("customerPhone").value.trim()}`
  );

  message.push(
    `المحافظة: ${document.getElementById("governorate").value.trim()}`
  );

  message.push(
    `العنوان: ${document.getElementById("address").value.trim()}`
  );

  const notes = document.getElementById("notes").value.trim();

  if (notes) {
    message.push(`ملاحظات: ${notes}`);
  }

  // رقم واتساب مصر
  const whatsappNumber = "201036130789";

  const whatsappURL =
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message.join("\n"))}`;

  window.open(whatsappURL, "_blank");
});
