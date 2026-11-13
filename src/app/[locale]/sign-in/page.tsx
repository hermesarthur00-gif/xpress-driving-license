"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff, ArrowRight } from "lucide-react";
import Image from "next/image";
import { toast } from "@/lib/safe-toast";

export default function SignInPage() {
    const t = useTranslations("auth");
    const router = useRouter();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleSignIn = async (e: { preventDefault(): void }) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const { error } = await authClient.signIn.email({ email, password });
            if (error) {
                toast.error(error.message ?? "Sign in failed");
            } else {
                router.push("/dashboard");
            }
        } catch {
            toast.error("Connection error. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-xdl-dark flex items-center justify-center px-4 relative overflow-hidden">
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
                    <div className="mb-6">
                        <h1 className="text-2xl font-bold text-xdl-text">{t("signInTitle")}</h1>
                        <p className="text-sm text-xdl-text/50 mt-1">{t("signInSubtitle")}</p>
                    </div>

                    <form onSubmit={handleSignIn} className="space-y-4">
                        <div className="space-y-1.5">
                            <Label htmlFor="email" className="text-xdl-text/70 text-sm">
                                {t("email")}
                            </Label>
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

                        <div className="space-y-1.5">
                            <Label htmlFor="password" className="text-xdl-text/70 text-sm">
                                {t("password")}
                            </Label>
                            <div className="relative">
                                <Input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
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

                        <div className="flex justify-end">
                            <Link href="/forgot-password" className="text-xs text-xdl-text/40 hover:text-xdl-cyan transition-colors">
                                {t("forgotPasswordLink")}
                            </Link>
                        </div>

                        <Button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-linear-to-r from-xdl-cyan to-xdl-violet text-black font-bold hover:opacity-90 transition-opacity group mt-2"
                        >
                            {isLoading ? (
                                <span className="w-4 h-4 rounded-full border-2 border-black border-t-transparent animate-spin" />
                            ) : (
                                <span className="flex items-center gap-2">
                                    <span>{t("signInButton")}</span>
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                                </span>
                            )}
                        </Button>
                    </form>

                    <p className="text-center text-sm text-xdl-text/40 mt-6">
                        {t("noAccount")}{" "}
                        <Link href="/sign-up" className="text-xdl-cyan hover:text-xdl-cyan/80 transition-colors font-medium">
                            {t("signUpLink")}
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
