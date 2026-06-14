import { auth } from "@/lib/auth";
import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { render } from "@react-email/components";
import prisma from "@/lib/prisma";
import UserConfirmationEmail from "@/emails/user-confirmation";
import AdminNotificationEmail from "@/emails/admin-notification";
import { z } from "zod";
import { headers } from "next/headers";

const resend = new Resend(process.env.RESEND_API_KEY);

const schema = z.object({
    locale:                z.string().min(2).max(5),
    firstName:             z.string().min(1).max(100),
    lastName:              z.string().min(1).max(100),
    dateOfBirth:           z.string().regex(/^\d{2}\/\d{2}\/\d{4}$/),
    nationality:           z.string().min(1).max(100),
    email:                 z.string().email(),
    phone:                 z.string().min(5).max(30),
    address:               z.string().min(1).max(200),
    city:                  z.string().min(1).max(100),
    postalCode:            z.string().min(1).max(20),
    country:               z.string().min(1).max(100),
    category:              z.enum(["A","A1","A2","B","B1","BE","C","C1","CE","D","D1","DE"]),
    hasPreviousLicense:    z.boolean(),
    previousLicenseCountry:z.string().max(100).optional(),
    proofOfIdentityUrl:    z.string().url(),
    proofOfAddressUrl:     z.string().url(),
    photoUrl:              z.string().url(),
});

export async function POST(req: NextRequest) {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
        return NextResponse.json({ error: "Invalid data", details: parsed.error.flatten() }, { status: 400 });
    }

    const data = parsed.data;

    const request = await prisma.licenseRequest.create({
        data: {
            userId:                 session.user.id,
            locale:                 data.locale,
            firstName:              data.firstName,
            lastName:               data.lastName,
            dateOfBirth:            (() => { const [d, m, y] = data.dateOfBirth.split("/").map(Number); return new Date(y, m - 1, d); })(),
            nationality:            data.nationality,
            email:                  data.email,
            phone:                  data.phone,
            address:                data.address,
            city:                   data.city,
            postalCode:             data.postalCode,
            country:                data.country,
            category:               data.category,
            hasPreviousLicense:     data.hasPreviousLicense,
            previousLicenseCountry: data.previousLicenseCountry,
            proofOfIdentityUrl:     data.proofOfIdentityUrl,
            proofOfAddressUrl:      data.proofOfAddressUrl,
            photoUrl:               data.photoUrl,
        },
    });

    const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

    // Fire-and-forget — email errors must not fail the request
    Promise.all([
        resend.emails.send({
            from: process.env.RESEND_FROM_EMAIL!,
            to: data.email,
            subject: "Your application has been received — Express Driving Licence",
            html: await render(UserConfirmationEmail({
                firstName: data.firstName,
                lastName:  data.lastName,
                category:  data.category,
                requestId: request.id,
                appUrl,
            })),
        }),
        resend.emails.send({
            from:    process.env.RESEND_FROM_EMAIL!,
            to:      process.env.ADMIN_EMAIL!,
            subject: `New licence request — ${data.firstName} ${data.lastName} · ${data.category}`,
            html: await render(AdminNotificationEmail({
                requestId:          request.id,
                firstName:          data.firstName,
                lastName:           data.lastName,
                email:              data.email,
                phone:              data.phone,
                category:           data.category,
                country:            data.country,
                nationality:        data.nationality,
                hasPreviousLicense: data.hasPreviousLicense,
                appUrl,
            })),
        }),
    ]).catch(console.error);

    return NextResponse.json({ id: request.id }, { status: 201 });
}
