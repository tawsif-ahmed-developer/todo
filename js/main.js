// let input = document.querySelector(".input")
// let btn = document.querySelector(".btn")
// let list = document.querySelector(".list")


// let yoop = []

// btn.addEventListener("click",() => {
//     yoop.push(input.value);
//     input.value = ""
//     app()
//     console.log(yoop);
// })



// function app() {
//     list.innerHTML = ""
//     yoop.map((item) => {
//         list.innerHTML += `<li>${item} <button>Edit</button> <button class="delete">delete</button></li>`
//     })
// }

// ............retan -one ////


// let input = document.querySelector(".input")
// let btn = document.querySelector(".btn")
// let rere = document.querySelector(".jahid")
// let update = document.querySelector(".update")


// let are = [];
// let id;

// btn.addEventListener("click", () => {
//     if (input.value) {
//         are.push(input.value)
//         todu()
//         input.value = ""
//     }

// })

// update.addEventListener("click", () => {
//     if (input.value) {
//         are[id] = input.value
//         todu()
//         input.value = ""
//     }
// })

// function todu() {
//     rere.innerHTML = ""
//     are.map((jhhj) => {
//         rere.innerHTML += `<li>${jhhj} <button class="edit">Edit</button>
//          <button class="delete">delete</button></li> `

//         let deleteall = document.querySelectorAll(".delete")
//         let editall = document.querySelectorAll(".edit")


//         let deleteareyy = Array.from(deleteall)
//         let editareyy = Array.from(editall)


//         deleteareyy.map((ilean, namza) => {
//             ilean.addEventListener("click", () => {
//                 are.splice(namza, 1)
//                 todu()
//             })

//         })
//         editareyy.map((editor, aniso) => {
//             editor.addEventListener("click", () => {
//                 input.value = are[aniso]
//                 id = aniso;
//                 todu();
//             })

//         })


//     })

// }


// next .....try........................................

// let imput = document.querySelector(".input")
// let btn = document.querySelector(".btn")
// let update = document.querySelector(".update")
// let bdss = document.querySelector(".ul-list")


// let aree = [];
// let id;

// btn.addEventListener("click", () => {
//     if (imput.value) {
//         aree.push(imput.value);
//         add()
//         imput.value = ""
//     }

// })


// update.addEventListener("click", () => {
//     if (imput.value) {
//         aree[id] = imput.value
//         imput.value = ""
//         add()
//     }
// })



// function add() {
//     bdss.innerHTML = ""
//     aree.map((arross) => {
//         bdss.innerHTML += `<li>${arross} <button class="edit"> Edit</button> <button class="delete"> delete  </button> </li>`

//         let deleteall = document.querySelectorAll(".delete")
//         let editall = document.querySelectorAll(".edit")




//         let editaryy = Array.from(editall)
//         let deleteary = Array.from(deleteall)

//         deleteary.map((lailon, lolo) => {
//             lailon.addEventListener("click", () => {
//                 aree.splice(lailon, 1)
//                 add()
//             })

//         })
//         editaryy.map((lisa, lolita) => {

//             lisa.addEventListener("click", () => {
//                 imput.value = aree[lolita]
//                 id = lolita
//             })

//         })

//     })
// }


// /?????????????????????????????
// let input = document.querySelector(".input")
// let btn = document.querySelector(".btn")
// let update = document.querySelector(".update")
// let ullist = document.querySelector(".ul-list")


// let areey = [];
// let id;


// btn.addEventListener("click", () => {
//     if (input.value) {
//         areey.push(input.value);
//         add()
//         input.value = ""
//     }
// })

// update.addEventListener("click", () => {
//     if (input.value) {
//         areey[id] = input.value
//         add()
//         input.value = ""
//     }
// })


// function add() {
//     ullist.innerHTML = ""
//     areey.map((item) => {
//         ullist.innerHTML += `<li>${item} <button class="edit">edit </button> <button class="delete">delete </button> </li>`


