const createElements= (arr)=>{
    const htmlElements=arr.map((el)=> ` <span class="btn"> ${el} </span>`);
    return htmlElements.join(" ")
}

const loadLessons = () => {
    fetch("https://openapi.programming-hero.com/api/levels/all")
        .then((res) => res.json())
        .then((json) => displayLesson(json.data))
}
const removeAll=()=>{
 const lessBtn=document.querySelectorAll(".less-btn");
 lessBtn.forEach((btn)=>btn.classList.remove("active"))
}
const loadLevelWord = (id) => {
    const url = `https://openapi.programming-hero.com/api/level/${id}`
    fetch(url)
        .then((res) => res.json())
        .then((data) => {
            removeAll();
            const clickBtn=document.getElementById(`lesson-btn-${id}`);
            clickBtn.classList.add("active")
            displayLevelWord(data.data)})

}
 
const manageSpinner=(status)=>{
    if(status === true){
        document.getElementById("spinner").classList.remove("hidden")
        document.getElementById("details-container").classList.add("hidden")
    }
    else{ document.getElementById("details-container").classList.remove("hidden")
        document.getElementById("spinner").classList.add("hidden")}
}
const loadWordDetail= async(id)=>{
    manageSpinner(true);
    const url=`https://openapi.programming-hero.com/api/word/${id}`

    const res = await fetch(url)
    const details=await res.json()
   displayWordDetails(details.data);
    
}
const displayWordDetails=(word)=>{
console.log(word);
const displayContainer=document.getElementById("details-container");
 displayContainer.innerHTML=`
 <div class="">
  <h2 class="text-2xl font bold">${word.word} <i class="fa-solid fa-microphone-lines"></i> ${word.pronunciation}</h2>
</div>
<div class="">
  <h2 class="font-bold">meaing</h2>
  <p class="">${word.meaning}</p>
</div>
<div class="">
  <h2 class="font-bold">Example</h2>
  <p class="">${word.sentence}</p>
</div>
<div class="">
  <h2 class="text-bold">Synonym</h2>
  <div class="">
  ${createElements(word.synonyms)}
</div>
</div>
 
 `;
document.getElementById("my_modal_5").showModal();
}
const displayLevelWord = (words) => {
    const cardContainer = document.getElementById('card-container');
    cardContainer.innerHTML = "";
    if(words.length === 0 ){
       cardContainer.innerHTML = `
       <div class="div col-span-full text-center py-10 space-y-4">
       <img class="mx-auto" src="./english-janala-resources/assets/alert-error.png" alt="">
  <p class="text-md font-siliguri">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
  <h2 class="text-4xl font-semibold font-siliguri">নেক্সট Lesson এ যান</h2>
</div>
       `;  
       manageSpinner(false)
       return
    }
    words.forEach((word) => {
        // console.log(word);
    //    {id: 5, level: 1, word: 'Eager', meaning: 'আগ্রহী', pronunciation: 'ইগার'} 
        const card = document.createElement('div');
        card.innerHTML = `
   <div class="bg-white rounded-xl shadow-lg py-10 px-5 text-center space-y-4">
<h2 class="font-bold text-2xl">${word.word ? word.word :'word not found'}</h2>
<p class="font-semibold text-md">Meaning /Pronounciation</p>
<div class="font-siliguri font-semibold">${word.meaning ?word.meaning :"nothing" }/${word.pronunciation ? word.pronunciation : "pauya jaini"}</div>
<div class="flex justify-between">
  <button onclick="loadWordDetail(${word.id})" class="btn bg-blue-100 hover:bg-blue-400"><i class="fa-solid fa-circle-info"></i></button>
  <button class="btn bg-blue-100 hover:bg-blue-400"><i class="fa-solid fa-volume-high"></i></button>
</div>
</div>
    `
        cardContainer.appendChild(card);
    })
manageSpinner(false)
}
const displayLesson = (lessons) => {
    // 1.
    const levelContainer = document.getElementById("level-container");
    levelContainer.innerHTML = "";
    // 2
    lessons.forEach((lesson) => {
        // console.log(lesson);

        // 3
        const btndiv = document.createElement('div');
        btndiv.innerHTML = `
    <button id="lesson-btn-${lesson.level_no}" onclick="loadLevelWord(${lesson.level_no})"  class="btn btn-outline btn-primary less-btn"><i class="fa-solid fa-book-open"></i>Lesson- ${lesson.level_no}</button>
`
        levelContainer.appendChild(btndiv);
    })
    // 4

}

loadLessons()