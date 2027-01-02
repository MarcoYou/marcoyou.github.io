// 예전 주소에서 고른 항목까지 새 주소로 옮긴다
location.replace(document.querySelector("link[rel=canonical]").getAttribute("href").replace(/^https:\/\/[^/]+/,"")+location.search+location.hash);
