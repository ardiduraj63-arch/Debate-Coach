
// =====================================
// DEBATE COACH - HAPI 4
// =====================================

// Lexojmë rezultatin e ruajtur
const savedResult =
    sessionStorage.getItem("debateResult");

if (!savedResult) {
    window.location.replace("index.html");
} else {
    const result = JSON.parse(savedResult);
    showSummary(result);
}

function showSummary(result) {

    const answers = result.answers;

    // Tema dhe qëndrimi
    document.getElementById("summaryTopic")
        .textContent = result.topicTitle;

    document.getElementById("summaryPosition")
        .textContent =
            "Qëndrimi: " + result.position;

    document.getElementById("summaryDate")
        .textContent =
            "Data: " +
            new Date(result.completedAt)
                .toLocaleDateString("sq-AL");

    // Shfaqim tri përgjigjet
    const container =
        document.getElementById("answersContainer");

    answers.forEach(function(item) {

        const box = document.createElement("div");
        box.className = "answer-card";

        const title = document.createElement("h3");
        title.textContent = item.title;

        const paragraph = document.createElement("p");
        paragraph.textContent = item.answer;

        box.appendChild(title);
        box.appendChild(paragraph);

        container.appendChild(box);
    });

    // Tregues demonstrativë, jo vlerësim AI
    const scores = calculateScores(answers);

    document.getElementById("lengthScore")
        .textContent = scores.length + "/10";

    document.getElementById("logicScore")
        .textContent = scores.logic + "/10";

    document.getElementById("responseScore")
        .textContent = scores.response + "/10";

    document.getElementById("clarityScore")
        .textContent = scores.clarity + "/10";

    // Gjenerojmë sugjerimet
    const feedback = generateFeedback(scores);

    const feedbackList =
        document.getElementById("feedbackList");

    feedback.forEach(function(suggestion) {

        const li = document.createElement("li");
        li.textContent = suggestion;

        feedbackList.appendChild(li);
    });

    // Shkarkimi i raportit
    document.getElementById("downloadBtn")
        .addEventListener("click", function() {

            let report = "DEBATE COACH - RAPORTI\n\n";

            report += "Tema: " + result.topicTitle + "\n";
            report += "Qëndrimi: " + result.position + "\n\n";

            report +=
                "TREGUES DEMONSTRATIVE (JO AI)\n";

            report +=
                "Zhvillimi i tekstit: " +
                scores.length + "/10\n";

            report +=
                "Fjalët arsyetuese: " +
                scores.logic + "/10\n";

            report +=
                "Kundërpërgjigjja: " +
                scores.response + "/10\n";

            report +=
                "Struktura e tekstit: " +
                scores.clarity + "/10\n\n";

            report += "ARGUMENTET\n\n";

            answers.forEach(function(item) {
                report += item.title + "\n";
                report += item.answer + "\n\n";
            });

            report += "SUGJERIME\n";

            feedback.forEach(function(item) {
                report += "- " + item + "\n";
            });

            const blob = new Blob([report], {
                type: "text/plain;charset=utf-8"
            });

            const url = URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = url;
            link.download = "debate-coach-raporti.txt";

            document.body.appendChild(link);
            link.click();
            link.remove();

            setTimeout(function() {
                URL.revokeObjectURL(url);
            }, 1000);
        });
}

// =====================================
// LLOGARITJA E TREGUESVE
// =====================================

function calculateScores(answers) {

    const texts = answers.map(function(item) {
        return item.answer.trim();
    });

    const fullText = texts.join(" ").toLowerCase();

    // 1. Sa është zhvilluar teksti?
    const totalWords = fullText.split(/\s+/)
        .filter(Boolean).length;

    const length = Math.min(
        10,
        Math.floor(totalWords / 15)
    );

    // 2. Përdorimi i fjalëve arsyetuese
    const reasoningWords = [
        "sepse",
        "prandaj",
        "pasi",
        "për shkak",
        "si rezultat",
        "për këtë arsye"
    ];

    const reasoningCount =
        reasoningWords.filter(function(word) {
            return fullText.includes(word);
        }).length;

    const logic = Math.min(10, reasoningCount * 2);

    // 3. Gjatësia e kundërpërgjigjes
    const rebuttal = texts[1] || "";

    const rebuttalWords = rebuttal.split(/\s+/)
        .filter(Boolean).length;

    const response = Math.min(
        10,
        Math.floor(rebuttalWords / 5)
    );

    // 4. Përdorimi i fjalëve strukturuese
    const structureWords = [
        "së pari",
        "së dyti",
        "gjithashtu",
        "megjithatë",
        "në përfundim"
    ];

    const structureCount =
        structureWords.filter(function(word) {
            return fullText.includes(word);
        }).length;

    const clarity = Math.min(10, structureCount * 2);

    return {
        length: length,
        logic: logic,
        response: response,
        clarity: clarity
    };
}

// =====================================
// SUGJERIMET
// =====================================

function generateFeedback(scores) {

    const feedback = [];

    if (scores.length < 6) {
        feedback.push(
            "Zhvilloji argumentet me më shumë shpjegime dhe shembuj."
        );
    } else {
        feedback.push(
            "Ke shkruar argumente me gjatësi të mjaftueshme."
        );
    }

    if (scores.logic < 6) {
        feedback.push(
            "Përdor fjalë arsyetuese si sepse, prandaj dhe për këtë arsye."
        );
    } else {
        feedback.push(
            "Ke përdorur disa fjalë që ndihmojnë arsyetimin."
        );
    }

    if (scores.response < 6) {
        feedback.push(
            "Zhvillo më shumë kundërpërgjigjen ndaj argumentit kundërshtar."
        );
    }

    if (scores.clarity < 6) {
        feedback.push(
            "Organizo mendimet me shprehje si së pari, gjithashtu dhe në përfundim."
        );
    }

    feedback.push(
        "Mbështeti pretendimet me fakte dhe burime të besueshme."
    );

    return feedback;
}
