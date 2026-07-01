export const serviceCardContent = [
  {
    name: "GRAPHIC",
    zhTitle: "平面設計",
    iconName: "format_color_fill",
    content: "從品牌識別到視覺傳達，用專業設計精準傳遞核心價值",
    link: "#",
  },
  {
    name: "WEBSITE",
    zhTitle: "網頁設計",
    iconName: "screenshot_monitor",
    content: "美感易用並重，以 Figma 打造符合直覺的數位體驗",
    link: "#",
  },
  {
    name: "FRONTEND",
    zhTitle: "前端切版",
    iconName: "web",
    content: "精準轉譯設計稿細節，建構流暢穩定 RWD 響應式網頁",
    link: "#",
  },
  {
    name: "BACKEND",
    zhTitle: "後端開發",
    iconName: "data_table",
    content: "佈署穩定系統架構，串接 API 並確保數據處理安全",
    link: "#",
  },
];

export function serviceCard() {
  const serviceContainer = document.querySelector(".service-list");

  if (!serviceContainer) return;

  const cardsHTML = serviceCardContent
    .map(
      (item, index) => ` 
    <li class="service-card-link" 
        data-aos="fade-right" 
        data-aos-delay="${index * 100}" 
    >
      <a href="${item.link}" class="p-5 p-md-3">
        
        <div class="d-flex justify-content-between mb-4 mb-md-2">
          <div>
            <p class="fs-heading-xxxs fs-md-heading-xxxxs">${item.name}</p>
            <h4 class="fs-heading-md fs-md-heading-sm">${item.zhTitle}</h4>
          </div>
          <span class="material-symbols-outlined">${item.iconName}</span>
        </div>
        
        <div class="d-flex gap-3 justify-content-between align-items-end mt-auto">
          <p class="fs-para-md fs-md-para-sm mb-0 text-neutral-600">${item.content}</p>
          
          <div class="arrow-btn arrow-btn-primary align-self-center ">
            <span class="material-symbols-outlined">arrow_outward</span>
          </div>
        </div>

      </a>
    </li>
  `,
    )
    .join("");
  serviceContainer.innerHTML = cardsHTML;
}
