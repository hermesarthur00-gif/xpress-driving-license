const fs = require("fs");
const path = require("path");

const updates = {
    fr: {
        metaDesc: "Obtenez votre permis de conduire certifié ANTS. Faites votre demande en ligne, nous gérons le reste. Disponible dans toute l'Europe.",
        badge: "Certifié ANTS & Reconnu dans toute l'Europe",
        subtitle: "Fini les files d'attente. Faites votre demande en ligne en quelques minutes et recevez votre permis de conduire certifié par l'ANTS via le réseau UECATIS directement chez vous — partout en Europe.",
        step3title: "Traitement ANTS",
        step3desc: "Nous soumettons votre dossier directement à l'ANTS via le réseau UECATIS et gérons toute la correspondance officielle.",
        verifiedTitle: "Certifié ANTS",
        verifiedDesc: "Chaque permis est officiellement certifié par l'ANTS via le réseau UECATIS. 100 % authentique et juridiquement valide.",
        faq1a: "Oui. Chaque permis délivré par notre service est officiellement traité et certifié par l'ANTS (Agence Nationale des Titres Sécurisés) via le réseau UECATIS, ce qui le rend 100 % juridiquement valide et reconnu dans 28 pays européens.",
        tagline: "Permis de conduire rapides, sécurisés et certifiés ANTS dans toute l'Europe.",
    },
    de: {
        metaDesc: "Erhalten Sie Ihren KBA-zertifizierten Führerschein schneller als je zuvor. Beantragen Sie online, wir erledigen den Rest. In ganz Europa verfügbar.",
        badge: "KBA-Zertifiziert & In ganz Europa anerkannt",
        subtitle: "Keine langen Wartezeiten. Beantragen Sie online in Minuten und erhalten Sie Ihren durch das KBA über das UECATIS-Netzwerk zertifizierten Führerschein direkt an Ihre Adresse — überall in Europa.",
        step2desc: "Unsere Experten prüfen Ihre Dokumente sorgfältig und bestätigen Ihre Eignung.",
        step3title: "KBA-Bearbeitung",
        step3desc: "Wir reichen Ihren Antrag direkt beim KBA über das UECATIS-Netzwerk ein und kümmern uns um die gesamte offizielle Korrespondenz.",
        verifiedTitle: "KBA-Zertifiziert",
        verifiedDesc: "Jeder Führerschein wird offiziell durch das KBA über das UECATIS-Netzwerk zertifiziert. 100% authentisch und rechtsgültig.",
        faq1a: "Ja. Jeder über unseren Service ausgestellte Führerschein wird offiziell durch das KBA (Kraftfahrt-Bundesamt) über das UECATIS-Netzwerk bearbeitet und zertifiziert, was ihn 100% rechtsgültig und in 28 europäischen Ländern anerkannt macht.",
        tagline: "Schnelle, sichere und KBA-zertifizierte Führerscheine in ganz Europa.",
    },
    es: {
        metaDesc: "Obtén tu carné de conducir homologado por la DGT de forma rápida. Solicítalo online, nosotros nos encargamos del resto. Disponible en toda Europa.",
        badge: "Homologado DGT & Reconocido en toda Europa",
        subtitle: "Sin colas. Solicítalo online en minutos y recibe tu carné de conducir homologado por la DGT a través de la red UECATIS directamente en tu domicilio — en cualquier lugar de Europa.",
        step2desc: "Nuestros expertos verifican tus documentos cuidadosamente y confirman tu elegibilidad.",
        step3title: "Tramitación DGT",
        step3desc: "Presentamos tu solicitud directamente ante la DGT a través de la red UECATIS y gestionamos toda la correspondencia oficial.",
        verifiedTitle: "Homologado DGT",
        verifiedDesc: "Cada carné es oficialmente homologado por la DGT a través de la red UECATIS. 100% auténtico y legalmente válido.",
        faq1a: "Sí. Cada carné emitido a través de nuestro servicio es procesado y homologado oficialmente por la DGT (Dirección General de Tráfico) a través de la red UECATIS, lo que lo hace 100% legalmente válido y reconocido en 28 países europeos.",
        tagline: "Carnés de conducir rápidos, seguros y homologados por la DGT en toda Europa.",
    },
    it: {
        metaDesc: "Ottieni la tua patente di guida certificata dalla Motorizzazione Civile in tempi record. Fai domanda online, pensiamo noi al resto. Disponibile in tutta Europa.",
        badge: "Certificato Motorizzazione & Riconosciuto in tutta Europa",
        subtitle: "Niente più code. Fai domanda online in pochi minuti e ricevi la tua patente di guida certificata dalla Motorizzazione Civile tramite la rete UECATIS direttamente a casa tua — ovunque in Europa.",
        step2desc: "I nostri esperti verificano attentamente i tuoi documenti e confermano la tua idoneità.",
        step3title: "Elaborazione Motorizzazione",
        step3desc: "Inviamo la tua pratica direttamente alla Motorizzazione Civile tramite la rete UECATIS e gestiamo tutta la corrispondenza ufficiale.",
        verifiedTitle: "Certificato Motorizzazione",
        verifiedDesc: "Ogni patente è ufficialmente certificata dalla Motorizzazione Civile tramite la rete UECATIS. 100% autentica e legalmente valida.",
        faq1a: "Sì. Ogni patente rilasciata tramite il nostro servizio è ufficialmente elaborata e certificata dalla Motorizzazione Civile tramite la rete UECATIS, rendendola 100% legalmente valida e riconosciuta in 28 paesi europei.",
        tagline: "Patenti di guida veloci, sicure e certificate dalla Motorizzazione Civile in tutta Europa.",
    },
    nl: {
        metaDesc: "Ontvang uw RDW-gecertificeerd rijbewijs sneller dan ooit. Vraag online aan, wij regelen de rest. Beschikbaar in heel Europa.",
        badge: "RDW-Gecertificeerd & Erkend in heel Europa",
        subtitle: "Geen wachtrijen meer. Vraag online aan in minuten en ontvang uw RDW-gecertificeerd rijbewijs via het UECATIS-netwerk rechtstreeks thuis — overal in Europa.",
        step2desc: "Onze experts verifiëren uw documenten zorgvuldig en bevestigen uw geschiktheid.",
        step3title: "RDW-Verwerking",
        step3desc: "We dienen uw aanvraag rechtstreeks in bij de RDW via het UECATIS-netwerk en verwerken alle officiële correspondentie.",
        verifiedTitle: "RDW-Gecertificeerd",
        verifiedDesc: "Elk rijbewijs is officieel gecertificeerd door de RDW via het UECATIS-netwerk. 100% authentiek en wettelijk geldig.",
        faq1a: "Ja. Elk via onze service uitgegeven rijbewijs wordt officieel verwerkt en gecertificeerd door de RDW (Rijksdienst voor Wegverkeer) via het UECATIS-netwerk, waardoor het 100% wettelijk geldig is en erkend wordt in 28 Europese landen.",
        tagline: "Snelle, veilige en RDW-gecertificeerde rijbewijzen in heel Europa.",
    },
    pl: {
        metaDesc: "Uzyskaj prawo jazdy zatwierdzone przez CEPiK szybciej niż kiedykolwiek. Złóż wniosek online, my zajmiemy się resztą. Dostępne w całej Europie.",
        badge: "Zatwierdzone przez CEPiK & Uznawane w całej Europie",
        subtitle: "Koniec z kolejkami. Złóż wniosek online w kilka minut i otrzymaj prawo jazdy zatwierdzone przez CEPiK za pośrednictwem sieci UECATIS prosto pod swój adres — gdziekolwiek w Europie.",
        step2desc: "Nasi eksperci starannie sprawdzają Twoje dokumenty i potwierdzają Twoją kwalifikowalność.",
        step3title: "Przetwarzanie przez CEPiK",
        step3desc: "Składamy Twój wniosek bezpośrednio do CEPiK za pośrednictwem sieci UECATIS i zajmujemy się całą oficjalną korespondencją.",
        verifiedTitle: "Zatwierdzone przez CEPiK",
        verifiedDesc: "Każde prawo jazdy jest oficjalnie zatwierdzone przez CEPiK za pośrednictwem sieci UECATIS. 100% autentyczne i prawnie ważne.",
        faq1a: "Tak. Każde prawo jazdy wydane za pośrednictwem naszej usługi jest oficjalnie przetworzone i zatwierdzone przez CEPiK (Centralna Ewidencja Pojazdów i Kierowców) za pośrednictwem sieci UECATIS, co czyni je w 100% prawnie ważnym i uznawanym w 28 krajach europejskich.",
        tagline: "Szybkie, bezpieczne i zatwierdzone przez CEPiK prawa jazdy w całej Europie.",
    },
    pt: {
        metaDesc: "Obtenha a sua carta de condução certificada pelo IMT rapidamente. Candidate-se online, tratamos do resto. Disponível em toda a Europa.",
        badge: "Certificado pelo IMT & Reconhecido em toda a Europa",
        subtitle: "Sem filas de espera. Candidate-se online em minutos e receba a sua carta de condução certificada pelo IMT através da rede UECATIS diretamente na sua morada — em qualquer parte da Europa.",
        step2desc: "Os nossos especialistas verificam cuidadosamente os seus documentos e confirmam a sua elegibilidade.",
        step3title: "Processamento IMT",
        step3desc: "Submetemos o seu pedido diretamente ao IMT através da rede UECATIS e gerimos toda a correspondência oficial.",
        verifiedTitle: "Certificado pelo IMT",
        verifiedDesc: "Cada carta é oficialmente certificada pelo IMT através da rede UECATIS. 100% autêntica e legalmente válida.",
        faq1a: "Sim. Cada carta emitida pelo nosso serviço é oficialmente processada e certificada pelo IMT (Instituto da Mobilidade e dos Transportes) através da rede UECATIS, tornando-a 100% legalmente válida e reconhecida em 28 países europeus.",
        tagline: "Cartas de condução rápidas, seguras e certificadas pelo IMT em toda a Europa.",
    },
};

Object.entries(updates).forEach(([loc, u]) => {
    const filePath = path.join("messages", loc + ".json");
    const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
    const l = data.landing;

    data.metadata.description = u.metaDesc;
    l.hero.badge = u.badge;
    l.hero.subtitle = u.subtitle;
    if (u.step2desc) l.howItWorks.steps["2"].desc = u.step2desc;
    l.howItWorks.steps["3"].title = u.step3title;
    l.howItWorks.steps["3"].desc = u.step3desc;
    l.features.items.verified.title = u.verifiedTitle;
    l.features.items.verified.desc = u.verifiedDesc;
    l.faq.items["1"].a = u.faq1a;
    l.footer.tagline = u.tagline;

    fs.writeFileSync(filePath, JSON.stringify(data, null, 4), "utf8");
    console.log(loc + ": updated");
});