//         let editall = document.querySelectorAll(".edit")
//         let deleteall = document.querySelectorAll(".delete")

//         let editor = Array.from(editall)
//         let deletor = Array.from(deleteall)


//         deletor.map((dtletess, index) => {
//             dtletess.addEventListener("click", () => {
//                 areey.splice(index, 1)
//                 add()
//             })
//         })
//         editor.map((editss, edpas) => {
//             editss.addEventListener("click", () => {
//                 input.value = areey[edpas]
//                 id = edpas

//             })
//         });

//     })
// }

// nextxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

// let input = document.querySelector(".input")
// let btn = document.querySelector(".btn")
// let uulo = document.querySelector(".ullp")
// let updat = document.querySelector(".updat")


// let ary = [];
// let id;

// btn.addEventListener("click", () => {
//     if (input.value) {
//         ary.push(input.value)
//         add()
//         input.value = ""
//     }

// })

// updat.addEventListener("click", () => {
//     if (input.value) {
//         ary[id] = input.value
//         add()
//         input.value = ""
//     }
// })

// function add() {
//     uulo.innerHTML = ""
//     ary.map((aros) => {
//         uulo.innerHTML += `<li> ${aros} <button class="edit"> edit</button> <button class="delete"> delete </button> </li>`

//         let editall = document.querySelectorAll(".edit")
//         let deleteall = document.querySelectorAll(".delete")

//         let dele = Array.from(deleteall)
//         let editor = Array.from(editall)

//         dele.map((demap, kombe) => {

//             demap.addEventListener("click", () => {
//                 ary.splice(kombe, 1)
//                 add()
//             })
//         })
//         editor.map((edat, kom) => {
//             edat.addEventListener("click", () => {
//                 input.value = ary[kom]
//                 id = kom

//             })
//         })


//     })

// }



// newwwwwwwwwwwwwwwwwwwwwwwwwwwww

let input = document.querySelector(".input")
let btn = document.querySelector(".btn")
let uliz = document.querySelector(".uliz")
let updet = document.querySelector(".updet")


let are = []
let id;

btn.addEventListener("click", () => {

    if (input.value) {
        are.push(input.value)
        addd()
        input.value = ""
    }
})

updet.addEventListener("click", () => {
    if ( input.value) {
        are[id] = input.value
        addd()
        input.value = ""
    }
})


function addd() {
    uliz.innerHTML = ""
    are.map((aros) => {
        uliz.innerHTML += `<li> ${aros} <button class="edit">edit</button> <button class="deletet">deletet</button> </li>`

        let editall = document.querySelectorAll(".edit")
        let deletall = document.querySelectorAll(".deletet")

        let eall = Array.from(editall)
        let dall = Array.from(deletall)

        dall.map((dell, kombe) => {
            dell.addEventListener("click", () => {
                are.splice(kombe, 1)
                addd()
            })
        })
        eall.map((elos, epos) => {
            elos.addEventListener("click", () => {
                input.value = are[epos]
                id = epos
            })
        })

    })

}


// new two <<<<<<<<>>>>>>>>>>>>>>

// let input = document.querySelector(".input")
// let button = document.querySelector(".btn")
// let ukan = document.querySelector(".ukan")


// let atr = [];


// button.addEventListener("click", () => {
//     atr.push(input.value)
//     add()
//     input.value = ""
// })




// function add() {
//     ukan.innerHTML = ""
//     atr.map((aros) => {
//         ukan.innerHTML += `<li>${aros} <button class="edit"> edit </button> <button class="delete">delete </button></li>`



//         let eall = document.querySelector(".edit")
//         let delor = document.querySelector(".delete")


//         let ceall = Array.from(eall)
//         let cdoelor = Array.from(delor)


//         cdoelor.map((dell, kombe) => {
//             dell.addEventListener("click", () => {
//                 atr.splice(kombe, 1)
//                 add() 
//             })
//         })


//     })

// }






