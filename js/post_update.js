/********************************************
 * 게시글 수정 JS  
 ********************************************/

/* =====================
    URL에서 postId 읽기
===================== */
const urlParams = new URLSearchParams(window.location.search);
const postId = urlParams.get("postId");

console.log("수정할 게시글 ID =", postId);



/* =====================
    뒤로가기
===================== */
backBtn?.addEventListener("click", () => {
    console.log("뒤로가기 클릭");
    window.history.back();
});



/* =====================
    수정하기 버튼 클릭
===================== */
postUpdateBtn?.addEventListener("click", () => {
    console.log("게시글 수정하기 클릭됨");

    // 1. 입력값 수집
    const title = document.getElementById("postTitleInput").value;
    const content = document.getElementById("postContentInput").value;

    // 2. 요청 JSON 만들기
    const reqData = {
        //조건문 추가 (if 데이터 빈칸이면 -> 'null'로 입력. Not 빈칸.)
        title: title,
        content: content
    };

    console.log("전송 데이터:", reqData);

    // 3. PATCH 요청 보내기
    fetch(`http://localhost:8080/posts/${postId}`, {
        method: "PATCH",
        credentials : "include",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(reqData)
    })
    .then(res => res.json())
    .then(data => {
        console.log("게시글 수정 응답:", data);
        
        if (data.status == 403) {
             // 401 Unauthorized 처리 로직
             alert("403거부됨");
             window.location.href = `../html/postDetail.html?postId=${postId}`;
        }

    })
    .catch(err => {
        console.error("게시글 수정 요청 실패:", err); 

    });

});



/* =====================
    이미지 업로드
===================== */
postImageInput?.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) {
        console.log("이미지 변경 선택됨:", file.name);
        // TODO: 이미지 미리보기 필요 시 추가할 것
    }
});
