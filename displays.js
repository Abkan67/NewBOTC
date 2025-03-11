opennotepadbutton.addEventListener("click", opennotepad);
function opennotepad() {
  notepaddiv.style.display="block";
}
closenotepadbutton.addEventListener("click", closenotepad);
function closenotepad() {
  notepaddiv.style.display="none";
}
opencharscriptbutton.addEventListener("click", opencharscript);
function opencharscript() {
  charscriptdiv.style.display="block";
  opencharscriptbutton.style.display="none";
}
closecharscriptbutton.addEventListener("click", closecharscript);
function closecharscript() {
  charscriptdiv.style.display="none";
  opencharscriptbutton.style.display="block";
}
function loadModuleInCharDisplay() {
  for(role in allrolestemplate.worker) {
    const newExplanation = document.createElement("div");
    const newExplanationText = document.createTextNode(""+allrolestemplate.worker[role]+": "+allrolesabilities[allrolestemplate.worker[role]].description);
    newExplanation.appendChild(newExplanationText);
    newExplanation.setAttribute("class", "scriptRoleDisplay")
    document.getElementsByClassName("scriptElementDisplay")[0].appendChild(newExplanation);
  }
  for(role in allrolestemplate.liability) {
    const newExplanation = document.createElement("div");
    const newExplanationText = document.createTextNode(""+allrolestemplate.liability[role]+": "+allrolesabilities[allrolestemplate.liability[role]].description);
    newExplanation.appendChild(newExplanationText);
    newExplanation.setAttribute("class", "scriptRoleDisplay")
    document.getElementsByClassName("scriptElementDisplay")[1].appendChild(newExplanation);
  }
  for(role in allrolestemplate.accomplice) {
    const newExplanation = document.createElement("div");
    const newExplanationText = document.createTextNode(""+allrolestemplate.accomplice[role]+": "+allrolesabilities[allrolestemplate.accomplice[role]].description);
    newExplanation.appendChild(newExplanationText);
    newExplanation.setAttribute("class", "scriptRoleDisplay")
    document.getElementsByClassName("scriptElementDisplay")[2].appendChild(newExplanation);
  }
  for(role in allrolestemplate.gangster) {
    const newExplanation = document.createElement("div");
    const newExplanationText = document.createTextNode(""+allrolestemplate.gangster[role]+": "+allrolesabilities[allrolestemplate.gangster[role]].description);
    newExplanation.appendChild(newExplanationText);
    newExplanation.setAttribute("class", "scriptRoleDisplay")
    document.getElementsByClassName("scriptElementDisplay")[3].appendChild(newExplanation);
  }
}