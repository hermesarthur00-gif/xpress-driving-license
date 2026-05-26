const fs = require("fs");

const about = {
    en: {
        navAbout: "About Us",
        footerAbout: "About Us",
        meta: { title: "About Us — Express Driving Licence" },
        hero: {
            badge: "Our Story",
            title: "Driving Licence",
            titleHighlight: "Made Simple",
            subtitle: "We connect Europeans with their national licensing authority — fast, secure, and without the paperwork nightmare.",
        },
        mission: {
            label: "Our Mission",
            title: "Simplifying Access to Official Driving Licences",
            body: "Express Driving Licence was founded to remove the barriers between citizens and their national licensing authority. Whether you've relocated, lost your licence, or need a replacement, we manage the entire process — from document collection to official submission through UECATIS.",
        },
        values: {
            label: "Our Values",
            official: { title: "Official & Certified", desc: "Every licence is processed through UECATIS and the relevant national authority. No grey areas, no shortcuts." },
            secure: { title: "Secure by Design", desc: "Your documents and personal data are protected with bank-grade encryption and never shared with third parties." },
            human: { title: "Human Support", desc: "Our team is available at every step of your application — real people, no automated dead-ends." },
        },
        stats: {
            licences: "Licences Processed",
            countries: "Countries Covered",
            success: "Success Rate",
        },
        cta: {
            title: "Ready to get started?",
            subtitle: "Join over 50,000 Europeans who have obtained their driving licence with us.",
            button: "Start My Application",
        },
    },
    fr: {
        navAbout: "À propos",
        footerAbout: "À propos",
        meta: { title: "À propos — Express Driving Licence" },
        hero: {
            badge: "Notre Histoire",
            title: "Permis de Conduire",
            titleHighlight: "Simplifié",
            subtitle: "Nous connectons les Européens à leur autorité nationale de délivrance de permis — rapidement, en toute sécurité, sans les tracas administratifs.",
        },
        mission: {
            label: "Notre Mission",
            title: "Simplifier l'accès aux permis de conduire officiels",
            body: "Express Driving Licence a été créé pour supprimer les obstacles entre les citoyens et leur autorité nationale de délivrance de permis. Que vous ayez déménagé, perdu votre permis ou ayez besoin d'un remplacement, nous gérons l'ensemble du processus — de la collecte des documents à la soumission officielle via l'ANTS et le réseau UECATIS.",
        },
        values: {
            label: "Nos Valeurs",
            official: { title: "Officiel et Certifié", desc: "Chaque permis est traité via l'ANTS et le réseau UECATIS. Aucune zone grise, aucun raccourci." },
            secure: { title: "Sécurité par Conception", desc: "Vos documents et données personnelles sont protégés par un chiffrement de niveau bancaire et ne sont jamais partagés avec des tiers." },
            human: { title: "Assistance Humaine", desc: "Notre équipe est disponible à chaque étape de votre demande — de vraies personnes, pas de réponses automatiques." },
        },
        stats: {
            licences: "Permis Traités",
            countries: "Pays Couverts",
            success: "Taux de Réussite",
        },
        cta: {
            title: "Prêt à commencer ?",
            subtitle: "Rejoignez plus de 50 000 Européens qui ont obtenu leur permis de conduire avec nous.",
            button: "Commencer ma demande",
        },
    },
    de: {
        navAbout: "Über uns",
        footerAbout: "Über uns",
        meta: { title: "Über uns — Express Driving Licence" },
        hero: {
            badge: "Unsere Geschichte",
            title: "Führerschein",
            titleHighlight: "Vereinfacht",
            subtitle: "Wir verbinden Europäer mit ihrer nationalen Führerscheinbehörde — schnell, sicher und ohne den Papierkram-Albtraum.",
        },
        mission: {
            label: "Unsere Mission",
            title: "Vereinfachter Zugang zu offiziellen Führerscheinen",
            body: "Express Driving Licence wurde gegründet, um die Hürden zwischen Bürgern und ihrer nationalen Führerscheinbehörde zu beseitigen. Ob Sie umgezogen sind, Ihren Führerschein verloren haben oder einen Ersatz benötigen — wir übernehmen den gesamten Prozess, von der Dokumentenerfassung bis zur offiziellen Einreichung über das KBA und UECATIS.",
        },
        values: {
            label: "Unsere Werte",
            official: { title: "Offiziell und Zertifiziert", desc: "Jeder Führerschein wird über das KBA und das UECATIS-Netzwerk bearbeitet. Keine Graubereiche, keine Abkürzungen." },
            secure: { title: "Sicherheit by Design", desc: "Ihre Dokumente und persönlichen Daten sind durch bankstandardmäßige Verschlüsselung geschützt und werden nie an Dritte weitergegeben." },
            human: { title: "Menschlicher Support", desc: "Unser Team steht bei jedem Schritt Ihres Antrags zur Verfügung — echte Menschen, keine automatisierten Sackgassen." },
        },
        stats: {
            licences: "Bearbeitete Führerscheine",
            countries: "Abgedeckte Länder",
            success: "Erfolgsquote",
        },
        cta: {
            title: "Bereit loszulegen?",
            subtitle: "Schließen Sie sich über 50.000 Europäern an, die ihren Führerschein mit uns erhalten haben.",
            button: "Meinen Antrag starten",
        },
    },
    es: {
        navAbout: "Sobre nosotros",
        footerAbout: "Sobre nosotros",
        meta: { title: "Sobre nosotros — Express Driving Licence" },
        hero: {
            badge: "Nuestra Historia",
            title: "Carné de Conducir",
            titleHighlight: "Simplificado",
            subtitle: "Conectamos a los europeos con su autoridad nacional de expedición de permisos — de forma rápida, segura y sin la pesadilla del papeleo.",
        },
        mission: {
            label: "Nuestra Misión",
            title: "Simplificando el acceso a los carnés de conducir oficiales",
            body: "Express Driving Licence fue creado para eliminar las barreras entre los ciudadanos y su autoridad nacional de expedición de permisos. Ya sea que te hayas mudado, hayas perdido tu carné o necesites un reemplazo, gestionamos todo el proceso — desde la recopilación de documentos hasta la presentación oficial a través de la DGT y UECATIS.",
        },
        values: {
            label: "Nuestros Valores",
            official: { title: "Oficial y Certificado", desc: "Cada carné se tramita a través de la DGT y la red UECATIS. Sin zonas grises, sin atajos." },
            secure: { title: "Seguridad por Diseño", desc: "Tus documentos y datos personales están protegidos con cifrado de nivel bancario y nunca se comparten con terceros." },
            human: { title: "Soporte Humano", desc: "Nuestro equipo está disponible en cada paso de tu solicitud — personas reales, sin respuestas automatizadas." },
        },
        stats: {
            licences: "Carnés Tramitados",
            countries: "Países Cubiertos",
            success: "Tasa de Éxito",
        },
        cta: {
            title: "¿Listo para empezar?",
            subtitle: "Únete a más de 50.000 europeos que han obtenido su carné de conducir con nosotros.",
            button: "Iniciar mi solicitud",
        },
    },
    it: {
        navAbout: "Chi siamo",
        footerAbout: "Chi siamo",
        meta: { title: "Chi siamo — Express Driving Licence" },
        hero: {
            badge: "La Nostra Storia",
            title: "Patente di Guida",
            titleHighlight: "Semplificata",
            subtitle: "Colleghiamo gli europei con la loro autorità nazionale di rilascio delle patenti — in modo rapido, sicuro e senza l'incubo della burocrazia.",
        },
        mission: {
            label: "La Nostra Missione",
            title: "Semplificare l'accesso alle patenti di guida ufficiali",
            body: "Express Driving Licence è stato creato per rimuovere le barriere tra i cittadini e la loro autorità nazionale di rilascio delle patenti. Che tu ti sia trasferito, abbia perso la patente o abbia bisogno di una sostituzione, gestiamo l'intero processo — dalla raccolta dei documenti alla presentazione ufficiale tramite la Motorizzazione Civile e UECATIS.",
        },
        values: {
            label: "I Nostri Valori",
            official: { title: "Ufficiale e Certificato", desc: "Ogni patente viene elaborata tramite la Motorizzazione Civile e la rete UECATIS. Nessuna zona grigia, nessuna scorciatoia." },
            secure: { title: "Sicurezza by Design", desc: "I tuoi documenti e dati personali sono protetti con crittografia di livello bancario e non vengono mai condivisi con terze parti." },
            human: { title: "Supporto Umano", desc: "Il nostro team è disponibile in ogni fase della tua domanda — persone reali, nessun vicolo cieco automatizzato." },
        },
        stats: {
            licences: "Patenti Elaborate",
            countries: "Paesi Coperti",
            success: "Tasso di Successo",
        },
        cta: {
            title: "Pronto per iniziare?",
            subtitle: "Unisciti a oltre 50.000 europei che hanno ottenuto la loro patente con noi.",
            button: "Inizia la mia domanda",
        },
    },
    nl: {
        navAbout: "Over ons",
        footerAbout: "Over ons",
        meta: { title: "Over ons — Express Driving Licence" },
        hero: {
            badge: "Ons Verhaal",
            title: "Rijbewijs",
            titleHighlight: "Vereenvoudigd",
            subtitle: "Wij verbinden Europeanen met hun nationale rijbewijsautoriteit — snel, veilig en zonder de papierwerk-nachtmerrie.",
        },
        mission: {
            label: "Onze Missie",
            title: "Toegang tot officiële rijbewijzen vereenvoudigen",
            body: "Express Driving Licence is opgericht om de barrières tussen burgers en hun nationale rijbewijsautoriteit weg te nemen. Of u nu verhuisd bent, uw rijbewijs verloren heeft of een vervanging nodig heeft — wij regelen het hele proces, van documentenverzameling tot officiële indiening via de RDW en UECATIS.",
        },
        values: {
            label: "Onze Waarden",
            official: { title: "Officieel en Gecertificeerd", desc: "Elk rijbewijs wordt verwerkt via de RDW en het UECATIS-netwerk. Geen grijze gebieden, geen shortcuts." },
            secure: { title: "Veiligheid by Design", desc: "Uw documenten en persoonlijke gegevens zijn beveiligd met bankwaardige encryptie en worden nooit gedeeld met derden." },
            human: { title: "Menselijke Ondersteuning", desc: "Ons team staat bij elke stap van uw aanvraag klaar — echte mensen, geen geautomatiseerde doodlopende wegen." },
        },
        stats: {
            licences: "Rijbewijzen Verwerkt",
            countries: "Landen Gedekt",
            success: "Slagingspercentage",
        },
        cta: {
            title: "Klaar om te beginnen?",
            subtitle: "Sluit u aan bij meer dan 50.000 Europeanen die hun rijbewijs bij ons hebben verkregen.",
            button: "Mijn aanvraag starten",
        },
    },
    pl: {
        navAbout: "O nas",
        footerAbout: "O nas",
        meta: { title: "O nas — Express Driving Licence" },
        hero: {
            badge: "Nasza Historia",
            title: "Prawo Jazdy",
            titleHighlight: "Uproszczone",
            subtitle: "Łączymy Europejczyków z ich krajowym organem wydającym prawa jazdy — szybko, bezpiecznie i bez koszmaru papierkowej roboty.",
        },
        mission: {
            label: "Nasza Misja",
            title: "Upraszczanie dostępu do oficjalnych praw jazdy",
            body: "Express Driving Licence powstał, aby usunąć bariery między obywatelami a ich krajowym organem wydającym prawa jazdy. Niezależnie od tego, czy przeprowadziłeś się, zgubiłeś prawo jazdy lub potrzebujesz wymiennika — zarządzamy całym procesem, od zbierania dokumentów po oficjalne złożenie wniosku za pośrednictwem CEPiK i UECATIS.",
        },
        values: {
            label: "Nasze Wartości",
            official: { title: "Oficjalny i Certyfikowany", desc: "Każde prawo jazdy jest przetwarzane przez CEPiK i sieć UECATIS. Żadnych szarych stref, żadnych skrótów." },
            secure: { title: "Bezpieczeństwo przez Projekt", desc: "Twoje dokumenty i dane osobowe są chronione szyfrowaniem bankowym i nigdy nie są udostępniane osobom trzecim." },
            human: { title: "Ludzkie Wsparcie", desc: "Nasz zespół jest dostępny na każdym etapie Twojego wniosku — prawdziwi ludzie, bez automatycznych ślepych zaułków." },
        },
        stats: {
            licences: "Praw Jazdy Przetworzonych",
            countries: "Krajów Objętych",
            success: "Wskaźnik Sukcesu",
        },
        cta: {
            title: "Gotowy do startu?",
            subtitle: "Dołącz do ponad 50 000 Europejczyków, którzy uzyskali prawo jazdy z naszą pomocą.",
            button: "Rozpocznij mój wniosek",
        },
    },
    pt: {
        navAbout: "Sobre nós",
        footerAbout: "Sobre nós",
        meta: { title: "Sobre nós — Express Driving Licence" },
        hero: {
            badge: "A Nossa História",
            title: "Carta de Condução",
            titleHighlight: "Simplificada",
            subtitle: "Conectamos os europeus com a sua autoridade nacional de emissão de cartas de condução — de forma rápida, segura e sem o pesadelo da burocracia.",
        },
        mission: {
            label: "A Nossa Missão",
            title: "Simplificar o acesso a cartas de condução oficiais",
            body: "A Express Driving Licence foi criada para remover as barreiras entre os cidadãos e a sua autoridade nacional de emissão de cartas de condução. Quer tenha mudado de residência, perdido a carta ou necessite de uma substituição, gerimos todo o processo — desde a recolha de documentos até à submissão oficial através do IMT e UECATIS.",
        },
        values: {
            label: "Os Nossos Valores",
            official: { title: "Oficial e Certificado", desc: "Cada carta é processada através do IMT e da rede UECATIS. Sem zonas cinzentas, sem atalhos." },
            secure: { title: "Segurança por Design", desc: "Os seus documentos e dados pessoais são protegidos com encriptação de nível bancário e nunca são partilhados com terceiros." },
            human: { title: "Suporte Humano", desc: "A nossa equipa está disponível em cada etapa da sua candidatura — pessoas reais, sem becos sem saída automatizados." },
        },
        stats: {
            licences: "Cartas Processadas",
            countries: "Países Cobertos",
            success: "Taxa de Sucesso",
        },
        cta: {
            title: "Pronto para começar?",
            subtitle: "Junte-se a mais de 50 000 europeus que obtiveram a sua carta de condução connosco.",
            button: "Iniciar a minha candidatura",
        },
    },
};

const locales = ["en", "fr", "de", "es", "it", "nl", "pl", "pt"];

locales.forEach((loc) => {
    const path = "messages/" + loc + ".json";
    const data = JSON.parse(fs.readFileSync(path, "utf8"));
    const t = about[loc];

    // nav.about
    data.nav.about = t.navAbout;

    // footer.about
    data.landing.footer.about = t.footerAbout;

    // about namespace
    data.about = {
        meta: t.meta,
        hero: t.hero,
        mission: t.mission,
        values: t.values,
        stats: t.stats,
        cta: t.cta,
    };

    fs.writeFileSync(path, JSON.stringify(data, null, 4), "utf8");
    console.log(loc + " ✓  nav.about:", data.nav.about);
});
