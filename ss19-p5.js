// Khai bao bien
let modal = document.getElementById("modal");
let modalShow = document.getElementById("show-modal");
let modalClose = document.getElementById("close-modal");
let bookmarkForm = document.getElementById("bookmark-form");
let websitenameEl = document.getElementById("website-name");
let websiteUrlEl = document.getElementById("website-url"); // Lỗi 1: Đã sửa thành websiteUrlEl
let bookmarkContainer = document.getElementById("bookmark-list");

// Mang du lieu
// Lỗi 2: Đã sửa key từ "bookmark" thành "bookmarks" để thống nhất với phần lưu trữ
let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];

// Ham ve la giao dien
function hienthiBookmark() {
  // Xoa trang danh sach cu
  bookmarkContainer.innerHTML = "";

  // Duyet qua tung bookmark de tao the html thu cong
  bookmarks.forEach((item, index) => {
    let { name, url } = item;

    // Tao div cha ('item')
    let itemDiv = document.createElement("div");
    itemDiv.classList.add("item"); // Lỗi 3: Đã sửa claaList thành classList

    // Tao the chua ten va link(.name)
    let nameDiv = document.createElement("div");
    nameDiv.classList.add("name");

    // Tao icon Favicon
    let img = document.createElement("img");
    img.src = `https://s2.googleusercontent.com/s2/favicons?domain=${url}`;
    img.alt = "Favicon";

    // Tao the a(link)
    let link = document.createElement("a");
    link.href = url; // Lỗi 4: Đã sửa her thành href
    link.target = "_blank";
    link.textContent = name;

    // Tao nut xoa (icon X)
    let deleteBtn = document.createElement("i");
    deleteBtn.classList.add("fas", "fa-times", "delete-bookmark");
    // Luu chi so index cua phan tu vao nut xoa de biet can xoa cai nao
    deleteBtn.setAttribute("data-index", index);

    // Ghep cac the lai voi nhau
    nameDiv.append(img, link);
    itemDiv.append(nameDiv, deleteBtn);
    bookmarkContainer.appendChild(itemDiv);
  });
}

// Xu ly su kien
// Mo modal
modalShow.addEventListener("click", () => {
  modal.classList.add("show-modal");
  // Thêm focus vào input để tối ưu UX
  websitenameEl.focus();
});

// Dong modal (click vao nut X hoac ngoai vung toi)
modalClose.addEventListener("click", () =>
  modal.classList.remove("show-modal")
);
window.addEventListener("click", (e) =>
  e.target === modal ? modal.classList.remove("show-modal") : false
);

// Xu ly them moi logic
bookmarkForm.addEventListener("submit", (e) => {
  e.preventDefault(); // Chan load lai trang web

  let nameValue = websitenameEl.value;
  let urlValue = websiteUrlEl.value;

  // Kiem tra link
  // Lỗi 5 & 6: Đã sửa incldes thành includes, và xóa khoảng trắng thừa
  if (!urlValue.includes("http://") && !urlValue.includes("https://")) {
    urlValue = `https://${urlValue}`;
  }

  // Thêm vào mảng dữ liệu
  bookmarks.push({ name: nameValue, url: urlValue });

  // Lưu vào local Storage
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));

  // Gọi hàm hiển thị lại và reset lại form
  hienthiBookmark();
  bookmarkForm.reset();
  modal.classList.remove("show-modal");
});

// Xu ly logic Xoa (Event delegation)
// Gan vao the cha (container)
bookmarkContainer.addEventListener("click", (e) => {
  // Lỗi 7: Đã sửa claaList thành classList
  if (e.target.classList.contains("delete-bookmark")) {
    let indexCanxoa = e.target.getAttribute("data-index");

    bookmarks.splice(indexCanxoa, 1);

    // Sửa key LocalStorage thành "bookmarks"
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));

    hienthiBookmark();
  }
});

hienthiBookmark();
