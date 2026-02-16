let pointHomeEl = document.getElementById("pointHome");
let pointGuestEl = document.getElementById("pointGuest");
let resultHome = 0;
let resultGuest = 0;

function incre1PointHome() {
  resultHome += 1;
  pointHomeEl.textContent = resultHome;
}

function incre2PointHome() {
  resultHome += 2;
  pointHomeEl.textContent = resultHome;
}

function incre3PointHome() {
  resultHome += 3;
  pointHomeEl.textContent = resultHome;
}

function incre1PointGuest() {
  resultGuest += 1;
  pointGuestEl.textContent = resultGuest;
}

function incre2PointGuest() {
  resultGuest += 2;
  pointGuestEl.textContent = resultGuest;
}

function incre3PointGuest() {
  resultGuest += 3;
  pointGuestEl.textContent = resultGuest;
}
