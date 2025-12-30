let bnt=document.getElementById("bnt")
bnt.addEventListener("click",function aven(){
  let inputText=document.getElementById("input").value.trim();
  inputText.value=""

const anuaList=document.querySelector('ul')
let newList=document.createElement('li')
newList.innerText=inputText

newList.style.color='red'
newList.style.listStyle='none'
newList.style.padding='10px'
newList.style.marginBottom='10px'
newList.style.borderRadius='8px'
newList.style.boxShadow='2px 2px 10px'
})
anuaList.append(newList)
})


