"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Plus, ExternalLink, Copy, Trash2 } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface PaymentPage {
    id: string;
    title: string;
    amount: number;
    currency: string;
    createdAt: string;
    _count: {
        payments: number;
    };
}

export default function PaymentPagesListPage() {
    const [paymentPages, setPaymentPages] = useState<PaymentPage[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchPaymentPages();
    }, []);

    const fetchPaymentPages = async () => {
        try {
            const response = await fetch("/api/admin/payment-pages");
            const data = await response.json();
            setPaymentPages(data.paymentPages);
        } catch (error) {
            console.error("Erreur:", error);
            toast.error("Erreur lors du chargement des pages");
        } finally {
            setIsLoading(false);
        }
    };

    const copyLink = (id: string) => {
        const url = `${window.location.origin}/pay/${id}`;
        navigator.clipboard.writeText(url);
        toast.success("Lien copié !");
    };

    const handleDelete = async (id: string) => {
        try {
            const res = await fetch(`/api/admin/payment-pages/${id}`, {
                method: "DELETE",
            });

            if (!res.ok) throw new Error("Erreur suppression");

            setPaymentPages((prev) => prev.filter((page) => page.id !== id));
            toast.success("Page de paiement supprimée");
        } catch (error) {
            console.error("Erreur:", error);
            toast.error("Impossible de supprimer la page");
        }
    };

    if (isLoading) {
        return (
            <div className="flex h-full items-center justify-center p-8">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
            </div>
        );
    }

    return (
        <div className="p-8">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-3xl font-bold">Pages de paiement</h1>
                    <p className="text-zinc-600 dark:text-zinc-400">
                        Gérez vos liens de paiement
                    </p>
                </div>
                <Link href="/admin/payment-pages/create">
                    <Button>
                        <Plus className="h-4 w-4 mr-2" />
                        Nouvelle page
                    </Button>
                </Link>
            </div>

            <Card className="border-zinc-200 dark:border-zinc-800">
                <CardHeader>
                    <CardTitle>Toutes les pages</CardTitle>
                    <CardDescription>
                        {paymentPages.length} page(s) de paiement créée(s)
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {paymentPages.length === 0 ? (
                        <div className="text-center py-12">
                            <p className="text-zinc-500 dark:text-zinc-400 mb-4">
                                Aucune page de paiement créée
                            </p>
                            <Link href="/admin/payment-pages/create">
                                <Button>
                                    <Plus className="h-4 w-4 mr-2" />
                                    Créer votre première page
                                </Button>
                            </Link>
                        </div>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Titre</TableHead>
                                    <TableHead>Montant</TableHead>
                                    <TableHead>Paiements</TableHead>
                                    <TableHead>Date</TableHead>
                                    <TableHead className="text-right">
                                        Actions
                                    </TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {paymentPages.map((page) => (
                                    <TableRow key={page.id}>
                                        <TableCell className="font-medium">
                                            {page.title}
                                        </TableCell>
                                        <TableCell>
                                            {page.amount} {page.currency}
                                        </TableCell>
                                        <TableCell>
                                            {page._count.payments}
                                        </TableCell>
                                        <TableCell>
                                            {new Date(
                                                page.createdAt,
                                            ).toLocaleDateString("fr-FR")}
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex justify-end gap-2">
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={() =>
                                                        copyLink(page.id)
                                                    }
                                                >
                                                    <Copy className="h-4 w-4" />
                                                </Button>
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={() =>
                                                        window.open(
                                                            `/pay/${page.id}`,
                                                            "_blank",
                                                        )
                                                    }
                                                >
                                                    <ExternalLink className="h-4 w-4" />
                                                </Button>

                                                <AlertDialog>
                                                    <AlertDialogTrigger asChild>
                                                        <Button
                                                            variant="outline"
                                                            size="sm"
                                                            className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 border-red-200 dark:border-red-900/30"
                                                        >
                                                            <Trash2 className="h-4 w-4" />
                                                        </Button>
                                                    </AlertDialogTrigger>
                                                    <AlertDialogContent>
                                                        <AlertDialogHeader>
                                                            <AlertDialogTitle>
                                                                Êtes-vous sûr ?
                                                            </AlertDialogTitle>
                                                            <AlertDialogDescription>
                                                                Cette action est
                                                                irréversible.
                                                                Cela supprimera
                                                                définitivement
                                                                cette page de
                                                                paiement et
                                                                toutes les
                                                                transactions
                                                                associées.
                                                            </AlertDialogDescription>
                                                        </AlertDialogHeader>
                                                        <AlertDialogFooter>
                                                            <AlertDialogCancel>
                                                                Annuler
                                                            </AlertDialogCancel>
                                                            <AlertDialogAction
                                                                className="bg-red-500 hover:bg-red-600 focus-visible:ring-red-500"
                                                                onClick={() =>
                                                                    handleDelete(
                                                                        page.id,
                                                                    )
                                                                }
                                                            >
                                                                Supprimer
                                                            </AlertDialogAction>
                                                        </AlertDialogFooter>
                                                    </AlertDialogContent>
                                                </AlertDialog>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
