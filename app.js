
const a = {
    b: 3
}

const p = new Proxy(a, {
    get (target, prop, receiver) {
        console.log(`Access à la propriété ${prop}`)
        return Reflect.get(target, prop, receiver)
    },
    set (target, prop, value, receiver) {
        console.log("Modification de la propriété ", prop)
        return Reflect.set(...arguments)
    }
})

const user = {
    firstname: "Henry",
    lastname: "Euloge",
    age: 25
}

const updateUserAge = function (person) {
    person.age = 27
}

const userAgeDownHandler = {
    set (target, prop, value, receiver) {
        if (prop ==="age" && value <= 18) {
            throw new Error("Age inférieur à 18 ans")
        }
        return Reflect.set(target, prop, value, receiver)
    }
} 

const userAgeUpHandler = {
    set (target, prop, value, receiver) {
        if (prop ==="age" && value > 50) {
            throw new Error("Age supérieur à 50 ans")
        }
        return Reflect.set(target, prop, value, receiver)
    }
} 

const userProxy = new Proxy(new Proxy(user, userAgeDownHandler), userAgeUpHandler)

updateUserAge(userProxy)
console.log(user)


const distribution = objWithDefault({}, [])

function objWithDefault (obj, initial) {
    return new Proxy (obj, {
        get(target, prop, receiver) {
            if (!(prop in target)) {
                Reflect.set(target, prop, structuredClone(initial))
            }
            return Reflect.get(target, prop, receiver)
        }
    })
} 

distribution["john"].push("a")
distribution["jane"].push("b")
distribution["henry"].push("c")
console.log(distribution)


const state =  new Proxy({count: 0}, {
    set(target, prop, value) {
        if (prop === "count") {
            input.value = value
        }
        return Reflect.set(...arguments)
    }
})
const input = document.querySelector("input") 
input.value = "0"
window.state = state

document.getElementById("increment").addEventListener("click", function(){
    state.count++
})

document.getElementById("decrement").addEventListener("click", function(){
    state.count--
})

document.getElementById("reset").addEventListener("click", function(){
    state.count = 0
})







// const observer = new IntersectionObserver(function (entries){
//     for (let entry of entries) {
//         if (entry.isIntersecting) {
//             entry.target.classList.add("is-visible")
//             entry.target.animate([
//                 {transform: "translateX(-30px)", opacity: 0},
//                 {transform: "translateX(0px)", opacity: 1},
//             ], {duration: 300})

//             observer.unobserve(entry.target)
//         }
//     }
// }, {
//     root: null,
//     rootMargin: "0px",
//     threshold: 0.5
// })


// observer.observe(document.querySelector(".btn-1"))
// observer.observe(document.querySelector(".btn-2"))