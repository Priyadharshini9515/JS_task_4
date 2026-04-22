let list = []
let total = 0

function add(id) {
    list.push(id)

    let html = ""
    for (let i = 0; i < list.length; i++) {
        html += `<li>${list[i]}</li>`
    }
    document.getElementById("cart").innerHTML = html

    switch (id) {
        case "apple": total += 200; break;
        case "orange": total += 100; break;
    }

    document.getElementById("checkout").innerHTML = total
}

function del(id) {
    let html = ""
    let flag = false

    // remove only ONE matching item
    for (let i = 0; i < list.length; i++) {
        if (id == list[i] && flag == false) {
            list.splice(i, 1)
            flag = true
            break;  
        }
    }

    // rebuild UI
    for (let i = 0; i < list.length; i++) {
        html += `<li>${list[i]}</li>`
    }
    document.getElementById("cart").innerHTML = html

    // 🔥 reduce total ONLY if item removed
    if (flag) {
        switch (id) {
            case "apple": total -= 200; break;
            case "orange": total -= 100; break;
        }
    }

    // 🔥 extra safety (never below 0)
    if (total < 0) {
        total = 0
    }

    document.getElementById("checkout").innerHTML = total
}
