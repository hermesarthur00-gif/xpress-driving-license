"use client";

import { useSignIn } from "@clerk/nextjs";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { toast } from "sonner";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import {
    InputOTP,
    InputOTPGroup,
    InputOTPSlot,
} from "@/components/ui/input-otp";

export default function SignInPage() {
    const { isLoaded, signIn, setActive } = useSignIn();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [code, setCode] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [verifying, setVerifying] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const router = useRouter();

    if (!isLoaded) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
            </div>
        );
    }

    // Connexion avec email et mot de passe + OTP obligatoire
    const handlePasswordSignIn = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!isLoaded) return;

        setIsLoading(true);

        try {
            // Étape 1: Vérifier email et mot de passe
            const result = await signIn.create({
                identifier: email,
                password,
            });

            // Étape 2: Préparer le second facteur (email code) - OBLIGATOIRE
            if (result.status === "needs_second_factor") {
                // Chercher le facteur email_code
                const emailCodeFactor = result.supportedSecondFactors?.find(
                    (factor) => factor.strategy === "email_code",
                );

                if (emailCodeFactor) {
                    await signIn.prepareSecondFactor({
                        strategy: "email_code",
                        emailAddressId: (emailCodeFactor as any).emailAddressId,
                    });

                    setVerifying(true);
                    toast.success(
                        "Code de vérification envoyé à votre email !",
                    );
                } else {
                    toast.error(
                        "L'authentification 2FA par email n'est pas configurée",
                    );
                }
            } else if (result.status === "complete") {
                // Si pas de 2FA configuré, connexion directe (ne devrait pas arriver)
                await setActive({ session: result.createdSessionId });
                toast.success("Connexion réussie !");
                router.push("/admin");
            } else {
                toast.error("Une erreur est survenue lors de la connexion");
            }
        } catch (err: any) {
            console.error("Erreur:", err);
            toast.error(
                err.errors?.[0]?.message || "Email ou mot de passe incorrect",
            );
        } finally {
            setIsLoading(false);
        }
    };

    // Connexion sans mot de passe (magic link)
    const handleEmailCodeSignIn = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!isLoaded) return;

        setIsLoading(true);

        try {
            const result = await signIn.create({
                identifier: email,
            });

            const emailCodeFactor = result.supportedFirstFactors?.find(
                (factor) => factor.strategy === "email_code",
            );

            if (emailCodeFactor) {
                await signIn.prepareFirstFactor({
                    strategy: "email_code",
                    emailAddressId: (emailCodeFactor as any).emailAddressId,
                });

                setVerifying(true);
                toast.success("Code de vérification envoyé à votre email !");
            } else {
                toast.error(
                    "L'authentification par code email n'est pas disponible",
                );
            }
        } catch (err: any) {
            console.error("Erreur:", err);
            toast.error(
                err.errors?.[0]?.message || "Erreur lors de l'envoi du code",
            );
        } finally {
            setIsLoading(false);
        }
    };

    // Vérification du code email (second facteur)
    const handleVerifyCode = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!isLoaded) return;

        setIsLoading(true);

        try {
            const result = await signIn.attemptSecondFactor({
                strategy: "email_code",
                code,
            });

            if (result.status === "complete") {
                await setActive({ session: result.createdSessionId });
                toast.success("Connexion réussie !");
                router.push("/admin");
            }
        } catch (err: any) {
            console.error("Erreur:", err);
            toast.error(
                err.errors?.[0]?.message || "Code de vérification invalide",
            );
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-zinc-50 via-white to-zinc-100 dark:from-zinc-950 dark:via-black dark:to-zinc-900 p-4">
            <Card className="w-full max-w-md shadow-2xl border-zinc-200 dark:border-zinc-800">
                <CardHeader className="space-y-1">
                    <CardTitle className="text-2xl font-bold tracking-tight">
                        {verifying ? "Vérification" : "Connexion"}
                    </CardTitle>
                    <CardDescription>
                        {verifying
                            ? "Entrez le code envoyé à votre email"
                            : "Connectez-vous avec votre email et mot de passe. Un code de vérification vous sera envoyé."}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {!verifying ? (
                        <div className="space-y-6">
                            {/* Formulaire avec mot de passe */}
                            <form
                                onSubmit={handlePasswordSignIn}
                                className="space-y-4"
                            >
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="votre@email.com"
                                        value={email}
                                        onChange={(e) =>
                                            setEmail(e.target.value)
                                        }
                                        required
                                        disabled={isLoading}
                                        className="transition-all"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="password">
                                        Mot de passe
                                    </Label>
                                    <div className="relative">
                                        <Input
                                            id="password"
                                            type={
                                                showPassword
                                                    ? "text"
                                                    : "password"
                                            }
                                            placeholder="••••••••"
                                            value={password}
                                            onChange={(e) =>
                                                setPassword(e.target.value)
                                            }
                                            required
                                            disabled={isLoading}
                                            className="transition-all pr-10"
                                        />
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setShowPassword(!showPassword)
                                            }
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200 transition-colors"
                                            tabIndex={-1}
                                        >
                                            {showPassword ? (
                                                <EyeOff className="h-4 w-4" />
                                            ) : (
                                                <Eye className="h-4 w-4" />
                                            )}
                                        </button>
                                    </div>
                                </div>
                                <Button
                                    type="submit"
                                    className="w-full"
                                    disabled={isLoading}
                                >
                                    {isLoading ? (
                                        <div className="flex items-center gap-2">
                                            <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                                            Connexion...
                                        </div>
                                    ) : (
                                        "Se connecter"
                                    )}
                                </Button>
                            </form>
                        </div>
                    ) : (
                        <form onSubmit={handleVerifyCode} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="code">
                                    Code de vérification
                                </Label>
                                <div className="flex justify-center">
                                    <InputOTP
                                        maxLength={6}
                                        value={code}
                                        onChange={(value) => setCode(value)}
                                        disabled={isLoading}
                                    >
                                        <InputOTPGroup>
                                            <InputOTPSlot index={0} />
                                            <InputOTPSlot index={1} />
                                            <InputOTPSlot index={2} />
                                            <InputOTPSlot index={3} />
                                            <InputOTPSlot index={4} />
                                            <InputOTPSlot index={5} />
                                        </InputOTPGroup>
                                    </InputOTP>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <Button
                                    type="button"
                                    variant="outline"
                                    className="flex-1"
                                    onClick={() => {
                                        setVerifying(false);
                                        setCode("");
                                    }}
                                    disabled={isLoading}
                                >
                                    Retour
                                </Button>
                                <Button
                                    type="submit"
                                    className="flex-1"
                                    disabled={isLoading}
                                >
                                    {isLoading ? (
                                        <div className="flex items-center gap-2">
                                            <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                                            Vérification...
                                        </div>
                                    ) : (
                                        "Vérifier"
                                    )}
                                </Button>
                            </div>
                        </form>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
