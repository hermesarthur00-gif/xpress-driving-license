const fs = require("fs");

const faq4Updates = {
    fr: {
        q: "Puis-je faire une demande si je vis en dehors de la France ?",
        a: "Absolument. Notre service est conçu pour les résidents européens vivant dans les 28 pays que nous couvrons. Nous traitons votre dossier et livrons directement à votre adresse, où que vous soyez en Europe.",
    },
    de: {
        q: "Kann ich einen Antrag stellen, wenn ich außerhalb Deutschlands lebe?",
        a: "Absolut. Unser Service ist für europäische Einwohner in den 28 Ländern konzipiert, die wir abdecken. Wir bearbeiten Ihren Antrag und liefern direkt an Ihre Adresse, egal wo in Europa Sie sich befinden.",
    },
    es: {
        q: "¿Puedo solicitar el carné si vivo fuera de España?",
        a: "Absolutamente. Nuestro servicio está diseñado para residentes europeos en los 28 países que cubrimos. Tramitamos tu solicitud y entregamos directamente en tu domicilio, donde quiera que estés en Europa.",
    },
    it: {
        q: "Posso fare domanda se vivo fuori dall'Italia?",
        a: "Assolutamente sì. Il nostro servizio è progettato per i residenti europei nei 28 paesi che copriamo. Elaboriamo la tua domanda e consegniamo direttamente al tuo indirizzo, ovunque tu sia in Europa.",
    },
    nl: {
        q: "Kan ik aanvragen als ik buiten Nederland woon?",
        a: "Absoluut. Onze service is ontworpen voor Europese inwoners in de 28 landen die we dekken. We verwerken uw aanvraag en leveren rechtstreeks aan uw adres, waar u ook in Europa bent.",
    },
    pl: {
        q: "Czy mogę złożyć wniosek, jeśli mieszkam poza Polską?",
        a: "Absolutnie. Nasza usługa jest przeznaczona dla europejskich mieszkańców w 28 krajach, które obsługujemy. Przetwarzamy Twój wniosek i dostarczamy bezpośrednio pod Twój adres, gdziekolwiek jesteś w Europie.",
    },
    pt: {
        q: "Posso candidatar-me se vivo fora de Portugal?",
        a: "Com certeza. O nosso serviço foi concebido para residentes europeus nos 28 países que abrangemos. Processamos o seu pedido e entregamos diretamente na sua morada, onde quer que esteja na Europa.",
    },
};

Object.entries(faq4Updates).forEach(([loc, update]) => {
    const path = "messages/" + loc + ".json";
    const data = JSON.parse(fs.readFileSync(path, "utf8"));
    data.landing.faq.items["4"].q = update.q;
    data.landing.faq.items["4"].a = update.a;
    fs.writeFileSync(path, JSON.stringify(data, null, 4), "utf8");
    console.log(loc + " faq4 q:", data.landing.faq.items["4"].q);
});
