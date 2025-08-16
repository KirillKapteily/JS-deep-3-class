const res = _.add(2, 3);
console.log(res);
//1
let inp = document.querySelector(".input");

let action = (event) => {
    let result = event.target.value;
    console.log(result);

}

const trotleInp = _.throttle(action, 1000);

inp.addEventListener("input", trotleInp);

//2
let inp2 = document.querySelector(".input2");


let logAfterText = (event) => {
    let result2 = event.target.value;
    console.log(result2);
}

const debounceInp = _.debounce(logAfterText, 1000);

inp2.addEventListener("input", debounceInp);

// lesson new
//1

let target = document.querySelector("#target");

let observer = new IntersectionObserver((entries) => {
    entries.forEach(element => {
        if (element.isIntersecting) {
            console.log("element in the viewing zone");
            element.target.classList.add("visible");
        } else {
            console.log("it dissapired");
            element.target.classList.remove("visible");
        }
    })
},
    { threshold: 0.5 });
observer.observe(target)

//2
// let list = document.querySelector(".list");
// let listItem = document.querySelector(".list-item");
// let img = document.querySelector(".img");

// let observer2 = new IntersectionObserver((entries) => {
//     entries.forEach(element => {
//         if (element.isIntersecting) {
//             console.log("element in the viewing zone 2");
//             element.target.classList.add("visible2");
//         } else {
//             console.log("it dissapired 2");
//             element.target.classList.remove("visible2");
//         }
//     })
// },
//     { threshold: 0.5 });
// observer2.observe(listItem)

//3
// document.addEventListener("DOMContentLoaded", () => {
//     let img = document.querySelectorAll(".img");

//     const observer = new IntersectionObserver((entries, observer) => {
//         entries.forEach(element => {
//             if (element.isIntersecting && element.intersectionRatio >= 0.5) {
//                 let target = element.target;
//                 target.src = target.dataset.src;
//                 target.classList.add("visible");
//                 observer.unobserve(target);
//             }
//         })
//     })
// }, { threshold: 0.5 });

// img.forEach(img => { observer.observe(img) });
document.addEventListener("DOMContentLoaded", () => {
    let imgs = document.querySelectorAll(".img"); // выбираем все изображения

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
                let target = entry.target;
                target.src = target.dataset.src; // подставляем реальный src
                target.classList.add("visible");
                observer.unobserve(target); 
            }
        });
    }, { threshold: 0.5 }); 
    imgs.forEach(img => observer.observe(img)); 
});
//My brain is melting, lol)) idk, it's too hard, i just can't fix it, even teacher can't)))