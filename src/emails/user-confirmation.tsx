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
    requestId: string;
    appUrl: string;
}

export default function UserConfirmationEmail({
    firstName,
    lastName,
    category,
    requestId,
    appUrl,
}: Props) {
    return (
        <Html>
            <Head />
            <Preview>
                Your driving licence application has been received — Express
                Driving Licence
            </Preview>
            <Body style={body}>
                <Container style={container}>
                    {/* Header */}
                    <Section style={header}>
                        <Heading style={logo}>
                            ⚡ Express Driving Licence
                        </Heading>
                    </Section>

                    {/* Content */}
                    <Section style={content}>
                        <Heading style={h1}>Application Received</Heading>
                        <Text style={text}>
                            Hello{" "}
                            <strong>
                                {firstName} {lastName}
                            </strong>
                            ,
                        </Text>
                        <Text style={text}>
                            Thank you for submitting your driving licence
                            application. We have received your request and our
                            team will review it within{" "}
                            <strong>24–48 hours</strong>.
                        </Text>

                        <Section style={card}>
                            <Row>
                                <Column>
                                    <Text style={cardLabel}>
                                        Application ID
                                    </Text>
                                    <Text style={cardValue}>
                                        #{requestId.slice(-8).toUpperCase()}
                                    </Text>
                                </Column>
                                <Column>
                                    <Text style={cardLabel}>Category</Text>
                                    <Text style={cardValue}>{category}</Text>
                                </Column>
                                <Column>
                                    <Text style={cardLabel}>Status</Text>
                                    <Text
                                        style={{
                                            ...cardValue,
                                            color: "#f59e0b",
                                        }}
                                    >
                                        Under Review
                                    </Text>
                                </Column>
                            </Row>
                        </Section>

                        <Text style={text}>
                            You will receive an email once your application has
                            been reviewed. If approved, you will be asked to
                            proceed with payment to finalise your licence.
                        </Text>

                        <Section
                            style={{
                                textAlign: "center" as const,
                                margin: "24px 0",
                            }}
                        >
                            <Link
                                href={`${appUrl}/en/dashboard`}
                                style={button}
                            >
                                View My Application
                            </Link>
                        </Section>

                        <Hr style={hr} />

                        <Text style={footer}>
                            If you did not submit this application, please
                            contact us immediately at{" "}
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
                            · All rights reserved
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
    margin: "24px 0",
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
