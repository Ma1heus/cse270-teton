let url = new URL(window.location);
let params  = url.searchParams;
let form = document.querySelector("form")

for (const p of params) {
  let hiddenInput = document.createElement("input");
  hiddenInput.type = "hidden";
  hiddenInput.name = p[0];
  hiddenInput.value = p[1];
  form.appendChild(hiddenInput);
}

let cd = document.querySelector("#currentdate");

if (cd != null){
    cd.value = new Intl.DateTimeFormat("en-US").format(new Date())
}