(function () {
  var count = 0;
  var btn = document.getElementById("cta-btn");
  var status = document.getElementById("cart-status");
  if (!btn || !status) return;
  btn.addEventListener("click", function () {
    count += 1;
    status.textContent = "Cart: " + count + " item(s)";
  });
})();
