const createElements = (arr) => {
    console.log("synonym:", arr);

      if (!arr) return "";
  const htmlElements = arr.map (el => `<span class="btn">${el}</span>`);
  console.log(htmlElements.join(" "));
}




const synonyms = ["ello","hi","hoesy"];
createElements(synonyms);