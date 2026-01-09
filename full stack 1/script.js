async function createPost() {
  const content = document.getElementById("content").value;
  await fetch("/post", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content })
  });
  loadPosts();
}

async function loadPosts() {
  const res = await fetch("/posts");
  const posts = await res.json();

  const postDiv = document.getElementById("posts");
  postDiv.innerHTML = "";

  posts.forEach(p => {
    postDiv.innerHTML += `
      <div>
        <p>${p.content}</p>
        <button onclick="likePost('${p._id}')">❤️ ${p.likes}</button>
      </div>
    `;
  });
}

async function likePost(id) {
  await fetch(`/like/${id}`, { method: "POST" });
  loadPosts();
}

loadPosts();
