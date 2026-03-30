const createElements = (arr) => {
  console.log("synonym:", arr);

      if (!arr) return "";
  const htmlElements = arr.map (el => `<span class="btn">${el}</span>`);
  return(htmlElements.join(" "));
}
function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}

const manageSpinner = (status) => {
  if(status==true){
  document.getElementById("spinner").classList.remove("hidden");
  document.getElementById("word-container").classList.add("hidden");
  }
  else{
    document.getElementById("spinner").classList.add("hidden");
    document.getElementById("word-container").classList.remove("hidden");
  }
}
const loadLessons = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all")
  .then((res) => res.json())
  .then((json) => displayLessons(json.data));
}

 const removeActive=()=>{
  
  const lessonButtons = document.querySelectorAll(".lesson-btn");
  // console.log(lessonButtons);
  lessonButtons.forEach ((btn)=>btn.classList.remove("active"));

  


 }


const loadLevelWord = (id) => {
  manageSpinner(true)
  const url = `https://openapi.programming-hero.com/api/level/${id}`;
  
  fetch(url)
  .then((res) => res.json())
  .then((data) => {
    removeActive();

   const clickedBtn = document.getElementById(`lesson-btn-${id}`);

  //  console.log(clickedBtn);
  clickedBtn.classList.add("active");

    displayLevelWord(data.data);
  });
}

const loadWordDetail = async(id) => {
  const url = `https://openapi.programming-hero.com/api/word/${id}`;
  console.log(url);
  const res = await fetch(url);
  const details = await res.json();
  displayWordDetails(details.data);
}

const displayWordDetails = (word) => {
console.log(word);
const detailsBox = document.getElementById("details-container");
detailsBox.innerHTML = `

 <div class="">
        <h2 class="text-2xl font-bold">${word.word} (<i class="fa-solid fa-microphone"></i>: ${word.pronunciation})</h2>
      
    </div>
     <div class="">
        <h2 class="text-2xl font-bold">Meaning</h2>
        <p>${word.meaning}</p>
      </div>
      <div class="">
        <h2 class="text-2xl font-bold">Example</h2>
        <p>${word.sentence}</p>
      </div>
       <div class="">
        <h2 class="font-bold">Synonym</h2>
        <div class="">
         ${createElements(word.synonyms || word.synonyms)}
        </div>

      </div>

`;
document.getElementById("word_modal").showModal();
}

const displayLevelWord = (words) => {
 
  const wordContainer = document.getElementById ("word-container");
  wordContainer.innerHTML = "";

  if(words.length == 0){
    wordContainer.innerHTML =` <div class="text-center  col-span-full rounded-xl py-10 space-y-6">

    <img class="mx-auto" src = "images/alert-error.png" alt="No Data Found" />
    <p class="text-xl font-medium text-gray-400">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
    <h2 class="font-bold text-4xl">নেক্সট Lesson এ যান</h2>
   </div>`;
   manageSpinner(false);
    return;
  }
//   {
//     "id": 88,
//     "level": 1,
//     "word": "Toy",
//     "meaning": "খেলনা",
//     "pronunciation": "টয়"
// }


  words.forEach(word => {
    console.log(word);
    const card = document.createElement("div");
    card.innerHTML = `
    <div class="bg-white rounded-xl shadow-sm text-center py-20 px-5 space-y-4">
    <h2 class="font-bold text-2xl">${word.word ? word.word : "Word not available"}</h2>
    <p class="font-semibold text-xl font-bangla">"${word.meaning ? word.meaning : "Meaning not available"} / ${word.pronunciation ? word.pronunciation : "Pronunciation not available"}"</p>
   
    <div class="flex justify-between items-center">
      <button onclick="loadWordDetail(${word.id})" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF90]"><i class="fa-solid fa-circle-info"></i></button>
      <button onclick="pronounceWord('${word.word}')" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF90]"><i class="fa-solid fa-volume-high"></i></button>
    </div>
    </div>`;
    wordContainer.appendChild(card);
  })
  manageSpinner(false);
}


const displayLessons = (Lessons) => {
// 1-get the container and empty
const levelContainer = document.getElementById("level-container");
levelContainer.innerHTML = "";
// 2-get into every lesson
for (let lesson of Lessons) {

// 3-create element
// console.log(lesson);
const btnDiv = document.createElement("div");
btnDiv.innerHTML = `<button id = "lesson-btn-${lesson.level_no}" onclick="loadLevelWord(${lesson.level_no})" class="btn btn-soft btn-primary lesson-btn">

  <i class="fa-solid fa-book"></i>Lesson - ${lesson.level_no}
  </button>`

 
// 4-append into container


levelContainer.appendChild(btnDiv);

}
}

loadLessons();

document.getElementById("btn-search").addEventListener("click",() => {
  removeActive();
  const input = document.getElementById("input-search");
  const searchValue = input.value.trim().toLowerCase();
  console.log(searchValue);


  fetch("https://openapi.programming-hero.com/api/words/all")
  .then((res) => res.json())
  .then(data => {
    const allWords = data.data;
    console.log(allWords);
    const filterWords = allWords.filter(word=>word.word.toLowerCase().includes(searchValue)
  );
  displayLevelWord(filterWords);
  })

})