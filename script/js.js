const advantage=[
    {title:"Modern", content:"Technology has a great effect on our lives, We use it in a lot of ways to improve our daily tasks and communication.", footer:`📱   🧑‍💻    📳`},
    {title:"Fast", content:"Technology allows us to communicate and access information instantly, making our lives more efficient, easily and quickly.", footer:`📱   🧑‍💻    📳`},
    {title:"Smart", content:"Technology now enables us to automate tasks and make informed decisions using data in a smart way.", footer:`📱   🧑‍💻    📳`},
]

for (const i=0; i < advantage.length ; i++){
    const col = document.getElementById("advantage")
    for (let item of advantage){
        col.innerHTML +=`
        <div class="container">
            <span class="style"></span>
            <div class="head">
            <h2>
                ${item.title}
            </h2>
            </div>
            <div class="content">
            <p>
                ${item.content}
            </p>
            </div>
            <div class="footer">
            ${item.footer}
            </div>
        </div>
        `
    }
}

// ///////////////////////////////////


// const Smart=document.getElementById("Smart");
// const Modern=document.getElementById("Modern");
// const Fast=document.getElementById("Fast");

// const smart=[
//     {title:"Technology is Smart",content:"Technology has a great effect on our lives, We use it in a lot of ways to improve our daily tasks and communication, we use technology to help us in factories and to help people to manage tasks."}
// ]
// const modern=[
//     {title:"Technology is Modern",content:"Technology has a great effect on our lives, We use it in a lot of ways to improve our daily tasks and communication, we use technology to help us in factories and to help people to manage tasks."}
// ]
// const fast=[
//     {title:"Technology is Fast",content:"Technology has a great effect on our lives, We use it in a lot of ways to improve our daily tasks and communication, we use technology to help us in factories and to help people to manage tasks."}
// ]

// for (const c=0; c <smart.length ;c++){
//     const content=document.getElementById("content-1")
//     for (const item of smart){
//         content.innerHTML +=`
//          <div id="smart">
//             <h2>${item.title}</h2>
//             <hr class="hr-3">
//             <p>${item.content}</p>
//             <hr class="hr-4">
//         </div>
//         `
//     }
// }

// const col = document.getElementById("smart");
// col.style.display = "block";

// const modern = document.getElementById("modern");
// modern.style.display = "none";

// const fast = document.getElementById("fast");
// fast.style.display = "none";

// smart.addEventListener("click", function() {
// })
// col.innerHTML = ""; // Clear existing content
// for (let item of advantage) {
//     if (item.title === "Smart") {
//         col.innerHTML += `
        
//         `;
//     }
// }