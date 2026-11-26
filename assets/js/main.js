
// Elementet nga HTML
const topicsContainer = document.getElementById("topicsContainer");
const selectedTopicText = document.getElementById("selectedTopic");
const proBtn = document.getElementById("proBtn");
const conBtn = document.getElementById("conBtn");
const startBtn = document.getElementById("startBtn");
const message = document.getElementById("message");

// Variablat për zgjedhjet
let selectedTopic = null;
let selectedPosition = null;

// Shfaqja e 8 temave
topics.forEach(function(topic) {

    const card = document.createElement("button");
    card.type = "button";
    card.className = "topic-card";

    const title = document.createElement("h3");
    title.textContent = topic.title;

    const description = document.createElement("p");
    description.textContent = topic.description;

    card.appendChild(title);
    card.appendChild(description);

    topicsContainer.appendChild(card);

    // Kur nxënësi zgjedh temën
    card.addEventListener("click", function() {

        selectedTopic = topic;

        document.querySelectorAll(".topic-card")
            .forEach(function(item) {
                item.classList.remove("selected");
                item.setAttribute("aria-pressed", "false");
            });

        card.classList.add("selected");
        card.setAttribute("aria-pressed", "true");

        selectedTopicText.textContent =
            "Tema e zgjedhur: " + topic.title;

        updateStartButton();
    });

    card.setAttribute("aria-pressed", "false");
});

// Zgjedhja PRO
proBtn.addEventListener("click", function() {
    selectedPosition = "PRO";

    proBtn.classList.add("active");
    conBtn.classList.remove("active");

    proBtn.setAttribute("aria-pressed", "true");
    conBtn.setAttribute("aria-pressed", "false");

    updateStartButton();
});

// Zgjedhja KUNDËR
conBtn.addEventListener("click", function() {
    selectedPosition = "KUNDËR";

    conBtn.classList.add("active");
    proBtn.classList.remove("active");

    conBtn.setAttribute("aria-pressed", "true");
    proBtn.setAttribute("aria-pressed", "false");

    updateStartButton();
});

proBtn.setAttribute("aria-pressed", "false");
conBtn.setAttribute("aria-pressed", "false");

// Aktivizo butonin vetëm pas dy zgjedhjeve
function updateStartButton() {
    startBtn.disabled =
        !(selectedTopic && selectedPosition);

    message.textContent = "";
}

// Fillimi i debatit
startBtn.addEventListener("click", function() {

    if (!selectedTopic || !selectedPosition) {
        message.textContent =
            "Zgjidh temën dhe qëndrimin!";
        return;
    }

    // Ruajtja e zgjedhjeve në browser
    const debateData = {
        topicId: selectedTopic.id,
        topicTitle: selectedTopic.title,
        topicDescription: selectedTopic.description,
        position: selectedPosition,
        round: 1
    };

    sessionStorage.setItem(
        "debateData",
        JSON.stringify(debateData)
    );

    // Kalimi në faqen e debatit
    window.location.href = "debate.html";
});
