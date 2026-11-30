const STORAGE_KEYS = {
  albumViews: "memory_album_views_v1",
  photoViews: "memory_photo_views_v1",
};

const CATEGORY_THEMES = {
  旅行: {
    cover:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80",
    tags: ["旅行", "遠景", "街角", "步行", "晨光", "回憶"],
  },
  家庭: {
    cover:
      "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1400&q=80",
    tags: ["家庭", "溫暖", "陪伴", "節日", "相聚", "笑容"],
  },
  風景: {
    cover:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1400&q=80",
    tags: ["風景", "自然", "樹影", "天空", "季節", "山色"],
  },
  日常: {
    cover:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1400&q=80",
    tags: ["日常", "安靜", "街景", "生活", "片刻", "午後"],
  },
  美食: {
    cover:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1400&q=80",
    tags: ["美食", "餐桌", "香氣", "料理", "口感", "聚會"],
  },
  節日活動: {
    cover:
      "https://images.unsplash.com/photo-1482517967863-00e15c9b44be?auto=format&fit=crop&w=1400&q=80",
    tags: ["節日", "活動", "燈飾", "慶典", "夜色", "歡聚"],
  },
  路跑: {
    cover:
      "https://img.crownchung.tw/albums/2026/02/osaka-run/699a98c432c385017c375117.jpg",
    tags: ["路跑", "馬拉松", "大阪", "補給", "賽道", "終點"],
  },
  京都馬拉松: {
    cover:
      "https://img.crownchung.tw/albums/2018/02/kyoto-run/1159-1543798_full.jpg",
    tags: ["路跑", "馬拉松", "京都", "鴨川", "賽道", "完賽"],
  },
};

let albums = [];

const state = {
  filters: {
    keyword: "",
    category: "all",
    year: "all",
    sort: "latest",
    perPage: 6,
  },
  pagination: {
    currentPage: 1,
  },
  currentAlbumId: null,
  currentPhotoIndex: 0,
  isLightboxOriginalSize: false,
  skipNextImageToggle: false,
  lightboxDrag: {
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
    scrollLeft: 0,
    scrollTop: 0,
  },
};

const elements = {
  siteHeader: document.getElementById("siteHeader"),
  brandHomeLink: document.getElementById("brandHomeLink"),
  homeView: document.getElementById("homeView"),
  albumView: document.getElementById("albumView"),
  albumGrid: document.getElementById("albumGrid"),
  emptyState: document.getElementById("emptyState"),
  resultCount: document.getElementById("resultCount"),
  searchInput: document.getElementById("searchInput"),
  categoryFilter: document.getElementById("categoryFilter"),
  yearFilter: document.getElementById("yearFilter"),
  sortFilter: document.getElementById("sortFilter"),
  perPageFilter: document.getElementById("perPageFilter"),
  pagination: document.getElementById("pagination"),
  resetFiltersBtn: document.getElementById("resetFiltersBtn"),
  emptyResetBtn: document.getElementById("emptyResetBtn"),
  scrollFilterBtn: document.getElementById("scrollFilterBtn"),

  statAlbumCount: document.getElementById("statAlbumCount"),
  statPhotoCount: document.getElementById("statPhotoCount"),
  statYearRange: document.getElementById("statYearRange"),

  backHomeBtn: document.getElementById("backHomeBtn"),
  albumCoverImage: document.getElementById("albumCoverImage"),
  albumYearPill: document.getElementById("albumYearPill"),
  albumCategoryPill: document.getElementById("albumCategoryPill"),
  albumTitle: document.getElementById("albumTitle"),
  albumDescription: document.getElementById("albumDescription"),
  albumPhotoCount: document.getElementById("albumPhotoCount"),
  albumViewCount: document.getElementById("albumViewCount"),
  albumYearText: document.getElementById("albumYearText"),
  photoGrid: document.getElementById("photoGrid"),

  lightbox: document.getElementById("lightbox"),
  lightboxOverlay: document.getElementById("lightboxOverlay"),
  lightboxClose: document.getElementById("lightboxClose"),
  lightboxPrev: document.getElementById("lightboxPrev"),
  lightboxNext: document.getElementById("lightboxNext"),
  lightboxImageWrap: document.querySelector(".lightbox-image-wrap"),
  lightboxImage: document.getElementById("lightboxImage"),
  lightboxHint: document.getElementById("lightboxHint"),
  lightboxVideo: null,
  lightboxPdf: null,
  lightboxTitle: document.getElementById("lightboxTitle"),
  lightboxDescription: document.getElementById("lightboxDescription"),
  lightboxDate: document.getElementById("lightboxDate"),
  lightboxViews: document.getElementById("lightboxViews"),
  lightboxAlbumName: document.getElementById("lightboxAlbumName"),
  lightboxTags: document.getElementById("lightboxTags"),
};

