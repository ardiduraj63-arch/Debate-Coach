
// =====================================
// DEBATE COACH - JAVA 2
// FAQJA KRYESORE DHE TEMAT
// =====================================

// Elementet HTML
const exploreBtn = document.getElementById("exploreBtn");
const topicsContainer = document.getElementById("topicsContainer");
const topicDetails = document.getElementById("topicDetails");

const detailCategory = document.getElementById("detailCategory");
const detailTitle = document.getElementById("detailTitle");
const detailDescription = document.getElementById("detailDescription");

const proBtn = document.getElementById("proBtn");
const conBtn = document.getElementById("conBtn");

const proDescription = document.getElementById("proDescription");
const conDescription = document.getElementById("conDescription");

const startBtn = document.getElementById("startBtn");
const closeDetails = document.getElementById("closeDetails");
const message = document.getElementById("message");

// Ruajmë zgjedhjet
let selectedTopic = null;
let selectedPosition = null;

// Butoni në faqen hyrëse
exploreBtn.addEventListener("click", function() {
    document.getElementById("temat")
        .scrollIntoView({ behavior: "smooth" });
});

// Gjenerimi i kartelave
topics.forEach(function(topic) {

    const card = document.createElement("button");

    card.type = "button";
    card.className = "topic-card";
    card.setAttribute("aria-pressed", "false");

    const category = document.createElement("span");
    category.className = "category-badge";
    category.textContent = topic.category;

    const title = document.createElement("h3");
    title.textContent = topic.title;

    const description = document.createElement("p");
    description.textContent = topic.description;

    const linkText = document.createElement("span");
    linkText.className = "card-link";
    linkText.textContent = "Zgjidh temën →";

    card.appendChild(category);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(linkText);

    topicsContainer.appendChild(card);

    // Hapja e temës
    card.addEventListener("click", function() {

        selectedTopic = topic;
        selectedPosition = null;

        // Heqim përzgjedhjen e vjetër
        document.querySelectorAll(".topic-card")
            .forEach(function(item) {
                item.classList.remove("selected");
                item.setAttribute("aria-pressed", "false");
            });

        card.classList.add("selected");
        card.setAttribute("aria-pressed", "true");

        // Shfaqim detajet e temës
        detailCategory.textContent = topic.category;
        detailTitle.textContent = topic.title;
        detailDescription.textContent = topic.description;

        proDescription.textContent = topic.pro;
        conDescription.textContent = topic.kunder;

        // Pastrojmë zgjedhjen PRO/KUNDËR
        proBtn.classList.remove("active");
        conBtn.classList.remove("active");

        proBtn.setAttribute("aria-pressed", "false");
        conBtn.setAttribute("aria-pressed", "false");

        startBtn.disabled = true;
        message.textContent = "";

        // Hapim seksionin e detajeve
        topicDetails.hidden = false;

        topicDetails.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
});

// Funksioni për zgjedhjen e qëndrimit
function selectPosition(position) {

    if (!selectedTopic) return;

    selectedPosition = position;

    proBtn.classList.toggle(
        "active",
        position === "PRO"
    );

    conBtn.classList.toggle(
        "active",
        position === "KUNDËR"
    );

    proBtn.setAttribute(
        "aria-pressed",
        String(position === "PRO")
    );

    conBtn.setAttribute(
        "aria-pressed",
        String(position === "KUNDËR")
    );

    // Aktivizojmë butonin
    startBtn.disabled = false;

    message.textContent =
        "Ke zgjedhur qëndrimin " + position;
}

// Zgjedhja PRO
proBtn.addEventListener("click", function() {
    selectPosition("PRO");
});

// Zgjedhja KUNDËR
conBtn.addEventListener("click", function() {
    selectPosition("KUNDËR");
});

// Mbyllja e detajeve
closeDetails.addEventListener("click", function() {
    topicDetails.hidden = true;
    selectedTopic = null;
    selectedPosition = null;
    startBtn.disabled = true;

    document.querySelectorAll(".topic-card")
        .forEach(function(card) {
            card.classList.remove("selected");
            card.setAttribute("aria-pressed", "false");
        });
});

// Fillimi i debatit
startBtn.addEventListener("click", function() {

    if (!selectedTopic || !selectedPosition) {
        message.textContent =
            "Zgjidh temën dhe qëndrimin!";
        return;
    }

    const debateData = {
        topicId: selectedTopic.id,
        topicTitle: selectedTopic.title,
        topicDescription: selectedTopic.description,
        position: selectedPosition,
        round: 1
    };

    // Ruajmë informacionin për debate.html
    sessionStorage.setItem(
        "debateData",
        JSON.stringify(debateData)
    );

    // Pastrojmë raportin e debatit të vjetër
    sessionStorage.removeItem("debateResult");

    // Kalojmë te debati
    window.location.href = "debate.html";
});
