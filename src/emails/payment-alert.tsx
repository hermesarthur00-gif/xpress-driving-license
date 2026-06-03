import {
    Body,
    Container,
    Head,
    Heading,
    Hr,
    Html,
    Preview,
    Section,
    Text,
    Row,
    Column,
} from "@react-email/components";

interface Field {
    label: string;
    value: string;
}

interface Props {
    title: string;
    preview: string;
    fields: Field[];
}

export default function PaymentAlertEmail({ title, preview, fields }: Props) {
    return (
        <Html>
            <Head />
            <Preview>{preview}</Preview>
            <Body style={body}>
                <Container style={container}>
                    <Section style={header}>
                        <Heading style={logo}>⚡ XDL Admin · Payment Alert</Heading>
                    </Section>

                    <Section style={content}>
                        <Heading style={h1}>{title}</Heading>
                        <Hr style={hr} />
                        <Section style={card}>
                            {fields.map((f, i) => (
                                <Row key={i} style={row}>
                                    <Column style={labelCol}>
                                        <Text style={labelStyle}>{f.label}</Text>
                                    </Column>
                                    <Column style={valueCol}>
                                        <Text style={valueStyle}>{f.value}</Text>
                                    </Column>
                                </Row>
                            ))}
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
const container = { maxWidth: "560px", margin: "0 auto", padding: "20px 0" };
const header = { backgroundColor: "#0f1535", borderRadius: "12px 12px 0 0", padding: "20px 32px", borderBottom: "1px solid #1a2a4a" };
const logo = { margin: 0, fontSize: "18px", color: "#00d9ff", fontWeight: "700" };
const content = { backgroundColor: "#1a1f3a", padding: "32px", borderRadius: "0 0 12px 12px" };
const h1 = { color: "#f0f6ff", fontSize: "20px", fontWeight: "700", margin: "0 0 16px" };
const hr = { borderColor: "#1a2a4a", margin: "0 0 16px" };
const card = { backgroundColor: "#0f1535", borderRadius: "8px", padding: "16px 20px", border: "1px solid #1a2a4a" };
const row = { marginBottom: "10px" };
const labelCol = { width: "40%", paddingRight: "12px" };
const valueCol = { width: "60%" };
const labelStyle = { color: "#6b80a0", fontSize: "11px", textTransform: "uppercase" as const, letterSpacing: "0.06em", margin: 0 };
const valueStyle = { color: "#f0f6ff", fontSize: "14px", fontWeight: "500" as const, margin: 0 };
const footerSection = { textAlign: "center" as const, padding: "16px" };
const footerText = { color: "#3a4a6a", fontSize: "12px", margin: 0 };