async function generateAlbums() {
  const rawAlbums = [
    {
      id: "album-2025-tokyo",
      name: "2025 東京漫步記",
      year: 2025,
      category: "旅行",
      description: "在清晨與夜色之間，記錄東京街角、車站、橋邊與人群流動的節奏。",
      views: 128,
    },
    {
      id: "album-2024-family",
      name: "2024 家庭小日子",
      year: 2024,
      category: "家庭",
      description: "從週末散步到節日團聚，把平凡卻溫暖的陪伴慢慢收藏下來。",
      views: 176,
    },
    {
      id: "album-2023-mountain",
      name: "2023 山嵐與湖色",
      year: 2023,
      category: "風景",
      description: "把山、雲、風與水的層次收進同一冊裡，留住自然最靜的表情。",
      views: 142,
    },
    {
      id: "album-2022-daily",
      name: "2022 城市日常片刻",
      year: 2022,
      category: "日常",
      description: "沒有特別安排的日子，也有被光線與空氣照亮的細節可回味。",
      views: 109,
    },
    {
      id: "album-2021-food",
      name: "2021 餐桌與香氣",
      year: 2021,
      category: "美食",
      description: "從家常料理到小店甜點，讓每一餐的溫度都留在記憶裡。",
      views: 154,
    },
    {
      id: "album-2020-festival",
      name: "2020 節日與燈火",
      year: 2020,
      category: "節日活動",
      description: "把熱鬧、光點、笑聲與聚會氛圍存成一整年最明亮的一頁。",
      views: 198,
    },
    {
      id: "album-2019-kyoto",
      name: "2019 京都初秋散策",
      year: 2019,
      category: "旅行",
      description: "寺院、巷弄與木造建築之間，把京都初秋最細膩的呼吸記錄下來。",
      views: 165,
    },
    {
      id: "album-2018-seaside",
      name: "2018 海邊與風",
      year: 2018,
      category: "風景",
      description: "把海浪、雲層與風的軌跡放進同一本相簿，留下安靜而開闊的記憶。",
      views: 133,
    },
    {
      id: "album-2026-run",
      name: "2026 大阪馬拉松",
      year: 2026,
      category: "路跑",
      description: "沿著大阪賽道一路前進，從起跑到衝線，把每個熱血時刻完整收藏。",
      views: 133,
    },
    {
      id: "album-2018-kyoto-marathon",
      name: "2018 京都馬拉松",
      year: 2018,
      category: "京都馬拉松",
      description: "以京都街道與河岸風景為背景，完整收錄賽道紀錄與完賽證明。",
      views: 146,
    },
  ];

  const mappedAlbums = await Promise.all(
    rawAlbums.map(async (album, albumIndex) => {
      const theme = CATEGORY_THEMES[album.category] || CATEGORY_THEMES.旅行;

      const photos =
        album.id === "album-2026-run"
          ? await buildRunMediaFromList(album, albumIndex, theme.tags, "osaka-list.txt", "大阪")
          : album.id === "album-2018-kyoto-marathon"
            ? await buildRunMediaFromList(album, albumIndex, theme.tags, "kyoto-list.txt", "京都")
          : Array.from({ length: 8 }, (_, photoIndex) => {
              const id = `${album.id}-photo-${photoIndex + 1}`;
              const seed = `${album.id}-${photoIndex + 1}`;
              const tags = buildPhotoTags(theme.tags, photoIndex);

              return {
                id,
                albumId: album.id,
                title: `${album.name}｜片刻 ${String(photoIndex + 1).padStart(2, "0")}`,
                thumbnail: `https://picsum.photos/seed/${seed}/900/980`,
                image: `https://picsum.photos/seed/${seed}/1600/1200`,
                mediaType: "image",
                description: buildPhotoDescription(album, photoIndex),
                takenDate: buildDate(album.year, photoIndex),
                tags,
                views: 30 + albumIndex * 9 + photoIndex * 4,
              };
            });

      return {
        ...album,
        coverImage: theme.cover,
        photoCount: photos.length,
        photos,
      };
    }),
  );

  return mappedAlbums;
}

