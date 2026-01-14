firebase.database().ref("groups").on("value", snapshot => {
  let html = "";
  snapshot.forEach(child => {
    html += `<p>${child.key} : ${child.val()}</p>`;
  });
  document.getElementById("data").innerHTML = html;
});
