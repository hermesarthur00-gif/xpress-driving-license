const fs = require("fs");

const fixes = {
    fr: {
        metaTitle: "Express Driving Licence — Permis de Conduire Officiel en Europe",
        cardCountry: "République Française",
        item1: { name: "Jean-Pierre Martin", location: "Paris, France" },
        item2text: "En tant que résidente belge, j'avais besoin d'un permis de conduire en urgence. Express Driving Licence a tout géré de manière très professionnelle. Je recommande vivement !",
    },
    de: {
        metaTitle: "Express Driving Licence — Offizieller Führerschein in Europa",
        cardCountry: "Bundesrepublik Deutschland",
        item1: { name: "Klaus Weber", location: "Berlin, Deutschland" },
        item2text: "Als belgische Einwohnerin brauchte ich dringend einen Führerschein. Express Driving Licence hat alles professionell abgewickelt. Sehr empfehlenswert!",
    },
    es: {
        metaTitle: "Express Driving Licence — Carné de Conducir Oficial en Europa",
        cardCountry: "Reino de España",
        item1: { name: "Carlos García", location: "Madrid, España" },
        item2text: "Como residente belga, necesitaba urgentemente un carné de conducir. Express Driving Licence lo gestionó todo de forma muy profesional. ¡Muy recomendable!",
    },
    it: {
        metaTitle: "Express Driving Licence — Patente di Guida Ufficiale in Europa",
        cardCountry: "Repubblica Italiana",
        item1: { name: "Luca Romano", location: "Roma, Italia" },
        item2text: "Come residente belga, avevo urgente bisogno di una patente di guida. Express Driving Licence ha gestito tutto in modo molto professionale. Altamente consigliato!",
    },
    nl: {
        metaTitle: "Express Driving Licence — Officieel Rijbewijs in Europa",
        cardCountry: "Koninkrijk der Nederlanden",
        item1: { name: "Jan de Vries", location: "Amsterdam, Nederland" },
        item2text: "Als Belgische inwoner had ik dringend een rijbewijs nodig. Express Driving Licence regelde alles professioneel. Sterk aanbevolen!",
    },
    pl: {
        metaTitle: "Express Driving Licence — Oficjalne Prawo Jazdy w Europie",
        cardCountry: "Rzeczpospolita Polska",
        item1: { name: "Tomasz Kowalski", location: "Warszawa, Polska" },
        item2text: "Jako mieszkanka Belgii pilnie potrzebowałam prawa jazdy. Express Driving Licence załatwiło wszystko bardzo profesjonalnie. Gorąco polecam!",
    },
    pt: {
        metaTitle: "Express Driving Licence — Carta de Condução Oficial na Europa",
        cardCountry: "República Portuguesa",
        item1: { name: "Pedro Silva", location: "Lisboa, Portugal" },
        item2text: "Como residente belga, precisava urgentemente de uma carta de condução. A Express Driving Licence tratou de tudo de forma muito profissional. Muito recomendada!",
    },
};

Object.entries(fixes).forEach(([loc, fix]) => {
    const path = "messages/" + loc + ".json";
    const data = JSON.parse(fs.readFileSync(path, "utf8"));
    const l = data.landing;

    data.metadata.title = fix.metaTitle;
    l.hero.cardCountry = fix.cardCountry;
    l.testimonials.items["1"].name = fix.item1.name;
    l.testimonials.items["1"].location = fix.item1.location;
    l.testimonials.items["2"].text = fix.item2text;

    fs.writeFileSync(path, JSON.stringify(data, null, 4), "utf8");
    console.log(loc + " ✓  title:", data.metadata.title);
    console.log("     cardCountry:", l.hero.cardCountry);
    console.log("     item1:", l.testimonials.items["1"].name, "@", l.testimonials.items["1"].location);
    console.log("     item2 text OK");
    console.log("");
});