async function buildRunMediaFromList(album, albumIndex, baseTags, listFile, cityName) {
  const urls = await loadMediaUrlsFromFile(listFile);
  if (!urls.length) {
    return buildFallbackRunMedia(album, albumIndex, baseTags, cityName);
  }

  return urls.map((url, photoIndex) => {
    const mediaType = getMediaType(url);
    const tags = buildPhotoTags(baseTags, photoIndex);

    return {
      id: `${album.id}-photo-${photoIndex + 1}`,
      albumId: album.id,
      title: buildRunMediaTitle(album.name, photoIndex, mediaType),
      thumbnail: mediaType === "image" ? url : buildMediaThumbnail(url, mediaType),
      image: url,
      mediaType,
      description: buildRunMediaDescription(photoIndex, mediaType, cityName),
      takenDate: buildDate(album.year, photoIndex),
      tags,
      views: 40 + albumIndex * 12 + photoIndex * 3,
    };
  });
}

function buildFallbackRunMedia(album, albumIndex, baseTags, cityName) {
  return Array.from({ length: 8 }, (_, photoIndex) => {
    const seed = `${album.id}-${photoIndex + 1}`;
    return {
      id: `${album.id}-photo-${photoIndex + 1}`,
      albumId: album.id,
      title: `${album.name}｜賽道紀錄 ${String(photoIndex + 1).padStart(3, "0")}`,
      thumbnail: `https://picsum.photos/seed/${seed}/900/980`,
      image: `https://picsum.photos/seed/${seed}/1600/1200`,
      mediaType: "image",
      description: buildRunMediaDescription(photoIndex, "image", cityName),
      takenDate: buildDate(album.year, photoIndex),
      tags: buildPhotoTags(baseTags, photoIndex),
      views: 40 + albumIndex * 12 + photoIndex * 3,
    };
  });
}

async function loadMediaUrlsFromFile(fileName) {
  try {
    const response = await fetch(fileName, { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`Unable to read ${fileName}: ${response.status}`);
    }

    const text = await response.text();
    return text
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
  } catch (error) {
    console.error(`讀取 ${fileName} 失敗，將套用備援內容。`, error);
    return [];
  }
}

function getMediaType(url) {
  if (/\.mp4(\?|$)/i.test(url)) return "video";
  if (/\.pdf(\?|$)/i.test(url)) return "pdf";
  return "image";
}

function buildRunMediaTitle(albumName, photoIndex, mediaType) {
  const sequence = String(photoIndex + 1).padStart(3, "0");
  const suffix = mediaType === "video" ? "完賽影片" : mediaType === "pdf" ? "完走證明" : "賽道紀錄";
  return `${albumName}｜${suffix} ${sequence}`;
}

function buildRunMediaDescription(photoIndex, mediaType, cityName) {
  const descriptions = [
    `沿著${cityName}城市賽道前進，記錄起跑後節奏逐步穩定的瞬間。`,
    "在人群與補給站交錯之間，保留當下最真實的呼吸與步伐。",
    "穿越城市地標與街角應援，把每一步的熱度都收進畫面。",
    "這一段賽程速度與心率都很關鍵，留下最專注的比賽表情。",
    "陽光、風向與路線起伏同時存在，讓這一格特別有臨場感。",
    "把賽道上的努力、穩定與堅持，濃縮成可重溫的片段。",
    "比賽後段的意志與節奏，是這張畫面最有力的註解。",
    "在終點前後的情緒起伏裡，這些影像成為最珍貴的回憶。",
  ];

  if (mediaType === "video") {
    return "完賽影片紀錄，完整保存衝線前後的節奏、聲音與現場氛圍。";
  }

  if (mediaType === "pdf") {
    return `${cityName}馬拉松完走證明文件，保存完賽成果與正式紀錄。`;
  }

  return descriptions[photoIndex % descriptions.length];
}

function buildMediaThumbnail(url, mediaType) {
  if (mediaType === "pdf") {
    return "https://dummyimage.com/900x980/2f4f43/f2f6f4&text=PDF";
  }
  return url;
}

function buildPhotoTags(baseTags, photoIndex) {
  const extra = ["靜謐", "柔光", "步調", "旅途中", "記錄感", "留白", "視角", "日系"];
  return [
    baseTags[photoIndex % baseTags.length],
    baseTags[(photoIndex + 1) % baseTags.length],
    extra[photoIndex % extra.length],
  ];
}

