const fs = require("fs");

const fixes = {
    pl: "Uzyskaj prawo jazdy zatwierdzone przez CEPiK. Złóż wniosek online, my zajmiemy się resztą. Dostępne w całej Europie.",
    pt: "Obtenha a sua carta de condução certificada pelo IMT. Candidate-se online, tratamos do resto. Disponível em toda a Europa.",
};

Object.entries(fixes).forEach(([loc, desc]) => {
    const path = "messages/" + loc + ".json";
    const data = JSON.parse(fs.readFileSync(path, "utf8"));
    data.metadata.description = desc;
    fs.writeFileSync(path, JSON.stringify(data, null, 4), "utf8");
    console.log(loc + ":", data.metadata.description);
});
