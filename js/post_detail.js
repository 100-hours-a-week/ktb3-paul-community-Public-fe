/********************************************
 * 게시글 상세조회 JS (post_detail.js)
 ********************************************/


/* =====================
    뒤로가기
===================== */
backBtn?.addEventListener("click", () => {
    console.log("뒤로가기 클릭");
});



/********************************************
 * URL에서 postId 가져오기
 ********************************************/
const urlParams = new URLSearchParams(window.location.search);
const postId = urlParams.get("postId");

console.log("상세조회 postId =", postId);



/********************************************
 * 상세조회 API 요청
 ********************************************/
document.addEventListener("DOMContentLoaded", () => {

    if (!postId) {
        console.error("postId 없음 → 상세조회 불가");
        return;
    }

    fetch(`http://localhost:8080/posts/${postId}`, {
        method: "GET",
        credentials : "include",
    })
        .then(res => res.json())
        .then(response => {
            console.log("상세조회 응답:", response);

            const postDto = response.data.postDto;
            const commentList = response.data.commentDtoList;

            renderPostDetail(postDto);
            renderCommentList(commentList);
        })
        .catch(err => {
            console.error("상세조회 요청 오류:", err);
            
            if (err.response && err.response.status === 403) {
                // 401 Unauthorized 처리 로직
                alert("403거부됨");
                window.location.href = "../html/postList.html";
            }
        })
});



/********************************************
 * 게시글 상세 렌더링
 ********************************************/
function renderPostDetail(postDto) {
    document.querySelector(".post-detail-title").textContent = postDto.title;
    document.querySelector(".post-detail-writer span").textContent = postDto.author;
    document.querySelector(".post-detail-date").textContent = "";
    document.querySelector(".post-detail-content").textContent = postDto.content;
}



/********************************************
 * 통합 삭제 모달 (게시글 + 댓글)
 ********************************************/
const deleteModal = document.getElementById("deleteModal");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalCancelBtn = document.getElementById("modalCancelBtn");
const modalConfirmBtn = document.getElementById("modalConfirmBtn");

let deleteAction = null;

// 모달 열기
function openDeleteModal(title, desc, actionCallback) {
    modalTitle.textContent = title;
    modalDesc.textContent = desc;
    deleteAction = actionCallback;

    deleteModal.classList.remove("hidden");
}

// 모달 닫기
function closeDeleteModal() {
    deleteModal.classList.add("hidden");
    deleteAction = null;
}

modalCancelBtn?.addEventListener("click", closeDeleteModal);

modalConfirmBtn?.addEventListener("click", () => {
    if (deleteAction) deleteAction();
    closeDeleteModal();
});



/********************************************
 * 댓글 렌더링
 ********************************************/
const commentListEl = document.getElementById("commentList");

let isEditing = false;
let editingCommentId = null;

function renderCommentList(commentDtoList) {
    commentListEl.innerHTML = "";

    commentDtoList.forEach(dto => {
        const item = document.createElement("div");
        item.className = "comment-item";

        item.innerHTML = `
            <div class="comment-user">
                <div class="post-user-img"></div>
                <span>${dto.author}</span>
            </div>

            <div class="comment-text">${dto.content}</div>

            <div class="comment-meta">
                <span></span>
                <div class="comment-control">
                    <button class="comment-pill-btn edit" data-id="${dto.id}">수정</button>
                    <button class="comment-pill-btn delete" data-id="${dto.id}">삭제</button>
                </div>
            </div>
        `;

        /* ===== 댓글 수정 ===== */
        item.querySelector(".edit").addEventListener("click", () => {
            console.log("댓글 수정 클릭:", dto.id);

            isEditing = true;
            editingCommentId = dto.id;

            commentInput.value = dto.content;

            commentSubmitBtn.classList.add("hidden");
            commentUpdateBtn.classList.remove("hidden");
        });

        /* ===== 댓글 삭제 ===== */
        item.querySelector(".delete").addEventListener("click", () => {
            console.log("댓글 삭제 클릭:", dto.id);

            openDeleteModal(
                "댓글을 삭제하시겠습니까?",
                "삭제한 댓글은 복구할 수 없습니다.",
                () => deleteComment(dto.id)
            );
        });

        commentListEl.appendChild(item);
    });
}



/********************************************
 * 댓글 등록 (POST)
 ********************************************/
const commentInput = document.getElementById("commentInput");
const commentSubmitBtn = document.getElementById("commentSubmitBtn");
const commentUpdateBtn = document.getElementById("commentUpdateBtn");

commentSubmitBtn?.addEventListener("click", () => {
    const content = commentInput.value.trim();
    if (content.length === 0) return alert("내용을 입력하세요!");

    const reqData = { content };

    fetch(`http://localhost:8080/posts/${postId}/comments`, {
        method: "POST",
        credentials : "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reqData)
    })
        .then(res => res.json())
        .then(response=> {
            console.log("댓글 등록 응답:", response);
            location.reload();
        })
        .catch(err => console.error("댓글 등록 오류:", err));
});



/********************************************
 * 댓글 수정 (PATCH)
 ********************************************/
commentUpdateBtn?.addEventListener("click", () => {
    if (!isEditing || !editingCommentId) return;

    const content = commentInput.value.trim();
    if (content.length === 0) return alert("내용을 입력하세요!");

    const reqData = { content };

    fetch(`http://localhost:8080/posts/${postId}/comments/${editingCommentId}`, {
        method: "PATCH",
        credentials:"include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reqData)
    })
        .then(res => res.json())
        .then(data => {
            console.log("댓글 수정 응답:", data);
            location.reload();
        })
        .catch(err => console.error("댓글 수정 오류:", err));
});



/********************************************
 * 댓글 삭제 (DELETE)
 ********************************************/
function deleteComment(commentId) {
    fetch(`http://localhost:8080/posts/${postId}/comments/${commentId}`, {
        method: "DELETE",
        credentials: "include",
    })
        .then(res => res.json())
        .then(data => {
            console.log("댓글 삭제 완료:", data);
            setTimeout(() => {
                //window.location.href = "../html/postList.html";
                location.reload();
            }, 3000);
        })
        .catch(err => console.error("댓글 삭제 오류:", err));
}



/********************************************
 * 게시글 수정 버튼
 ********************************************/
postEditBtn?.addEventListener("click", () => {
    window.location.href = `../html/postUpdate.html?postId=${postId}`;
});



/********************************************
 * 게시글 삭제 버튼 → 통합 모달 적용
 ********************************************/
postDeleteBtn?.addEventListener("click", () => {
    openDeleteModal(
        "게시글을 삭제하시겠습니까?",
        "삭제한 내용은 복구할 수 없습니다.",
        () => deletePost(postId)
    );
});


/********************************************
 * 게시글 삭제 API 요청
 ********************************************/
function deletePost(postId) {
    fetch(`http://localhost:8080/posts/${postId}`, {
        method: "DELETE",
        credentials: "include",
    })
        .then(res => res.json())
        .then(data => {
            console.log("게시글 삭제 응답:", data);

            if (data.status == 403) {
             alert("403거부됨");
             window.location.href = `../html/postDetail.html?postId=${postId}`;
            }

        })
        .catch(err => console.error("게시글 삭제 오류:", err));
}



/********************************************
 * 댓글 바텀시트 토글
 ********************************************/
const commentSheet = document.getElementById("commentSheet");
const commentToggleBtn = document.getElementById("commentToggleBtn");

commentToggleBtn?.addEventListener("click", () => {
    commentSheet.classList.toggle("open");
});