function buildPhotoDescription(album, photoIndex) {
  const descriptions = [
    "這張照片保留了當時最剛好的光線與溫度，像把片刻安靜收進相簿裡。",
    "把移動中的視線停在這一格畫面，讓情緒、顏色與空氣一起留下來。",
    "拍下這張照片時，四周很安靜，只剩風與腳步慢慢穿過場景。",
    "這是一個很平凡卻值得被記住的瞬間，回頭看時會有柔和的熟悉感。",
    "不刻意安排構圖，只想把眼前最自然的光影與節奏好好保存下來。",
    "在日常與回憶交疊的位置，這張照片成了某一年的溫柔註腳。",
    "當時的心情沒有太多言語，反而讓照片更完整承接了那份氛圍。",
    "這一格畫面像把時間放慢了些，讓人可以重新看見當下的細節。",
  ];

  return `${descriptions[photoIndex % descriptions.length]}（${album.name}）`;
}

function buildDate(year, index) {
  const month = String((index % 8) + 1).padStart(2, "0");
  const day = String(((index * 3 + 8) % 28) || 28).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getStoredMap(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || {};
  } catch (error) {
    return {};
  }
}

function setStoredMap(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function getAlbumViews(album) {
  const map = getStoredMap(STORAGE_KEYS.albumViews);
  return typeof map[album.id] === "number" ? map[album.id] : album.views;
}

function getPhotoViews(photo) {
  const map = getStoredMap(STORAGE_KEYS.photoViews);
  return typeof map[photo.id] === "number" ? map[photo.id] : photo.views;
}

function incrementAlbumViews(albumId) {
  const album = albums.find((item) => item.id === albumId);
  if (!album) return;

  const map = getStoredMap(STORAGE_KEYS.albumViews);
  const current = typeof map[albumId] === "number" ? map[albumId] : album.views;
  map[albumId] = current + 1;
  setStoredMap(STORAGE_KEYS.albumViews, map);
}

function incrementPhotoViews(photoId) {
  const photo = albums.flatMap((album) => album.photos).find((item) => item.id === photoId);
  if (!photo) return;

  const map = getStoredMap(STORAGE_KEYS.photoViews);
  const current = typeof map[photoId] === "number" ? map[photoId] : photo.views;
  map[photoId] = current + 1;
  setStoredMap(STORAGE_KEYS.photoViews, map);
}

async function init() {
  albums = await generateAlbums();
  renderHeroStats();
  populateFilters();
  bindEvents();
  renderAlbumGrid();
  updateHeaderOnScroll();
}

function renderHeroStats() {
  const photoTotal = albums.reduce((sum, album) => sum + album.photoCount, 0);
  const years = albums.map((album) => album.year).sort((a, b) => a - b);

  elements.statAlbumCount.textContent = String(albums.length);
  elements.statPhotoCount.textContent = String(photoTotal);
  elements.statYearRange.textContent = `${years[0]} - ${years[years.length - 1]}`;
}

function populateFilters() {
  const categories = [...new Set(albums.map((album) => album.category))];
  const years = [...new Set(albums.map((album) => album.year))].sort((a, b) => b - a);

  categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    elements.categoryFilter.appendChild(option);
  });

  years.forEach((year) => {
    const option = document.createElement("option");
    option.value = String(year);
    option.textContent = String(year);
    elements.yearFilter.appendChild(option);
  });

  elements.sortFilter.value = state.filters.sort;
  elements.perPageFilter.value = String(state.filters.perPage);
}

