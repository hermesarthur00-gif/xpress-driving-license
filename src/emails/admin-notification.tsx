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
    requestId: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    category: string;
    country: string;
    nationality: string;
    hasPreviousLicense: boolean;
    appUrl: string;
}

export default function AdminNotificationEmail({
    requestId,
    firstName,
    lastName,
    email,
    phone,
    category,
    country,
    nationality,
    hasPreviousLicense,
    appUrl,
}: Props) {
    return (
        <Html>
            <Head />
            <Preview>New licence request — {firstName} {lastName} · {category}</Preview>
            <Body style={body}>
                <Container style={container}>
                    <Section style={header}>
                        <Heading style={logo}>⚡ XDL Admin · New Request</Heading>
                    </Section>

                    <Section style={content}>
                        <Heading style={h1}>New Licence Application</Heading>
                        <Text style={text}>
                            A new driving licence application has been submitted and requires your review.
                        </Text>

                        <Section style={card}>
                            <Text style={sectionTitle}>Applicant Details</Text>
                            <Hr style={innerHr} />
                            <Row style={row}>
                                <Column style={col}><Text style={label}>Name</Text><Text style={value}>{firstName} {lastName}</Text></Column>
                                <Column style={col}><Text style={label}>Email</Text><Text style={value}>{email}</Text></Column>
                            </Row>
                            <Row style={row}>
                                <Column style={col}><Text style={label}>Phone</Text><Text style={value}>{phone}</Text></Column>
                                <Column style={col}><Text style={label}>Nationality</Text><Text style={value}>{nationality}</Text></Column>
                            </Row>
                            <Row style={row}>
                                <Column style={col}><Text style={label}>Country</Text><Text style={value}>{country}</Text></Column>
                                <Column style={col}><Text style={label}>Has licence</Text><Text style={value}>{hasPreviousLicense ? "Yes" : "No"}</Text></Column>
                            </Row>
                        </Section>

                        <Section style={{ ...card, marginTop: "16px" }}>
                            <Text style={sectionTitle}>Application Info</Text>
                            <Hr style={innerHr} />
                            <Row style={row}>
                                <Column style={col}><Text style={label}>Request ID</Text><Text style={value}>#{requestId.slice(-8).toUpperCase()}</Text></Column>
                                <Column style={col}><Text style={label}>Category</Text><Text style={{ ...value, color: "#00d9ff" }}>{category}</Text></Column>
                            </Row>
                        </Section>

                        <Section style={{ textAlign: "center" as const, margin: "28px 0 8px" }}>
                            <Link href={`${appUrl}/admin`} style={button}>
                                Review in Admin Dashboard
                            </Link>
                        </Section>
                    </Section>

                    <Section style={footerSection}>
                        <Text style={footerText}>Express Driving Licence · Internal notification</Text>
                    </Section>
                </Container>
            </Body>
        </Html>
    );
}

const body = { backgroundColor: "#0a0e27", fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" };
const container = { maxWidth: "580px", margin: "0 auto", padding: "20px 0" };
const header = { backgroundColor: "#0f1535", borderRadius: "12px 12px 0 0", padding: "20px 32px", borderBottom: "1px solid #1a2a4a" };
const logo = { margin: 0, fontSize: "18px", color: "#00d9ff", fontWeight: "700" };
const content = { backgroundColor: "#1a1f3a", padding: "32px", borderRadius: "0 0 12px 12px" };
const h1 = { color: "#f0f6ff", fontSize: "22px", fontWeight: "700", margin: "0 0 12px" };
const text = { color: "#a0b0d0", fontSize: "14px", lineHeight: "22px", margin: "0 0 20px" };
const card = { backgroundColor: "#0f1535", borderRadius: "8px", padding: "16px 20px", border: "1px solid #1a2a4a" };
const sectionTitle = { color: "#f0f6ff", fontSize: "13px", fontWeight: "600", textTransform: "uppercase" as const, letterSpacing: "0.06em", margin: "0 0 8px" };
const innerHr = { borderColor: "#1a2a4a", margin: "0 0 12px" };
const row = { marginBottom: "8px" };
const col = { width: "50%", paddingRight: "12px" };
const label = { color: "#6b80a0", fontSize: "11px", textTransform: "uppercase" as const, letterSpacing: "0.06em", margin: "0 0 2px" };
const value = { color: "#f0f6ff", fontSize: "14px", fontWeight: "500", margin: 0 };
const button = { backgroundColor: "#7c3aed", color: "#ffffff", padding: "12px 28px", borderRadius: "8px", fontWeight: "700", fontSize: "14px", textDecoration: "none", display: "inline-block" };
const footerSection = { textAlign: "center" as const, padding: "16px" };
const footerText = { color: "#3a4a6a", fontSize: "12px", margin: 0 };
