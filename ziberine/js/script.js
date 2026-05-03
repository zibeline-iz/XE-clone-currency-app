const rates = { USD:1, EUR:0.92, RWF:1300 };

function convert(){
    let amount = document.getElementById("amount").value;
    let from = document.getElementById("from").value;
    let to = document.getElementById("to").value;

    let result = (amount / rates[from]) * rates[to];

    document.getElementById("result").innerText =
        `${amount} ${from} = ${result.toFixed(2)} ${to}`;

    saveHistory(amount, from, to, result);
}

function saveHistory(a,f,t,r){
    let h = JSON.parse(localStorage.getItem("history")) || [];
    h.push({a,f,t,r});
    localStorage.setItem("history", JSON.stringify(h));
}

function loadHistory(){
    let h = JSON.parse(localStorage.getItem("history")) || [];
    let list = document.getElementById("historyList");

    if(!list) return;

    list.innerHTML = "";

    h.reverse().forEach(i=>{
        let li = document.createElement("li");
        li.innerText = `${i.a} ${i.f} → ${i.r.toFixed(2)} ${i.t}`;
        list.appendChild(li);
    });
}

function clearHistory(){
    localStorage.removeItem("history");
    loadHistory();
}