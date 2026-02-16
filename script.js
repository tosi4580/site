
function changeText() {
  const msg = document.getElementById("message");
  if (!msg) return;

  const texts = [
    "趣味は野球です",
    "プロ野球観戦、球場に行くのが好きです",
    "読売ジャイアンツのファンです",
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
