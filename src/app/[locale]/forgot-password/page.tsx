"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Eye, EyeOff, Mail, KeyRound } from "lucide-react";
import Image from "next/image";
import { toast } from "@/lib/safe-toast";
import { cn } from "@/lib/utils";

type Step = "email" | "otp" | "password";

export default function ForgotPasswordPage() {
    const t = useTranslations("auth");
    const router = useRouter();

    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [step, setStep] = useState<Step>("email");
    const [isLoading, setIsLoading] = useState(false);

    const handleSendOtp = async (e: { preventDefault(): void }) => {
        e.preventDefault();
        setIsLoading(true);
        const { error } = await authClient.emailOtp.sendVerificationOtp({
            email,
            type: "forget-password",
        });
        setIsLoading(false);
        if (error) {
            toast.error(error.message ?? "Failed to send code");
        } else {
            setStep("otp");
        }
    };

    const handleVerifyOtp = (e: { preventDefault(): void }) => {
        e.preventDefault();
        if (otp.length < 6) return;
        setStep("password");
    };

    const handleResetPassword = async (e: { preventDefault(): void }) => {
        e.preventDefault();
        setIsLoading(true);
        const { error } = await authClient.emailOtp.resetPassword({
            email,
            otp,
            password: newPassword,
        });
        setIsLoading(false);
        if (error) {
            toast.error(error.message ?? "Password reset failed");
        } else {
            toast.success("Password reset successfully");
            router.push("/sign-in");
        }
    };

    return (
        <div className="min-h-screen bg-xdl-dark flex items-center justify-center px-4 py-12 relative overflow-hidden">
            <div className="absolute top-1/4 -left-32 w-96 h-96 bg-xdl-violet/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 -right-32 w-96 h-96 bg-xdl-cyan/8 rounded-full blur-[120px] pointer-events-none" />

            <div className="w-full max-w-md relative z-10">
                <Link href="/" className="flex items-center justify-center gap-2 mb-8 w-fit mx-auto">
                    <Image src="/logo.jpg" alt="Express Driving Licence" width={36} height={36} className="rounded-xl object-cover" />
                    <span className="font-bold text-base bg-linear-to-r from-xdl-cyan to-xdl-violet bg-clip-text text-transparent">
                        Express Driving Licence
                    </span>
                </Link>

                <div className="bg-xdl-card/60 backdrop-blur-xl border border-xdl-cyan/15 rounded-2xl p-8 shadow-2xl shadow-black/40">
                    {step === "email" && (
                        <>
                            <div className="mb-6">
                                <div className="w-12 h-12 rounded-xl bg-xdl-cyan/10 border border-xdl-cyan/30 flex items-center justify-center mb-4">
                                    <Mail className="w-5 h-5 text-xdl-cyan" />
                                </div>
                                <h1 className="text-2xl font-bold text-xdl-text">{t("forgotPasswordTitle")}</h1>
                                <p className="text-sm text-xdl-text/50 mt-1">{t("forgotPasswordSubtitle")}</p>
                            </div>
                            <form onSubmit={handleSendOtp} className="space-y-4">
                                <div className="space-y-1.5">
                                    <Label htmlFor="email" className="text-xdl-text/70 text-sm">{t("email")}</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                        disabled={isLoading}
                                        className="bg-xdl-deeper border-xdl-cyan/20 text-xdl-text placeholder:text-xdl-text/25 focus-visible:ring-xdl-cyan/40 focus-visible:border-xdl-cyan/50"
                                    />
                                </div>
                                <Button
                                    type="submit"
                                    disabled={isLoading}
                                    className="w-full bg-linear-to-r from-xdl-cyan to-xdl-violet text-black font-bold hover:opacity-90 transition-opacity"
                                >
                                    {isLoading ? (
                                        <span className="w-4 h-4 rounded-full border-2 border-black border-t-transparent animate-spin" />
                                    ) : (
                                        <span>{t("forgotPasswordButton")}</span>
                                    )}
                                </Button>
                            </form>
                            <p className="text-center text-sm text-xdl-text/40 mt-6">
                                <Link href="/sign-in" className="text-xdl-cyan hover:text-xdl-cyan/80 transition-colors font-medium">
                                    {t("backToSignIn")}
                                </Link>
                            </p>
                        </>
                    )}

                    {step === "otp" && (
                        <>
                            <div className="mb-6">
                                <div className="w-12 h-12 rounded-xl bg-xdl-cyan/10 border border-xdl-cyan/30 flex items-center justify-center mb-4">
                                    <Mail className="w-5 h-5 text-xdl-cyan" />
                                </div>
                                <h1 className="text-2xl font-bold text-xdl-text">{t("verifyTitle")}</h1>
                                <p className="text-sm text-xdl-text/50 mt-1">{t("verifySubtitle", { email })}</p>
                            </div>
                            <form onSubmit={handleVerifyOtp} className="space-y-5">
                                <div className="space-y-2">
                                    <Label className="text-xdl-text/70 text-sm">{t("verifyCode")}</Label>
                                    <div className="flex justify-center">
                                        <InputOTP maxLength={6} value={otp} onChange={setOtp}>
                                            <InputOTPGroup>
                                                {[0, 1, 2, 3, 4, 5].map((i) => (
                                                    <InputOTPSlot
                                                        key={i}
                                                        index={i}
                                                        className={cn(
                                                            "border-xdl-cyan/20 bg-xdl-deeper text-xdl-text",
                                                            "data-[active=true]:border-xdl-cyan data-[active=true]:ring-xdl-cyan/20"
                                                        )}
                                                    />
                                                ))}
                                            </InputOTPGroup>
                                        </InputOTP>
                                    </div>
                                </div>
                                <Button
                                    type="submit"
                                    disabled={otp.length < 6}
                                    className="w-full bg-linear-to-r from-xdl-cyan to-xdl-violet text-black font-bold hover:opacity-90 transition-opacity"
                                >
                                    {t("verifyButton")}
                                </Button>
                                <button
                                    type="button"
                                    onClick={() => { setStep("email"); setOtp(""); }}
                                    className="w-full text-sm text-xdl-text/40 hover:text-xdl-text/70 transition-colors"
                                >
                                    {t("backToSignIn")}
                                </button>
                            </form>
                        </>
                    )}

                    {step === "password" && (
                        <>
                            <div className="mb-6">
                                <div className="w-12 h-12 rounded-xl bg-xdl-cyan/10 border border-xdl-cyan/30 flex items-center justify-center mb-4">
                                    <KeyRound className="w-5 h-5 text-xdl-cyan" />
                                </div>
                                <h1 className="text-2xl font-bold text-xdl-text">{t("resetCodeTitle")}</h1>
                                <p className="text-sm text-xdl-text/50 mt-1">{t("resetCodeSubtitle", { email })}</p>
                            </div>
                            <form onSubmit={handleResetPassword} className="space-y-4">
                                <div className="space-y-1.5">
                                    <Label htmlFor="newPassword" className="text-xdl-text/70 text-sm">{t("newPassword")}</Label>
                                    <div className="relative">
                                        <Input
                                            id="newPassword"
                                            type={showPassword ? "text" : "password"}
                                            value={newPassword}
                                            onChange={(e) => setNewPassword(e.target.value)}
                                            required
                                            minLength={8}
                                            disabled={isLoading}
                                            className="bg-xdl-deeper border-xdl-cyan/20 text-xdl-text placeholder:text-xdl-text/25 focus-visible:ring-xdl-cyan/40 focus-visible:border-xdl-cyan/50 pr-10"
                                        />
                                        <button
                                            type="button"
                                            tabIndex={-1}
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-xdl-text/30 hover:text-xdl-text/60 transition-colors"
                                        >
                                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                        </button>
                                    </div>
                                </div>
                                <Button
                                    type="submit"
                                    disabled={isLoading}
                                    className="w-full bg-linear-to-r from-xdl-cyan to-xdl-violet text-black font-bold hover:opacity-90 transition-opacity"
                                >
                                    {isLoading ? (
                                        <span className="w-4 h-4 rounded-full border-2 border-black border-t-transparent animate-spin" />
                                    ) : (
                                        <span>{t("resetButton")}</span>
                                    )}
                                </Button>
                            </form>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
