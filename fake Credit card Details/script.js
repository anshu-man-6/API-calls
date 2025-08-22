let url="https://fakerapi.it/api/v2/creditCards?_quantity=";

let inp=document.querySelector("input");
let quantity;
inp.addEventListener("input",()=>{
 quantity=inp.value;

});


let btn=document.querySelector("button");

btn.addEventListener("click",cardDetail);

async function cardDetail() {
  try {
    
    if (!quantity || quantity <= 0) {
      alert("Please enter a valid quantity.");
      return;
    }

    const response = await axios.get(url + quantity);

    const cardDetail = document.querySelector(".card-detail");
    cardDetail.innerText = ""; 

    
    for (let data of response.data.data) {
      const list = document.createElement("ul");
      

      for (let key in data) {
        const li = document.createElement("li");
        li.textContent = `${key}: ${data[key]}`;
        list.appendChild(li);
      }

      cardDetail.appendChild(list);
    }
  } catch (e) {
    console.log("Error occurred:", e);
    alert("Failed to fetch card details.");
  }
}






