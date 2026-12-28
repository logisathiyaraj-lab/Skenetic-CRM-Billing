// Leads are saved in this browser (localStorage)
var form = document.getElementById("form");
var list = document.getElementById("leads");
var filter = document.getElementById("filter");
var queue = document.getElementById("queue");
var colors = { "New": "blue", "Contacted": "blue", "Qualified": "blue", "Proposal Sent": "purple", "Follow-up Due": "orange", "Won": "paid" };
var leads = JSON.parse(localStorage.getItem("leads") || "[]");

function value(id) {
    return document.getElementById(id).value;
}

function add(parent, tag, text, className) {
    var item = document.createElement(tag);
    item.textContent = text;
    if (className) item.className = className;
    parent.appendChild(item);
    return item;
}

function show() {
    list.textContent = "";
    queue.textContent = "";

    leads.forEach(function (lead, index) {
        if (lead.follow && lead.status !== "Won") {
            var call = add(queue, "div", "", "call");
            add(call, "b", lead.company || lead.name);
            add(call, "span", lead.follow);
        }

        if (filter.value && lead.status !== filter.value) return;

        var row = list.insertRow();
        row.insertCell().textContent = lead.name + (lead.company ? " - " + lead.company : "");
        add(row.insertCell(), "span", lead.status, "status " + colors[lead.status]);
        row.insertCell().textContent = lead.follow;
        row.insertCell().textContent = lead.person;
        add(row.insertCell(), "button", "Delete").onclick = function () {
            leads.splice(index, 1);
            save();
        };
    });

    document.querySelectorAll("[data-count]").forEach(function (item) {
        var stage = item.getAttribute("data-count");
        var total = leads.filter(function (lead) { return lead.status === stage; }).length;
        item.textContent = total;
        var bar = document.querySelector('[data-bar="' + stage + '"]');
        bar.max = leads.length || 1;
        bar.value = total;
    });

    if (!queue.firstChild) add(queue, "p", "No calls pending.");
    document.getElementById("count").textContent = leads.length;
    document.getElementById("empty").hidden = list.rows.length > 0;
}

function save() {
    localStorage.setItem("leads", JSON.stringify(leads));
    show();
}

document.getElementById("open").onclick = function () {
    form.hidden = !form.hidden;
};

form.onsubmit = function (event) {
    event.preventDefault();
    leads.push({
        name: value("name"),
        company: value("company"),
        status: value("status"),
        follow: value("follow"),
        person: value("person")
    });
    form.reset();
    form.hidden = true;
    save();
};

filter.onchange = show;
show();
