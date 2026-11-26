// btn play/pause
const video = document.getElementById("myVideo");
const iconPath = document.getElementById("iconPath");

// Mã đường dẫn (d="..." ) của 2 icon từ thư viện Heroicons
const playPath =
  "M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z";
const pausedPath =
  "M6.75 5.25a.75.75 0 01.75-.75H9a.75.75 0 01.75.75v13.5a.75.75 0 01-.75.75H7.5a.75.75 0 01-.75-.75V5.25zm7.5 0A.75.75 0 0115 4.5h1.5a.75.75 0 01.75.75v13.5a.75.75 0 01-.75.75H15a.75.75 0 01-.75-.75V5.25z";

function togglePlay() {
  if (video.paused) {
    video.play();
    iconPath.setAttribute("d", pausedPath);
  } else {
    video.pause();
    iconPath.setAttribute("d", playPath);
  }
}
// slides - process-bar
const slides = document.querySelectorAll(".slide-item"); //thiếu .
const progressFills = document.querySelectorAll(".progress-fill");
let currentIndex = 0;
const slideInterval = 4000;
let timer;
// let progressTimer = null;

function showSlide(index) {
  console.log("Đang chạy đến slide số: ", index);
  slides.forEach((slide, i) => {
    if (i === index) {
      slide.classList.remove("opacity-0", "z-10"); //bỏ trang thái cũ
      slide.classList.add("opacity-100", "z-20"); //thêm trạng thái mới, thiếu "" tại z-20
    } else {
      //không phải ảnh đang hiện
      slide.classList.remove("opacity-100", "z-20"); //xóa đi nếu đang ở trạng thái hiện
      slide.classList.add("opacity-0", "z-10");
    }
  });

  // if (progressTimer) clearTimeout(progressTimer);

  progressFills.forEach((fill, i) => {
    fill.style.transition = "none";
    if (i < index) {
      // fill.style.transition = "none";
      fill.style.width = "100%";
    } else if (i === index) {
      // fill.style.transition = "none";
      //ép về 0
      fill.style.width = "0%";
      setTimeout(() => {
        //là hàm toàn cục
        fill.style.transition = `width ${slideInterval}ms linear`; // sai tên transaction, sai chuỗi biến: ""
        fill.style.width = "100%";
      }, 50); //ms
    } else {
      // fill.style.transition = "none";
      fill.style.width = "0%";
    }
  });
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % slides.length;
  showSlide(currentIndex);
}
//khởi chạy lần đầu và lặp slide vô tận
showSlide(currentIndex);
timer = setInterval(nextSlide, slideInterval);

// cuộn marquee: dùng scrollLeft:là khoảng cách (tính bằng pixel) mà phần tử đã bị cuộn sang bên trái., mặc định: 0
const el = document.querySelector(".marquee-list");

function scrollMarquee() {
  el.scrollLeft += 1; // Tốc độ cuộn
  if (el.scrollLeft >= el.scrollWidth / 3) {
    el.scrollLeft = 0; // Quay về đầu khi chạy hết nửa nội dung
  }
  requestAnimationFrame(scrollMarquee); //gọi lại hàm liên tục
}

requestAnimationFrame(scrollMarquee);

