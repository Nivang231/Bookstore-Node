  window.addEventListener("load", function(){
    // Keep loader for 3 seconds
    setTimeout(function(){
      document.getElementById("loader").style.display = "none";
      document.getElementById("content").style.display = "block";
    }, 1000); // 3000ms = 3 seconds
  });