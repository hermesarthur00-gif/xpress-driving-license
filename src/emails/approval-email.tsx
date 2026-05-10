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
    Row,
    Column,
} from "@react-email/components";

interface Props {
    firstName: string;
    lastName: string;
    category: string;
    amount: number;
    currency: string;
    paymentUrl: string;
    adminNote?: string;
}

export default function ApprovalEmail({
    firstName,
    lastName,
    category,
    amount,
    currency,
    paymentUrl,
    adminNote,
}: Props) {
    const formatted = new Intl.NumberFormat("en-GB", {
        style: "currency",
        currency,
    }).format(amount);

    return (
        <Html>
            <Head />
            <Preview>
                Your application is approved — proceed to payment · Express
                Driving Licence
            </Preview>
            <Body style={body}>
                <Container style={container}>
                    <Section style={header}>
                        <Heading style={logo}>
                            ⚡ Express Driving Licence
                        </Heading>
                    </Section>
                    <Section style={content}>
                        <Heading style={h1}>Application Approved ✓</Heading>
                        <Text style={text}>
                            Hello{" "}
                            <strong>
                                {firstName} {lastName}
                            </strong>
                            ,
                        </Text>
                        <Text style={text}>
                            Great news! Your driving licence application has
                            been reviewed and{" "}
                            <strong style={{ color: "#00d9ff" }}>
                                approved
                            </strong>
                            . To proceed, please complete your payment below.
                        </Text>

                        <Section style={card}>
                            <Row>
                                <Column>
                                    <Text style={cardLabel}>Category</Text>
                                    <Text style={cardValue}>{category}</Text>
                                </Column>
                                <Column>
                                    <Text style={cardLabel}>Amount Due</Text>
                                    <Text
                                        style={{
                                            ...cardValue,
                                            color: "#00d9ff",
                                        }}
                                    >
                                        {formatted}
                                    </Text>
                                </Column>
                            </Row>
                        </Section>

                        {adminNote && (
                            <Section
                                style={{
                                    ...card,
                                    marginTop: "12px",
                                    borderLeft: "3px solid #00d9ff",
                                }}
                            >
                                <Text style={cardLabel}>
                                    Note from our team
                                </Text>
                                <Text
                                    style={{
                                        ...text,
                                        margin: "4px 0 0",
                                        fontSize: "13px",
                                    }}
                                >
                                    {adminNote}
                                </Text>
                            </Section>
                        )}

                        <Section
                            style={{
                                textAlign: "center" as const,
                                margin: "28px 0 8px",
                            }}
                        >
                            <Link href={paymentUrl} style={button}>
                                Proceed to Payment →
                            </Link>
                        </Section>

                        <Hr style={hr} />
                        <Text style={footer}>
                            This payment link is unique to your application. Do
                            not share it. Contact us at{" "}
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
    padding: "16px 24px",
    margin: "20px 0",
    border: "1px solid #1a2a4a",
};
const cardLabel = {
    color: "#6b80a0",
    fontSize: "11px",
    textTransform: "uppercase" as const,
    letterSpacing: "0.08em",
    margin: "0 0 4px",
};
const cardValue = {
    color: "#f0f6ff",
    fontSize: "15px",
    fontWeight: "600",
    margin: 0,
};
const button = {
    backgroundColor: "#00d9ff",
    color: "#000000",
    padding: "14px 32px",
    borderRadius: "8px",
    fontWeight: "700",
    fontSize: "15px",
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
