/********************************************
 * 게시글 목록조회 JS (post_list.js)
 ********************************************/



//구버전 킵
/* =====================
    게시글 작성 버튼
===================== */

/* 
createPostBtn?.addEventListener("click", () => {
    console.log("게시글 작성 버튼 클릭");
    window.location.href = "../html/postCreate.html";
    // TODO: 작성 페이지 이동
});






// JSON 수신 후 HTML 렌더링
document.addEventListener("DOMContentLoaded", () => {
  fetch("http://localhost:8080/posts", {
    method: "GET",
    // credentials: "include",
  })
    .then(res => res.json())
    .then(response => {
      console.log("응답:", response);

      // data 안의 pfdList 꺼내기
      const pfdList = response.data && Array.isArray(response.data.pfdList)
        ? response.data.pfdList
        : [];

      if (pfdList.length === 0) {
        console.warn("게시글 목록이 비어있습니다.");
        return;
      }

      // 게시글 리스트 렌더링
      pfdList.forEach(post => renderPostItem(post));
    })
    .catch(err => {
      console.error("요청 오류:", err);
    });
});





/* =====================
    게시글 렌더링 함수
===================== 
const postList = document.getElementById("postList");

function renderPostItem(postData) {

    const box = document.createElement("div");
    box.className = "post-item";
    //box.id = `post-${postData.id}`;

    // createdDate 필드가 없으므로 fallback 처리
    //const createdDate = postData.createdDate ? postData.createdDate : "";

    box.innerHTML = `
        <div class="post-item-title">${postData.title}</div>

        <div class="post-meta">
            좋아요 0&nbsp;&nbsp; 댓글 0&nbsp;&nbsp; 조회수 0
            <span style="float:right;">11:11:11:11</span>
        </div>

        <div class="post-user-area">
            <div class="post-user-img"></div>
            <div class="post-user-name">${postData.author}</div>
        </div>
    `;

    postList.appendChild(box);
}



/*












/********************************************
 * 게시글 목록조회 JS (post_list.js)
 ********************************************/

/* =====================
    게시글 작성 버튼
===================== */
createPostBtn?.addEventListener("click", () => {
    console.log("게시글 작성 버튼 클릭");
    window.location.href = "../html/postCreate.html";
});



// JSON 수신 후 HTML 렌더링
document.addEventListener("DOMContentLoaded", () => {
    fetch("http://localhost:8080/posts", {
        method: "GET",
        credentials: "include",
    })
        .then(res => res.json())
        .then(response => {
            console.log("응답:", response);

            const pfdList = response.data && Array.isArray(response.data.pfdList)
                ? response.data.pfdList
                : [];

            pfdList.forEach(post => renderPostItem(post));
        })
        .catch(err => {
            console.error("요청 오류:", err);
        });
});


/* =====================
    게시글 렌더링 함수
===================== */
const postList = document.getElementById("postList");

function renderPostItem(postData) {
    const box = document.createElement("div");
    box.className = "post-item";

    // 게시글 ID 저장
    box.dataset.id = postData.id;

    box.innerHTML = `
        <div class="post-item-title">${postData.title}</div>

        <div class="post-meta">
            좋아요 0&nbsp;&nbsp; 댓글 0&nbsp;&nbsp; 조회수 0
            <span style="float:right;">11:11:11:11</span>
        </div>

        <div class="post-user-area">
            <div class="post-user-img"></div>
            <div class="post-user-name">${postData.author}</div>
        </div>
    `;

    postList.appendChild(box);
}


/* ======================================================
    게시글 박스 클릭 → 상세조회 페이지로 이동
====================================================== */
postList.addEventListener("click", (e) => {
    const item = e.target.closest(".post-item");
    if (!item) return;

    const postId = item.dataset.id;
    console.log("클릭한 게시글 ID:", postId);

    // 상세조회 페이지로 이동
    //window.location.href = `../html/postDetail.html?postId=${postId}`;
    window.location.href = `../html/postDetail.html?postId=${postId}`;
});














































/* =====================
    인피니티 스크롤 감지
===================== 
window.addEventListener("scroll", () => {
    const scrollHeight = document.documentElement.scrollHeight;
    const scrollTop = document.documentElement.scrollTop;
    const windowHeight = window.innerHeight;

    if (scrollTop + windowHeight >= scrollHeight - 50) {
        console.log("스크롤 바닥 → 더 불러오기");
        loadDummyPosts(); // TODO: 이후 서버 연동
    }
});
*/
