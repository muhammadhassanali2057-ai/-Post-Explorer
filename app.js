const API = "https://dummyjson.com/posts";

const postsList = document.getElementById("postsList");
const postDetail = document.getElementById("postDetail");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

window.onload = () => loadPosts();

async function loadPosts(search = "") {
    const url = search
        ? `${API}/search?q=${encodeURIComponent(search)}`
        : API;

    try {
        const res = await fetch(url);
        const data = await res.json();
        displayPosts(data.posts);
    } catch {
        postsList.innerHTML = "<h3>Failed to Load Posts</h3>";
    }
}

function displayPosts(posts) {
    postsList.innerHTML = "";

    posts.forEach(post => {
        const card = document.createElement("div");
        card.className = "post-card";

        card.innerHTML = `
            <h3>${post.title}</h3>
            <p>${post.body.substring(0,80)}...</p>
        `;

        card.onclick = () => showPost(post);

        postsList.appendChild(card);
    });
}

function showPost(post) {
    const tags = post.tags
        .map(tag => `<span class="tag">#${tag}</span>`)
        .join("");

    const likes =
        typeof post.reactions === "object"
            ? post.reactions.likes
            : post.reactions;

    postDetail.innerHTML = `
        <h2>${post.title}</h2>

        <div class="post-tags">
            ${tags}
        </div>

        <p>${post.body}</p>

        <div class="post-meta">
            <span>❤️ ${likes}</span>
            <span>👁 ${post.views}</span>
            <span>👤 User ${post.userId}</span>
        </div>
    `;
}

searchBtn.onclick = () => loadPosts(searchInput.value);

searchInput.addEventListener("keyup", e => {
    if (e.key === "Enter") {
        loadPosts(searchInput.value);
    }
});