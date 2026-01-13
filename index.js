// const genres = ["horror", "comedy", "drama", "fantasy", "romance"];

// for (const name of genres) {
//     const btn = document.createElement("button");
//     btn.innerText = name.toLowerCase();
//     btn.onclick = () => {
//         console.log(name);
//     };
//     document.body.append(btn);
        
// }



// const btn3 = document.createElement("button");
// btn3.innerText = genres[2].toLowerCase();
// document.body.append(btn3);

// const btn2 = document.createElement("button");
// btn2.innerText = genres[1].toLowerCase();
// document.body.append(btn2);

// const btn1 = document.createElement("button");
// btn1.innerText = genres[0].toLowerCase();
// document.body.append(btn1);

const btnStart = document.querySelector("button");

const h4 = document.querySelector("h4");

let secund = 0;
btnStart.onclick = () => {
    setInterval(() => {
        console.log(++secund);
        h4.innerText = `00:${secund.toString().padStart(2, "0")}`;
    }, 1000);
};

const numbers = [33, 44 ,55] //2 foreach

numbers.forEach(element => {
    console.log(element * 2);
    
})