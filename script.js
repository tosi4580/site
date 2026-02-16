
function changeText() {
  const msg = document.getElementById("message");
  if (!msg) return;

  const texts = [
    "趣味は野球",
    "プロ野球観戦",
    "読売ジャイアンツのファン",
    "自分でプレイするのも好きです"
  ];

  const current = msg.getAttribute("data-i") ?? "0";
  const i = (parseInt(current, 10) + 1) % texts.length;

  msg.textContent = texts[i];
  msg.setAttribute("data-i", String(i));


  msg.classList.remove("pop");
  void msg.offsetWidth; 
  msg.classList.add("pop");
}
