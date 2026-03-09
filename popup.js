document.querySelector("button").addEventListener("click",()=>{
    alert("Extension added");
})

let textAreaElement=document.getElementById("text");
let but=document.getElementById("save");

but.addEventListener("click",()=>{
    chrome.storage.local.set({note:textAreaElement.value},()=>{
        console.log("Notes saved");
    });
    

})

chrome.storage.local.get(["note"],(response)=>{
    if(response){
        textAreaElement.value+="\n"+response.note;
    }
})