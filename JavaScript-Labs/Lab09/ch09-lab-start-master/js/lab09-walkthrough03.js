/* code goes here */
var first = document.getElementById("first");
var text = document.createTextNode("this is programmatically created");
var p = document.createElement("p");
p.appendChild(text);      // chèn text vào <p>
first.appendChild(p);     // chèn <p> vào div "first"

var icons = document.getElementById("iconList");
icons.removeChild(document.getElementById("deleteThisOne")) 