import {
    Body,
    Container,
    Head,
    Heading,
    Hr,
    Html,
    Link,
    Preview,
    Section,
    Text,
} from "@react-email/components";

interface Props {
    firstName: string;
    lastName: string;
    category: string;
    adminNote?: string;
}

export default function RejectionEmail({
    firstName,
    lastName,
    category,
    adminNote,
}: Props) {
    return (
        <Html>
            <Head />
            <Preview>
                Update on your application — Express Driving Licence
            </Preview>
            <Body style={body}>
                <Container style={container}>
                    <Section style={header}>
                        <Heading style={logo}>
                            ⚡ Express Driving Licence
                        </Heading>
                    </Section>
                    <Section style={content}>
                        <Heading style={h1}>Application Update</Heading>
                        <Text style={text}>
                            Hello{" "}
                            <strong>
                                {firstName} {lastName}
                            </strong>
                            ,
                        </Text>
                        <Text style={text}>
                            Thank you for submitting your application for a{" "}
                            <strong>{category}</strong> driving licence. After
                            careful review, we were unfortunately unable to
                            approve your application at this time.
                        </Text>

                        {adminNote && (
                            <Section style={card}>
                                <Text style={cardLabel}>Reason provided</Text>
                                <Text
                                    style={{
                                        ...text,
                                        margin: "4px 0 0",
                                        fontSize: "14px",
                                    }}
                                >
                                    {adminNote}
                                </Text>
                            </Section>
                        )}

                        <Text style={text}>
                            If you believe this decision was made in error, or
                            if you wish to resubmit with additional
                            documentation, please don't hesitate to contact our
                            support team.
                        </Text>

                        <Section
                            style={{
                                textAlign: "center" as const,
                                margin: "24px 0 8px",
                            }}
                        >
                            <Link
                                href="mailto:contact@xpressdrivinglicense.com"
                                style={button}
                            >
                                Contact Support
                            </Link>
                        </Section>

                        <Hr style={hr} />
                        <Text style={footer}>
                            We apologise for any inconvenience. Our team is here
                            to help at{" "}
                            <Link
                                href="mailto:contact@xpressdrivinglicense.com"
                                style={link}
                            >
                                contact@xpressdrivinglicense.com
                            </Link>
                        </Text>
                    </Section>
                    <Section style={footerSection}>
                        <Text style={footerText}>
                            © {new Date().getFullYear()} Express Driving Licence
                        </Text>
                    </Section>
                </Container>
            </Body>
        </Html>
    );
}

const body = {
    backgroundColor: "#0a0e27",
    fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
};
const container = { maxWidth: "560px", margin: "0 auto", padding: "20px 0" };
const header = {
    backgroundColor: "#0f1535",
    borderRadius: "12px 12px 0 0",
    padding: "24px 32px",
    borderBottom: "1px solid #1a2a4a",
};
const logo = {
    margin: 0,
    fontSize: "20px",
    color: "#00d9ff",
    fontWeight: "700",
};
const content = {
    backgroundColor: "#1a1f3a",
    padding: "32px",
    borderRadius: "0 0 12px 12px",
};
const h1 = {
    color: "#f0f6ff",
    fontSize: "24px",
    fontWeight: "700",
    margin: "0 0 16px",
};
const text = {
    color: "#a0b0d0",
    fontSize: "15px",
    lineHeight: "24px",
    margin: "0 0 16px",
};
const card = {
    backgroundColor: "#0f1535",
    borderRadius: "8px",
    padding: "16px 20px",
    margin: "16px 0",
    border: "1px solid #1a2a4a",
    borderLeft: "3px solid #ef4444",
};
const cardLabel = {
    color: "#6b80a0",
    fontSize: "11px",
    textTransform: "uppercase" as const,
    letterSpacing: "0.08em",
    margin: "0 0 4px",
};
const button = {
    backgroundColor: "#7c3aed",
    color: "#ffffff",
    padding: "12px 28px",
    borderRadius: "8px",
    fontWeight: "700",
    fontSize: "14px",
    textDecoration: "none",
    display: "inline-block",
};
const hr = { borderColor: "#1a2a4a", margin: "24px 0" };
const link = { color: "#00d9ff" };
const footer = {
    color: "#6b80a0",
    fontSize: "13px",
    lineHeight: "20px",
    margin: 0,
};
const footerSection = { textAlign: "center" as const, padding: "16px" };
const footerText = { color: "#3a4a6a", fontSize: "12px", margin: 0 };
