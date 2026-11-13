"use client";

import { useState, useRef, useMemo } from "react";
import { useTranslations, useLocale } from "next-intl";
import { authClient } from "@/lib/auth-client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { toast } from "@/lib/safe-toast";
import {
    ArrowLeft,
    ArrowRight,
    CheckCircle,
    Upload,
    Loader2,
    FileText,
    User,
    MapPin,
    Car,
} from "lucide-react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

const CATEGORIES = [
    "A",
    "A1",
    "A2",
    "B",
    "B1",
    "BE",
    "C",
    "C1",
    "CE",
    "D",
    "D1",
    "DE",
] as const;

type FormData = {
    firstName: string;
    lastName: string;
    dateOfBirth: string;
    nationality: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    postalCode: string;
    country: string;
    category: (typeof CATEGORIES)[number];
    hasPreviousLicense: boolean;
    previousLicenseCountry?: string;
    proofOfIdentityUrl: string;
    proofOfAddressUrl: string;
    photoUrl: string;
};

const STEPS = [
    { id: 1, icon: User, labelKey: "sections.personal" },
    { id: 2, icon: MapPin, labelKey: "sections.contact" },
    { id: 3, icon: Car, labelKey: "sections.licence" },
    { id: 4, icon: FileText, labelKey: "sections.additional" },
] as const;

function FileUpload({
    label,
    uploadedLabel,
    sizeHint,
    onUploaded,
    disabled,
}: {
    label: string;
    uploadedLabel: string;
    sizeHint: string;
    onUploaded: (url: string) => void;
    disabled?: boolean;
}) {
    const [uploading, setUploading] = useState(false);
    const [uploaded, setUploaded] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    const handleFile = async (file: File) => {
        setUploading(true);
        try {
            const fd = new FormData();
            fd.append("file", file);
            const res = await fetch("/api/upload", {
                method: "POST",
                body: fd,
            });
            if (!res.ok) {
                const e = await res.json();
                throw new Error(e.error);
            }
            const { url } = await res.json();
            onUploaded(url);
            setUploaded(true);
        } catch (err: any) {
            toast.error(err.message ?? "Upload failed");
        } finally {
            setUploading(false);
        }
    };

    return (
        <button
            type="button"
            disabled={disabled || uploading}
            onClick={() => inputRef.current?.click()}
            className={cn(
                "w-full border-2 border-dashed rounded-xl p-6 text-center transition-all",
                uploaded
                    ? "border-xdl-cyan/60 bg-xdl-cyan/5"
                    : "border-xdl-cyan/20 bg-xdl-deeper hover:border-xdl-cyan/40 hover:bg-xdl-cyan/5",
                (disabled || uploading) && "opacity-50 cursor-not-allowed",
            )}
        >
            <input
                ref={inputRef}
                type="file"
                accept=".jpg,.jpeg,.png,.webp,.pdf"
                className="hidden"
                onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handleFile(f);
                }}
            />
            {uploading ? (
                <Loader2 className="w-6 h-6 text-xdl-cyan mx-auto animate-spin" />
            ) : uploaded ? (
                <CheckCircle className="w-6 h-6 text-xdl-cyan mx-auto" />
            ) : (
                <Upload className="w-6 h-6 text-xdl-text/30 mx-auto" />
            )}
            <p
                className={cn(
                    "text-xs mt-2",
                    uploaded ? "text-xdl-cyan" : "text-xdl-text/40",
                )}
            >
                <span>{uploaded ? uploadedLabel : label}</span>
            </p>
            <p className="text-[10px] text-xdl-text/25 mt-1">{sizeHint}</p>
        </button>
    );
}

