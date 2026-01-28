// Random joke generater:-
let url1 = "https://catfact.ninja/fact";
async function getJoke() {
   try{
     let res = await axios.get(url1);
    return((res.data.fact));
   }catch(e){
    console.log(e);
   }
}


let btn1 = document.querySelector(".btn1");

btn1.addEventListener("click", async ()=>{
    let joke = await getJoke(url1);
    let para = document.querySelector(".joke");
    para.innerText = joke;
})


// Random Image generater:-
let url2 = "https://dog.ceo/api/breeds/image/random";
async function getImageUrl() {
    try{
        let res = await axios.get(url2);
        return(res.data.message);
    }catch(e){
        console.log(e);
    }
}
let btn2 = document.querySelector(".btn2");

btn2.addEventListener("click",async ()=>{
   let url = await getImageUrl(url2);
   let div = document.querySelector(".box2");
   div.style.backgroundImage = `url("${url}")`;
})