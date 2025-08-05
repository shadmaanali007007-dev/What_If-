function search() {
  const input = document.getElementById('searchInput').value.toLowerCase();
  if (input.includes("ai") || input.includes("tech")) {
    alert("Showing results for: " + input);
    window.location.href = "trending.html";
  } else {
    alert("No results found for: " + input);
  }
}
// story.js part - story page ke liye
window.addEventListener("DOMContentLoaded", () => {
  console.log("Page loaded");

  if (!window.location.pathname.includes("story.html")) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  console.log("Story ID from URL:", id); // ✅ Debug

  const story = stories[id];
  console.log("Story loaded:", story); // ✅ Debug

  if (!story) {
    document.body.innerHTML = "<h2>Story not found</h2>";
    return;
  }

  document.getElementById("story-title").innerText = story.title;
  document.getElementById("story-date").innerText = story.date;
  document.getElementById("story-category").innerText = story.category;
  document.getElementById("story-image").src = story.image;
  document.getElementById("story-content").innerHTML = story.content;
});
