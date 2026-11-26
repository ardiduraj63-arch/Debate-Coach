
// =============================
// DEBATE COACH - HAPI 3
// =============================

// Marrim të dhënat nga sessionStorage
const savedData = sessionStorage.getItem("debateData");

// Nëse nxënësi nuk ka zgjedhur temë
if (!savedData) {
    window.location.replace("index.html");
} else {
    startDebate(JSON.parse(savedData));
}

function startDebate(debateData) {

    // Elementet HTML
    const debateTopic =
        document.getElementById("debateTopic");

    const debatePosition =
        document.getElementById("debatePosition");

    const roundNumber =
        document.getElementById("roundNumber");

    const roundTitle =
        document.getElementById("roundTitle");

    const roundDescription =
        document.getElementById("roundDescription");

    const aiMessage =
        document.getElementById("aiMessage");

    const studentAnswer =
        document.getElementById("studentAnswer");

    const nextRoundBtn =
        document.getElementById("nextRoundBtn");

    const progressFill =
        document.getElementById("progressFill");

    const charCount =
        document.getElementById("charCount");

    const errorMessage =
        document.getElementById("errorMessage");

    // Titujt e tri raundeve
    const rounds = [
        {
            title: "Raundi 1 - Argumenti hyrës",
            description:
                "Paraqit qëndrimin tënd dhe argumentet kryesore."
        },
        {
            title: "Raundi 2 - Kundërpërgjigjja",
            description:
                "Kundërshto argumentin e kundërshtarit virtual."
        },
        {
            title: "Raundi 3 - Përmbyllja",
            description:
                "Përmblidh argumentet e tua dhe jep përfundimin."
        }
    ];

    // Kundërargumente demonstrative për 8 temat.
    // Çdo temë ka përgjigje për PRO dhe KUNDËR.
    const counterArguments = {
        1: {
            PRO: "Telefonat mund të shpërqendrojnë nxënësit gjatë mësimit dhe të ndikojnë në përqendrim.",
            "KUNDËR": "Telefonat mund të ndihmojnë nxënësit të kërkojnë informacione dhe të përdorin aplikacione mësimore."
        },
        2: {
            PRO: "Detyrat e shumta mund të shkaktojnë stres dhe t'u zvogëlojnë nxënësve kohën e lirë.",
            "KUNDËR": "Detyrat e shtëpisë ndihmojnë në përforcimin e njohurive të fituara në klasë."
        },
        3: {
            PRO: "Uniformat mund ta kufizojnë lirinë e nxënësve për të shprehur individualitetin.",
            "KUNDËR": "Uniformat mund të krijojnë barazi dhe të zvogëlojnë dallimet në veshje."
        },
        4: {
            PRO: "Përdorimi i tepërt i AI mund t'i bëjë nxënësit të varen nga teknologjia.",
            "KUNDËR": "AI mund të ofrojë ndihmë të personalizuar dhe të lehtësojë të mësuarit."
        },
        5: {
            PRO: "Rrjetet sociale mund të shkaktojnë varësi dhe të ndikojnë në mirëqenien e të miturve.",
            "KUNDËR": "Rrjetet sociale u mundësojnë të rinjve komunikim, kreativitet dhe qasje në informacione."
        },
        6: {
            PRO: "Mësimi online mund të zvogëlojë ndërveprimin social mes nxënësve.",
            "KUNDËR": "Mësimi online ofron fleksibilitet dhe mundësi për të mësuar nga çdo vend."
        },
        7: {
            PRO: "Provimet tradicionale jo gjithmonë pasqyrojnë aftësitë praktike të nxënësve.",
            "KUNDËR": "Provimet tradicionale mund të ofrojnë një mënyrë të standardizuar të vlerësimit."
        },
        8: {
            PRO: "Java katërditore mund të kërkojë ditë më të gjata mësimore dhe të vështirësojë organizimin familjar.",
            "KUNDËR": "Java katërditore mund t'u japë nxënësve më shumë kohë për pushim dhe aktivitete personale."
        }
    };

    let currentRound = 0;

    // Përgjigjet e nxënësit
    const answers = [];

    // Shfaqja e temës dhe qëndrimit
    debateTopic.textContent = debateData.topicTitle;

    debatePosition.textContent =
        "Qëndrimi yt: " + debateData.position;

    // Gjej kundërargumentin sipas temës
    const topicArguments =
        counterArguments[debateData.topicId];

    if (!topicArguments) {
        alert("Tema e zgjedhur nuk u gjet.");
        window.location.replace("index.html");
        return;
    }

    const counterArgument =
        topicArguments[debateData.position];

    if (!counterArgument) {
        window.location.replace("index.html");
        return;
    }

    // Shfaq raundin aktual
    function showRound() {

        const round = rounds[currentRound];

        roundNumber.textContent =
            "Raundi " + (currentRound + 1) + " nga 3";

        roundTitle.textContent = round.title;

        roundDescription.textContent =
            round.description;

        progressFill.style.width =
            ((currentRound + 1) / 3 * 100) + "%";

        // Mesazhi i kundërshtarit sipas raundit
        if (currentRound === 0) {
            aiMessage.textContent =
                "Përshëndetje! Paraqit argumentet e tua për këtë temë.";
        }

        if (currentRound === 1) {
            aiMessage.textContent = counterArgument;
        }

        if (currentRound === 2) {
            aiMessage.textContent =
                "Tani përmblidh argumentet e tua më të forta dhe shpjego pse qëndrimi yt është bindës.";
        }

        studentAnswer.value = "";
        charCount.textContent = "0 / 2000 karaktere";
        errorMessage.textContent = "";

        // Ndrysho tekstin e butonit në raundin e fundit
        nextRoundBtn.textContent =
            currentRound === 2
                ? "Përfundo debatin"
                : "Raundi tjetër";
    }

    // Numërimi i karaktereve
    studentAnswer.addEventListener("input", function() {

        charCount.textContent =
            studentAnswer.value.length +
            " / 2000 karaktere";

        errorMessage.textContent = "";
    });

    // Kalimi në raundin tjetër
    nextRoundBtn.addEventListener("click", function() {

        const answer = studentAnswer.value.trim();

        // Kontrolli i përgjigjes
        if (answer.length < 20) {
            errorMessage.textContent =
                "Argumenti duhet të ketë të paktën 20 karaktere.";
            return;
        }

        // Ruaj përgjigjen
        answers.push({
            round: currentRound + 1,
            title: rounds[currentRound].title,
            answer: answer
        });

        // Nëse ka ende raunde
        if (currentRound < 2) {

            currentRound++;
            showRound();

        } else {

            // Përfundimi i debatit
            const result = {
                topicId: debateData.topicId,
                topicTitle: debateData.topicTitle,
                position: debateData.position,
                answers: answers,
                completedAt: new Date().toISOString()
            };

            sessionStorage.setItem(
                "debateResult",
                JSON.stringify(result)
            );

            // Kalimi te përmbledhja
            window.location.href = "summary.html";
        }
    });

    // Fillo raundin e parë
    showRound();
}
