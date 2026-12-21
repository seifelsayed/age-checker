document.getElementById("check").addEventListener("click", function () {
  var userAge = document.getElementById("text-input").value;
  if (Number(userAge) >= 18) {
    document.getElementById("print").classList.add("text-success");
    document.getElementById("print").classList.remove("text-danger");

    document.getElementById("print").innerHTML = "Allowed";
  } else if (userAge == "") {
    document.getElementById("print").innerHTML = "Please enter an number";

    document.getElementById("print").classList.remove("text-success");
    document.getElementById("print").classList.add("text-danger");
  } else {
    document.getElementById("print").innerHTML = "Not allowed";

    document.getElementById("print").classList.remove("text-success");
    document.getElementById("print").classList.add("text-danger");
  }
});