// hoat họa: khi cuộn và load
/*
ý tưởng: khi 1 khối xuất hiện trên mh, ko cần biết là do load lại trang hay cuộn tới, 
thì class .active sẽ được thêm vào khối đó, rồi dùng animate để bắt sự kiện cho khối khi đã được thêm .active
*/
document.addEventListener("DOMContentLoaded", function () {
  let currentActiveId = "";
  const badges = document.querySelectorAll(".menu-category-badge");

  // 1. Đồng bộ hàm gán màu
  function setActiveBadge(targetId) {
    badges.forEach((btn) => btn.classList.remove("active"));
    const currentBtn = document.querySelector(
      `.menu-category-badge[href="#${targetId}"]`,
    );
    if (currentBtn) {
      currentBtn.classList.add("active");
    }
  }

  // 2. Sự kiện cuộn trang
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          const id = entry.target.id;
          if (id && id !== currentActiveId) {
            currentActiveId = id;
            setActiveBadge(id);
          }
        }
      });
    },
    {
      // rootMargin: "-50% 0px 0% 0px",
      rootMargin: "-120px 0px -60% 0px",
      threshold: 0,
    },
  );

  document.querySelectorAll(".my-scroll").forEach((el) => {
    observer.observe(el);
  });

  // 3. Sự kiện click (Dùng chung class 'active')
  badges.forEach((badge) => {
    badge.addEventListener("click", function () {
      const id = this.getAttribute("href").replace("#", "");
      currentActiveId = id;
      setActiveBadge(id);
    });
  });

  // đổi màu cho navbar
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll(".nav-menu a");

  navLinks.forEach((link) => {
    // Nếu href trùng với trang đang mở (ví dụ: menu.html hoặc /menu)
    if (
      link.getAttribute("href") &&
      currentPath.includes(link.getAttribute("href"))
    ) {
      link.classList.add("active");
    }
  });

  //================= form
  const form = document.getElementById("contact-form");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const phoneInput = document.getElementById("phone");
  const selectInput = document.getElementById("select");

  // Hàm hiển thị lỗi cho một ô nhập
  function showError(input, message) {
    input.classList.add("is-invalid");
    const parent = input.closest(".input-group");
    const errorText = parent.querySelector(".error-text");
    if (errorText) {
      errorText.textContent = message;
    }
  }

  // Hàm xóa lỗi khi người dùng nhập đúng
  function clearError(input) {
    input.classList.remove("is-invalid");
    const parent = input.closest(".input-group");
    const errorText = parent.querySelector(".error-text");
    if (errorText) {
      errorText.textContent = "";
    }
  }

  // Xóa lỗi ngay khi người dùng tương tác lại:????
  [nameInput, emailInput, phoneInput].forEach((input) => {
    input.addEventListener("input", () => clearError(input));
  });
  selectInput.addEventListener("change", () => clearError(selectInput));

  // Bắt sự kiện gửi form
  form.addEventListener("submit", function (e) {
    e.preventDefault(); // Chặn tải lại trang

    let isValid = true;

    // 1. Kiểm tra Full Name
    if (nameInput.value.trim() === "") {
      showError(nameInput, "Vui lòng nhập họ và tên");
      isValid = false;
    } else if (nameInput.value.trim().length < 2) {
      showError(nameInput, "Tên phải có ít nhất 2 ký tự");
      isValid = false;
    } else {
      clearError(nameInput);
    }

    // 2. Kiểm tra Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailInput.value.trim() === "") {
      showError(emailInput, "Vui lòng nhập địa chỉ email");
      isValid = false;
    } else if (!emailRegex.test(emailInput.value.trim())) {
      showError(emailInput, "Email không hợp lệ (ví dụ: name@domain.com)");
      isValid = false;
    } else {
      clearError(emailInput);
    }

    // 3. Kiểm tra Phone (định dạng số từ 9 đến 11 chữ số)
    const phoneRegex = /^0[0-9]{9}$/;
    const cleanPhone = phoneInput.value.replace(/[\s.-]/g, ""); // Bỏ khoảng trắng, dấu gạch nối nếu có
    if (cleanPhone.trim() === "") {
      showError(phoneInput, "Vui lòng nhập số điện thoại");
      isValid = false;
    } else if (!phoneRegex.test(cleanPhone)) {
      showError(
        phoneInput,
        "Số điện thoại không đúng định dạng (10 số, bắt đầu bằng 0)",
      );
      isValid = false;
    } else {
      clearError(phoneInput);
    }

    // 4. Kiểm tra Select dropdown
    if (selectInput.value === "") {
      showError(selectInput, "Vui lòng chọn chủ đề cần liên hệ");
      isValid = false;
    } else {
      clearError(selectInput);
    }

    // pop up
    // Khai báo modal
    const modal = document.getElementById("success-modal");
    const closeModalBtn = document.getElementById("close-modal-btn");

    // Đóng modal khi bấm nút "Đóng"
    if (closeModalBtn) {
      closeModalBtn.addEventListener("click", () => {
        modal.classList.remove("is-active");
      });
    }

    // Đóng modal khi click vào vùng mờ bên ngoài hộp thoại
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) {
          modal.classList.remove("is-active");
        }
      });
    }

    // Xử lý khi dữ liệu hợp lệ
    if (isValid) {
      // 1. Mở ô thông báo giữa màn hình
      if (modal) {
        modal.classList.add("is-active");
      }

      // 2. Gửi dữ liệu đi
      console.log("Dữ liệu hợp lệ, sẵn sàng gửi:", {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        phone: phoneInput.value.trim(),
        topic: selectInput.value,
        needDate: document.getElementById("need-date").value,
        message: document.getElementById("Your-message").value,
      });

      // 3. Reset lại toàn bộ form
      form.reset();
    }
  });
});