export default function ApplyPage() {
    const t = useTranslations("apply");
    const locale = useLocale();
    const { data: session } = authClient.useSession();

    const schema = useMemo(
        () =>
            z.object({
                firstName: z.string().min(1, t("validation.required")),
                lastName: z.string().min(1, t("validation.required")),
                dateOfBirth: z
                    .string()
                    .regex(/^\d{2}\/\d{2}\/\d{4}$/, t("validation.required")),
                nationality: z.string().min(1, t("validation.required")),
                email: z.email({ error: t("validation.invalidEmail") }),
                phone: z.string().min(5, t("validation.invalidPhone")),
                address: z.string().min(1, t("validation.required")),
                city: z.string().min(1, t("validation.required")),
                postalCode: z.string().min(1, t("validation.required")),
                country: z.string().min(1, t("validation.required")),
                category: z.enum(CATEGORIES, {
                    error: t("validation.required"),
                }),
                hasPreviousLicense: z.boolean(),
                previousLicenseCountry: z.string().optional(),
                proofOfIdentityUrl: z
                    .string()
                    .min(1, t("validation.uploadRequired")),
                proofOfAddressUrl: z
                    .string()
                    .min(1, t("validation.uploadRequired")),
                photoUrl: z.string().min(1, t("validation.uploadRequired")),
            }),
        [t],
    );

    const [step, setStep] = useState(1);
    const [submitting, setSubmitting] = useState(false);
    const [done, setDone] = useState(false);

    const {
        register,
        handleSubmit,
        setValue,
        watch,
        trigger,
        formState: { errors },
    } = useForm<FormData>({
        resolver: zodResolver(schema),
        defaultValues: {
            hasPreviousLicense: false,
            proofOfIdentityUrl: "",
            proofOfAddressUrl: "",
            photoUrl: "",
        },
    });

    const hasPrevious = watch("hasPreviousLicense");

    const STEP_FIELDS: Record<number, Array<keyof FormData>> = {
        1: ["firstName", "lastName", "dateOfBirth", "nationality", "email"],
        2: ["phone", "address", "city", "postalCode", "country"],
        3: ["category"],
        4: ["proofOfIdentityUrl", "proofOfAddressUrl", "photoUrl"],
    };

    const nextStep = async () => {
        const valid = await trigger(STEP_FIELDS[step]);
        if (valid) setStep((s) => Math.min(s + 1, 4));
    };
    const prevStep = () => setStep((s) => Math.max(s - 1, 1));

    const onSubmit = async (data: FormData) => {
        if (!session) return;
        setSubmitting(true);
        try {
            const res = await fetch("/api/license-request", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...data, locale }),
            });
            if (!res.ok) {
                const e = await res.json();
                const fieldErrors = e.details?.fieldErrors as
                    | Record<string, string[]>
                    | undefined;
                const firstFieldError =
                    fieldErrors && Object.values(fieldErrors)[0]?.[0];
                throw new Error(
                    firstFieldError ?? e.error ?? "Submission failed",
                );
            }
            setDone(true);
        } catch (err: any) {
            toast.error(err.message ?? "Submission failed. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    if (done) {
        return (
            <div className="min-h-screen bg-xdl-dark flex items-center justify-center px-4">
                <div className="max-w-md w-full text-center space-y-6">
                    <div className="w-20 h-20 rounded-full bg-xdl-cyan/10 border border-xdl-cyan/30 flex items-center justify-center mx-auto">
                        <CheckCircle className="w-10 h-10 text-xdl-cyan" />
                    </div>
                    <div className="space-y-2">
                        <h1 className="text-2xl font-bold text-xdl-text">
                            {t("success.title")}
                        </h1>
                        <p className="text-xdl-text/55 text-sm leading-relaxed">
                            {t("success.message")}
                        </p>
                    </div>
                    <Link href="/dashboard">
                        <Button className="bg-linear-to-r from-xdl-cyan to-xdl-violet text-black font-bold hover:opacity-90">
                            {t("nav.backToDashboard")}
                        </Button>
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-xdl-dark px-4 py-12">
            <div className="max-w-2xl mx-auto">
                {/* Header */}
                <div className="flex items-center gap-3 mb-8">
                    <Link
                        href="/dashboard"
                        className="text-xdl-text/40 hover:text-xdl-text/70 transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <Image
                        src="/logo.jpg"
                        alt="Express Driving Licence"
                        width={28}
                        height={28}
                        className="object-cover"
                    />
                    <div>
                        <h1 className="text-lg font-bold text-xdl-text leading-tight">
                            {t("title")}
                        </h1>
                        <p className="text-xs text-xdl-text/40">
                            {t("subtitle")}
                        </p>
                    </div>
                </div>

                {/* Step indicator */}
                <div className="flex items-center gap-2 mb-8">
                    {STEPS.map((s, i) => {
                        const Icon = s.icon;
                        const active = step === s.id;
                        const done = step > s.id;
                        return (
                            <div
                                key={s.id}
                                className="flex items-center gap-2 flex-1"
                            >
                                <div
                                    className={cn(
                                        "w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all",
                                        done &&
                                            "bg-xdl-cyan/20 border-xdl-cyan text-xdl-cyan",
                                        active &&
                                            "bg-xdl-cyan border-xdl-cyan text-black",
                                        !done &&
                                            !active &&
                                            "border-xdl-cyan/20 text-xdl-text/30",
                                    )}
                                >
                                    {done ? (
                                        <CheckCircle className="w-4 h-4" />
                                    ) : (
                                        <Icon className="w-3.5 h-3.5" />
                                    )}
                                </div>
                                {i < STEPS.length - 1 && (
                                    <div
                                        className={cn(
                                            "h-px flex-1 transition-all",
                                            done
                                                ? "bg-xdl-cyan/40"
                                                : "bg-xdl-cyan/10",
                                        )}
                                    />
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* Form card */}
                <form onSubmit={handleSubmit(onSubmit, () => toast.error(t("validation.required")))}>
                    <div className="bg-xdl-card/60 backdrop-blur-xl border border-xdl-cyan/15 rounded-2xl p-8 shadow-2xl shadow-black/40">
                        {/* Step 1 — Personal */}
                        {step === 1 && (
                            <div className="space-y-5">
                                <h2 className="text-lg font-semibold text-xdl-text">
                                    {t("sections.personal")}
                                </h2>
                                <div className="grid grid-cols-2 gap-4">
                                    <Field
                                        label={t("fields.firstName")}
                                        error={errors.firstName?.message}
                                    >
                                        <Input
                                            {...register("firstName")}
                                            className={inputCn}
                                        />
                                    </Field>
                                    <Field
                                        label={t("fields.lastName")}
                                        error={errors.lastName?.message}
                                    >
                                        <Input
                                            {...register("lastName")}
                                            className={inputCn}
                                        />
                                    </Field>
                                </div>
                                <Field
                                    label={t("fields.dateOfBirth")}
                                    error={errors.dateOfBirth?.message}
                                >
                                    <Input
                                        type="text"
                                        placeholder={t(
                                            "fields.dateOfBirthPlaceholder",
                                        )}
                                        {...register("dateOfBirth")}
                                        className={inputCn}
                                    />
                                </Field>
                                <Field
                                    label={t("fields.nationality")}
                                    error={errors.nationality?.message}
                                >
                                    <Input
                                        {...register("nationality")}
                                        className={inputCn}
                                    />
                                </Field>
                                <Field
                                    label={t("fields.email")}
                                    error={errors.email?.message}
                                >
                                    <Input
                                        type="email"
                                        {...register("email")}
                                        className={inputCn}
                                    />
                                </Field>
                            </div>
                        )}

                        {/* Step 2 — Contact & Address */}
                        {step === 2 && (
                            <div className="space-y-5">
                                <h2 className="text-lg font-semibold text-xdl-text">
                                    {t("sections.contact")}
                                </h2>
                                <Field
                                    label={t("fields.phone")}
                                    error={errors.phone?.message}
                                >
                                    <Input
                                        type="tel"
                                        placeholder={t(
                                            "fields.phonePlaceholder",
                                        )}
                                        {...register("phone")}
                                        className={inputCn}
                                    />
                                </Field>
                                <Field
                                    label={t("fields.address")}
                                    error={errors.address?.message}
                                >
                                    <Input
                                        {...register("address")}
                                        className={inputCn}
                                    />
                                </Field>
                                <div className="grid grid-cols-2 gap-4">
                                    <Field
                                        label={t("fields.city")}
                                        error={errors.city?.message}
                                    >
                                        <Input
                                            {...register("city")}
                                            className={inputCn}
                                        />
                                    </Field>
                                    <Field
                                        label={t("fields.postalCode")}
                                        error={errors.postalCode?.message}
                                    >
                                        <Input
                                            {...register("postalCode")}
                                            className={inputCn}
                                        />
                                    </Field>
                                </div>
                                <Field
                                    label={t("fields.currentCountry")}
                                    error={errors.country?.message}
                                >
                                    <Input
                                        {...register("country")}
                                        className={inputCn}
                                    />
                                </Field>
                            </div>
                        )}

                        {/* Step 3 — Licence info */}
                        {step === 3 && (
                            <div className="space-y-5">
                                <h2 className="text-lg font-semibold text-xdl-text">
                                    {t("sections.licence")}
                                </h2>
                                <Field
                                    label={t("fields.licenceCategory")}
                                    error={errors.category?.message}
                                >
                                    <Select
                                        onValueChange={(v) =>
                                            setValue("category", v as any)
                                        }
                                    >
                                        <SelectTrigger className={inputCn}>
                                            <SelectValue
                                                placeholder={t(
                                                    "fields.licenceCategoryPlaceholder",
                                                )}
                                            />
                                        </SelectTrigger>
                                        <SelectContent className="bg-xdl-card border-xdl-cyan/20">
                                            {CATEGORIES.map((cat) => (
                                                <SelectItem
                                                    key={cat}
                                                    value={cat}
                                                    className="text-xdl-text focus:bg-xdl-cyan/10 focus:text-xdl-cyan"
                                                >
                                                    {t(`categories.${cat}`)}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </Field>
                                <Field
                                    label={t("fields.canDrive")}
                                    error={undefined}
                                >
                                    <div className="flex gap-3">
                                        {([true, false] as const).map((val) => (
                                            <button
                                                key={String(val)}
                                                type="button"
                                                onClick={() =>
                                                    setValue(
                                                        "hasPreviousLicense",
                                                        val,
                                                    )
                                                }
                                                className={cn(
                                                    "flex-1 py-3 rounded-xl border text-sm font-medium transition-all",
                                                    hasPrevious === val
                                                        ? "border-xdl-cyan bg-xdl-cyan/10 text-xdl-cyan"
                                                        : "border-xdl-cyan/20 text-xdl-text/50 hover:border-xdl-cyan/40",
                                                )}
                                            >
                                                <span>
                                                    {val
                                                        ? t("fields.canDriveYes")
                                                        : t("fields.canDriveNo")}
                                                </span>
                                            </button>
                                        ))}
                                    </div>
                                </Field>
                                {hasPrevious && (
                                    <Field
                                        label={t("fields.originCountry")}
                                        error={
                                            errors.previousLicenseCountry
                                                ?.message
                                        }
                                    >
                                        <Input
                                            {...register(
                                                "previousLicenseCountry",
                                            )}
                                            placeholder={t(
                                                "fields.previousLicensePlaceholder",
                                            )}
                                            className={inputCn}
                                        />
                                    </Field>
                                )}
                            </div>
                        )}

                        {/* Step 4 — Documents */}
                        {step === 4 && (
                            <div className="space-y-5">
                                <h2 className="text-lg font-semibold text-xdl-text">
                                    {t("sections.documents")}
                                </h2>
                                <p className="text-sm text-xdl-text/45">
                                    {t("fields.documentsIntro")}
                                </p>
                                <div className="grid gap-4">
                                    <div className="space-y-1.5">
                                        <Label className="text-xdl-text/70 text-sm">
                                            {t("fields.proofOfIdentity")}{" "}
                                            <span className="text-xdl-text/30">
                                                (
                                                {t(
                                                    "fields.proofOfIdentityHint",
                                                )}
                                                )
                                            </span>
                                        </Label>
                                        <FileUpload
                                            label={t("fields.uploadClick")}
                                            uploadedLabel={t("fields.uploaded")}
                                            sizeHint={t("fields.uploadHint")}
                                            onUploaded={(url) =>
                                                setValue(
                                                    "proofOfIdentityUrl",
                                                    url,
                                                )
                                            }
                                        />
                                        {errors.proofOfIdentityUrl && (
                                            <p className="text-red-400 text-xs">
                                                {
                                                    errors.proofOfIdentityUrl
                                                        .message
                                                }
                                            </p>
                                        )}
                                    </div>
                                    <div className="space-y-1.5">
                                        <Label className="text-xdl-text/70 text-sm">
                                            {t("fields.proofOfAddress")}{" "}
                                            <span className="text-xdl-text/30">
                                                (
                                                {t("fields.proofOfAddressHint")}
                                                )
                                            </span>
                                        </Label>
                                        <FileUpload
                                            label={t("fields.uploadClick")}
                                            uploadedLabel={t("fields.uploaded")}
                                            sizeHint={t("fields.uploadHint")}
                                            onUploaded={(url) =>
                                                setValue(
                                                    "proofOfAddressUrl",
                                                    url,
                                                )
                                            }
                                        />
                                        {errors.proofOfAddressUrl && (
                                            <p className="text-red-400 text-xs">
                                                {
                                                    errors.proofOfAddressUrl
                                                        .message
                                                }
                                            </p>
                                        )}
                                    </div>
                                    <div className="space-y-1.5">
                                        <Label className="text-xdl-text/70 text-sm">
                                            {t("fields.photo")}{" "}
                                            <span className="text-xdl-text/30">
                                                ({t("fields.photoHint")})
                                            </span>
                                        </Label>
                                        <FileUpload
                                            label={t("fields.uploadClick")}
                                            uploadedLabel={t("fields.uploaded")}
                                            sizeHint={t("fields.uploadHint")}
                                            onUploaded={(url) =>
                                                setValue("photoUrl", url)
                                            }
                                        />
                                        {errors.photoUrl && (
                                            <p className="text-red-400 text-xs">
                                                {errors.photoUrl.message}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Navigation */}
                    <div className="flex gap-3 mt-6">
                        {step > 1 && (
                            <Button
                                type="button"
                                variant="outline"
                                onClick={prevStep}
                                className="border-xdl-cyan/30 text-xdl-text/70 hover:border-xdl-cyan/60 hover:bg-xdl-cyan/5"
                            >
                                <ArrowLeft className="w-4 h-4 mr-2" />
                                {t("nav.back")}
                            </Button>
                        )}
                        <div className="flex-1" />
                        {step < 4 ? (
                            <Button
                                type="button"
                                onClick={nextStep}
                                className="bg-linear-to-r from-xdl-cyan to-xdl-violet text-black font-bold hover:opacity-90"
                            >
                                <span>{t("nav.next")}</span>
                                <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                        ) : (
                            <Button
                                type="submit"
                                disabled={submitting}
                                className="bg-linear-to-r from-xdl-cyan to-xdl-violet text-black font-bold hover:opacity-90"
                            >
                                {submitting ? (
                                    <>
                                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                        <span>{t("submitting")}</span>
                                    </>
                                ) : (
                                    <span>{t("submit")}</span>
                                )}
                            </Button>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
}

function Field({
    label,
    error,
    children,
}: {
    label: string;
    error?: string;
    children: React.ReactNode;
}) {
    return (
        <div className="space-y-1.5">
            <Label className="text-xdl-text/70 text-sm">{label}</Label>
            {children}
            {error && <p className="text-red-400 text-xs">{error}</p>}
        </div>
    );
}

const inputCn =
    "bg-xdl-deeper border-xdl-cyan/20 text-xdl-text placeholder:text-xdl-text/25 focus-visible:ring-xdl-cyan/40 focus-visible:border-xdl-cyan/50";