function bindEvents() {
  elements.searchInput.addEventListener("input", (event) => {
    state.filters.keyword = event.target.value.trim().toLowerCase();
    state.pagination.currentPage = 1;
    renderAlbumGrid();
  });

  elements.categoryFilter.addEventListener("change", (event) => {
    state.filters.category = event.target.value;
    state.pagination.currentPage = 1;
    renderAlbumGrid();
  });

  elements.yearFilter.addEventListener("change", (event) => {
    state.filters.year = event.target.value;
    state.pagination.currentPage = 1;
    renderAlbumGrid();
  });

  elements.sortFilter.addEventListener("change", (event) => {
    state.filters.sort = event.target.value;
    state.pagination.currentPage = 1;
    renderAlbumGrid();
  });

  elements.perPageFilter.addEventListener("change", (event) => {
    state.filters.perPage = Number(event.target.value);
    state.pagination.currentPage = 1;
    renderAlbumGrid();
  });

  elements.resetFiltersBtn.addEventListener("click", resetFilters);
  elements.emptyResetBtn.addEventListener("click", resetFilters);

  elements.scrollFilterBtn.addEventListener("click", () => {
    document.getElementById("albumSection").scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  });

  elements.backHomeBtn.addEventListener("click", goHome);

  elements.brandHomeLink.addEventListener("click", (event) => {
    event.preventDefault();
    goHome();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  elements.lightboxOverlay.addEventListener("click", closeLightbox);
  elements.lightboxClose.addEventListener("click", closeLightbox);
  elements.lightboxPrev.addEventListener("click", showPrevPhoto);
  elements.lightboxNext.addEventListener("click", showNextPhoto);
  elements.lightboxImage.addEventListener("click", toggleLightboxOriginalSize);
  elements.lightboxImageWrap.addEventListener("pointerdown", handleLightboxPointerDown);

  window.addEventListener("pointermove", handleLightboxPointerMove);
  window.addEventListener("pointerup", handleLightboxPointerUp);
  window.addEventListener("pointercancel", handleLightboxPointerUp);

  window.addEventListener("keydown", handleKeydown);
  window.addEventListener("scroll", updateHeaderOnScroll);
}

function updateHeaderOnScroll() {
  if (window.scrollY > 10) {
    elements.siteHeader.classList.add("scrolled");
  } else {
    elements.siteHeader.classList.remove("scrolled");
  }
}

function resetFilters() {
  state.filters = {
    keyword: "",
    category: "all",
    year: "all",
    sort: "latest",
    perPage: 6,
  };
  state.pagination.currentPage = 1;

  elements.searchInput.value = "";
  elements.categoryFilter.value = "all";
  elements.yearFilter.value = "all";
  elements.sortFilter.value = "latest";
  elements.perPageFilter.value = "6";

  renderAlbumGrid();
}

function getFilteredAlbums() {
  const filtered = albums.filter((album) => {
    const matchesKeyword =
      !state.filters.keyword ||
      album.name.toLowerCase().includes(state.filters.keyword) ||
      album.description.toLowerCase().includes(state.filters.keyword);

    const matchesCategory =
      state.filters.category === "all" || album.category === state.filters.category;

    const matchesYear =
      state.filters.year === "all" || String(album.year) === state.filters.year;

    return matchesKeyword && matchesCategory && matchesYear;
  });

  if (state.filters.sort === "popular") {
    filtered.sort((a, b) => getAlbumViews(b) - getAlbumViews(a));
  } else {
    filtered.sort((a, b) => b.year - a.year);
  }

  return filtered;
}

function getPaginationData(items) {
  const perPage = state.filters.perPage;
  const totalPages = Math.max(1, Math.ceil(items.length / perPage));

  if (state.pagination.currentPage > totalPages) {
    state.pagination.currentPage = totalPages;
  }
  if (state.pagination.currentPage < 1) {
    state.pagination.currentPage = 1;
  }

  const startIndex = (state.pagination.currentPage - 1) * perPage;
  const paginatedItems = items.slice(startIndex, startIndex + perPage);

  return {
    totalPages,
    currentPage: state.pagination.currentPage,
    paginatedItems,
  };
}

function renderAlbumGrid() {
  const filteredAlbums = getFilteredAlbums();
  const { totalPages, currentPage, paginatedItems } = getPaginationData(filteredAlbums);

  elements.albumGrid.innerHTML = "";
  elements.resultCount.textContent = String(filteredAlbums.length);

  if (!filteredAlbums.length) {
    elements.emptyState.classList.remove("hidden");
    elements.pagination.innerHTML = "";
    return;
  }

  elements.emptyState.classList.add("hidden");

  paginatedItems.forEach((album) => {
    const card = document.createElement("article");
    card.className = "album-card reveal-up";

    card.innerHTML = `
      <button class="album-card-button" type="button" data-album-id="${album.id}" aria-label="打開相簿 ${album.name}">
        <div class="album-card-media">
          <div class="album-chip-row">
            <span class="album-chip">${album.year}</span>
            <span class="album-chip">${album.category}</span>
          </div>
          <img src="${album.coverImage}" alt="${album.name}" loading="lazy" />
        </div>
        <div class="album-card-body">
          <div class="album-title-row">
            <h3>${album.name}</h3>
            <div class="album-views">
              點閱率
              <strong>${formatViews(getAlbumViews(album))}</strong>
            </div>
          </div>
          <p class="album-description">${album.description}</p>
          <div class="album-meta-list">
            <div class="meta-item">
              <span>照片數量</span>
              <strong>${album.photoCount} 張</strong>
            </div>
            <div class="meta-item">
              <span>年份分類</span>
              <strong>${album.year}</strong>
            </div>
          </div>
        </div>
      </button>
    `;

    card.querySelector(".album-card-button").addEventListener("click", () => openAlbum(album.id));
    elements.albumGrid.appendChild(card);
  });

  renderPagination(totalPages, currentPage);
}

function renderPagination(totalPages, currentPage) {
  if (totalPages <= 1) {
    elements.pagination.innerHTML = "";
    return;
  }

  const pageItems = buildPaginationItems(totalPages, currentPage);
  const prevDisabled = currentPage === 1 ? "disabled" : "";
  const nextDisabled = currentPage === totalPages ? "disabled" : "";

  elements.pagination.innerHTML = `
    <div class="pagination-inner">
      <button class="pagination-btn pagination-prev" type="button" data-page="${currentPage - 1}" ${prevDisabled}>上一頁</button>
      <div class="pagination-pages">
        ${pageItems
          .map((item) => {
            if (item === "...") {
              return `<span class="pagination-ellipsis">...</span>`;
            }
            const activeClass = item === currentPage ? "is-active" : "";
            return `<button class="pagination-btn pagination-page ${activeClass}" type="button" data-page="${item}">${item}</button>`;
          })
          .join("")}
      </div>
      <button class="pagination-btn pagination-next" type="button" data-page="${currentPage + 1}" ${nextDisabled}>下一頁</button>
    </div>
  `;

  elements.pagination.querySelectorAll("button[data-page]").forEach((button) => {
    button.addEventListener("click", () => {
      const page = Number(button.dataset.page);
      if (!page || page < 1 || page > totalPages || page === state.pagination.currentPage) return;

      state.pagination.currentPage = page;
      renderAlbumGrid();

      document.getElementById("albumSection").scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  });
}

function buildPaginationItems(totalPages, currentPage) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  if (currentPage <= 4) {
    return [1, 2, 3, 4, 5, "...", totalPages];
  }

  if (currentPage >= totalPages - 3) {
    return [1, "...", totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
  }

  return [1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages];
}

function openAlbum(albumId) {
  const album = albums.find((item) => item.id === albumId);
  if (!album) return;

  state.currentAlbumId = albumId;
  incrementAlbumViews(albumId);

  elements.homeView.classList.remove("view-active");
  elements.albumView.classList.add("view-active");

  renderAlbumDetail(album);
  renderPhotoGrid(album);

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function goHome() {
  closeLightbox(true);
  state.currentAlbumId = null;
  elements.albumView.classList.remove("view-active");
  elements.homeView.classList.add("view-active");
  renderAlbumGrid();
}

function renderAlbumDetail(album) {
  elements.albumCoverImage.src = album.coverImage;
  elements.albumCoverImage.alt = album.name;
  elements.albumYearPill.textContent = String(album.year);
  elements.albumCategoryPill.textContent = album.category;
  elements.albumTitle.textContent = album.name;
  elements.albumDescription.textContent = album.description;
  elements.albumPhotoCount.textContent = String(album.photoCount);
  elements.albumViewCount.textContent = formatViews(getAlbumViews(album));
  elements.albumYearText.textContent = String(album.year);
}

function renderPhotoGrid(album) {
  elements.photoGrid.innerHTML = "";

  album.photos.forEach((photo, index) => {
    const card = document.createElement("article");
    card.className = "photo-card reveal-up";
    const previewTags = photo.tags.slice(0, 3);

    card.innerHTML = `
      <button class="photo-card-button" type="button" data-photo-index="${index}" aria-label="開啟照片 ${photo.title}">
        <div class="photo-media">
          ${renderPhotoMedia(photo)}
        </div>
        <div class="photo-body">
          <div class="photo-title-row">
            <h4>${photo.title}</h4>
            <span class="photo-views">${formatViews(getPhotoViews(photo))} 次</span>
          </div>
          <div class="photo-tags">
            ${previewTags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
          </div>
        </div>
      </button>
    `;

    card.querySelector(".photo-card-button").addEventListener("click", () => openLightbox(index));
    elements.photoGrid.appendChild(card);
  });
}

function renderPhotoMedia(photo) {
  if (photo.mediaType === "video") {
    return `
      <video src="${photo.image}" preload="metadata" muted playsinline></video>
      <span class="media-badge" aria-hidden="true">影片</span>
    `;
  }

  if (photo.mediaType === "pdf") {
    return `
      <div class="pdf-preview" aria-hidden="true">
        <span class="pdf-preview-mark">PDF</span>
      </div>
      <span class="media-badge" aria-hidden="true">PDF</span>
    `;
  }

  return `<img src="${photo.thumbnail}" alt="${photo.title}" loading="lazy" />`;
}

function openLightbox(photoIndex) {
  const album = getCurrentAlbum();
  if (!album) return;

  const photo = album.photos[photoIndex];
  if (!photo) return;

  state.currentPhotoIndex = photoIndex;
  incrementPhotoViews(photo.id);
  renderLightboxPhoto();

  elements.lightbox.classList.remove("hidden");
  requestAnimationFrame(() => {
    elements.lightbox.classList.add("active");
    elements.lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  });
}

function closeLightbox(force = false) {
  if (elements.lightbox.classList.contains("hidden") && !force) return;

  resetLightboxImageSize();

  if (elements.lightboxVideo) {
    elements.lightboxVideo.pause();
    elements.lightboxVideo.removeAttribute("src");
  }

  if (elements.lightboxPdf) {
    elements.lightboxPdf.removeAttribute("src");
  }

  elements.lightbox.classList.remove("active");
  elements.lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";

  const hideLightbox = () => {
    elements.lightbox.classList.add("hidden");
    elements.lightbox.removeEventListener("transitionend", hideLightbox);
  };

  if (force) {
    elements.lightbox.classList.add("hidden");
  } else {
    elements.lightbox.addEventListener("transitionend", hideLightbox);
    setTimeout(() => {
      if (!elements.lightbox.classList.contains("hidden")) {
        elements.lightbox.classList.add("hidden");
      }
    }, 450);
  }

  const album = getCurrentAlbum();
  if (album) renderPhotoGrid(album);
}

function showPrevPhoto() {
  const album = getCurrentAlbum();
  if (!album) return;

  state.currentPhotoIndex =
    (state.currentPhotoIndex - 1 + album.photos.length) % album.photos.length;
  incrementPhotoViews(album.photos[state.currentPhotoIndex].id);
  renderLightboxPhoto();
}

function showNextPhoto() {
  const album = getCurrentAlbum();
  if (!album) return;

  state.currentPhotoIndex = (state.currentPhotoIndex + 1) % album.photos.length;
  incrementPhotoViews(album.photos[state.currentPhotoIndex].id);
  renderLightboxPhoto();
}

function renderLightboxPhoto() {
  const album = getCurrentAlbum();
  if (!album) return;

  const photo = album.photos[state.currentPhotoIndex];
  if (!photo) return;

  renderLightboxMedia(photo);
  elements.lightboxTitle.textContent = photo.title;
  elements.lightboxDescription.textContent = photo.description;
  elements.lightboxDate.textContent = formatDate(photo.takenDate);
  elements.lightboxViews.textContent = `${formatViews(getPhotoViews(photo))} 次`;
  elements.lightboxAlbumName.textContent = album.name;
  elements.lightboxTags.innerHTML = photo.tags.map((tag) => `<span class="tag">${tag}</span>`).join("");
}

function renderLightboxMedia(photo) {
  if (photo.mediaType === "video") {
    resetLightboxImageSize();
    elements.lightboxHint.classList.add("hidden");

    if (!elements.lightboxVideo) {
      const video = document.createElement("video");
      video.className = "lightbox-video";
      video.controls = true;
      video.playsInline = true;
      elements.lightboxImageWrap.appendChild(video);
      elements.lightboxVideo = video;
    }

    elements.lightboxImage.classList.add("hidden");
    elements.lightboxImage.removeAttribute("src");

    if (elements.lightboxPdf) {
      elements.lightboxPdf.classList.add("hidden");
      elements.lightboxPdf.removeAttribute("src");
    }

    elements.lightboxVideo.src = photo.image;
    elements.lightboxVideo.classList.remove("hidden");
    elements.lightboxVideo.load();
    return;
  }

  if (photo.mediaType === "pdf") {
    resetLightboxImageSize();
    elements.lightboxHint.classList.add("hidden");

    if (!elements.lightboxPdf) {
      const iframe = document.createElement("iframe");
      iframe.className = "lightbox-pdf";
      iframe.title = "PDF 文件預覽";
      elements.lightboxImageWrap.appendChild(iframe);
      elements.lightboxPdf = iframe;
    }

    if (elements.lightboxVideo) {
      elements.lightboxVideo.pause();
      elements.lightboxVideo.removeAttribute("src");
      elements.lightboxVideo.classList.add("hidden");
    }

    elements.lightboxImage.classList.add("hidden");
    elements.lightboxImage.removeAttribute("src");

    elements.lightboxPdf.src = photo.image;
    elements.lightboxPdf.classList.remove("hidden");
    return;
  }

  if (elements.lightboxVideo) {
    elements.lightboxVideo.pause();
    elements.lightboxVideo.removeAttribute("src");
    elements.lightboxVideo.classList.add("hidden");
  }

  if (elements.lightboxPdf) {
    elements.lightboxPdf.classList.add("hidden");
    elements.lightboxPdf.removeAttribute("src");
  }

  resetLightboxImageSize();
  elements.lightboxImage.classList.remove("hidden");
  elements.lightboxImage.src = photo.image;
  elements.lightboxImage.alt = photo.title;
  elements.lightboxImage.title = "點擊可切換原尺寸顯示";
  elements.lightboxHint.classList.remove("hidden");
  updateLightboxHint();
}

function toggleLightboxOriginalSize() {
  if (elements.lightboxImage.classList.contains("hidden")) return;
  if (!elements.lightboxImage.getAttribute("src")) return;
  if (state.skipNextImageToggle) {
    state.skipNextImageToggle = false;
    return;
  }

  state.isLightboxOriginalSize = !state.isLightboxOriginalSize;
  elements.lightboxImageWrap.classList.toggle("is-original-size", state.isLightboxOriginalSize);
  elements.lightbox.classList.toggle("is-image-focus", state.isLightboxOriginalSize);
  updateLightboxHint();
}

function resetLightboxImageSize() {
  state.isLightboxOriginalSize = false;
  state.skipNextImageToggle = false;
  state.lightboxDrag.active = false;
  state.lightboxDrag.moved = false;
  elements.lightboxImageWrap.classList.remove("is-original-size");
  elements.lightboxImageWrap.classList.remove("is-dragging");
  elements.lightbox.classList.remove("is-image-focus");
  elements.lightboxImageWrap.scrollLeft = 0;
  elements.lightboxImageWrap.scrollTop = 0;
}

function updateLightboxHint() {
  if (elements.lightboxHint.classList.contains("hidden")) return;

  elements.lightboxHint.textContent = state.isLightboxOriginalSize
    ? "拖曳可移動畫面，再點一次返回"
    : "點擊切換原尺寸";
}

function handleLightboxPointerDown(event) {
  if (!state.isLightboxOriginalSize) return;
  if (elements.lightboxImage.classList.contains("hidden")) return;

  state.lightboxDrag.active = true;
  state.lightboxDrag.moved = false;
  state.lightboxDrag.startX = event.clientX;
  state.lightboxDrag.startY = event.clientY;
  state.lightboxDrag.scrollLeft = elements.lightboxImageWrap.scrollLeft;
  state.lightboxDrag.scrollTop = elements.lightboxImageWrap.scrollTop;
  elements.lightboxImageWrap.classList.add("is-dragging");
}

function handleLightboxPointerMove(event) {
  if (!state.lightboxDrag.active) return;

  const deltaX = event.clientX - state.lightboxDrag.startX;
  const deltaY = event.clientY - state.lightboxDrag.startY;

  if (Math.abs(deltaX) > 3 || Math.abs(deltaY) > 3) {
    state.lightboxDrag.moved = true;
  }

  elements.lightboxImageWrap.scrollLeft = state.lightboxDrag.scrollLeft - deltaX;
  elements.lightboxImageWrap.scrollTop = state.lightboxDrag.scrollTop - deltaY;
}

function handleLightboxPointerUp() {
  if (!state.lightboxDrag.active) return;

  state.lightboxDrag.active = false;
  elements.lightboxImageWrap.classList.remove("is-dragging");

  if (state.lightboxDrag.moved) {
    state.skipNextImageToggle = true;
  }
}

function getCurrentAlbum() {
  return albums.find((album) => album.id === state.currentAlbumId) || null;
}

function handleKeydown(event) {
  const isLightboxOpen = !elements.lightbox.classList.contains("hidden");

  if (!isLightboxOpen) return;

  if (event.key === "Escape") {
    closeLightbox();
  } else if (event.key === "ArrowLeft") {
    showPrevPhoto();
  } else if (event.key === "ArrowRight") {
    showNextPhoto();
  }
}

function formatViews(value) {
  return new Intl.NumberFormat("zh-TW").format(value);
}

function formatDate(dateString) {
  const [year, month, day] = dateString.split("-");
  return `${year} 年 ${month} 月 ${day} 日`;
}

init();