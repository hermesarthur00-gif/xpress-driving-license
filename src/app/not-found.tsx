import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
    return (
        <div className="min-h-screen bg-xdl-dark flex items-center justify-center px-4">
            <div className="text-center space-y-8 max-w-md">
                <p className="text-[9rem] leading-none font-bold bg-linear-to-r from-xdl-cyan via-xdl-violet to-xdl-cyan bg-clip-text text-transparent xdl-gradient-animated select-none">
                    404
                </p>
                <div className="space-y-3">
                    <h1 className="text-2xl font-bold text-xdl-text">Page Not Found</h1>
                    <p className="text-xdl-text/50 text-sm leading-relaxed">
                        The page you are looking for does not exist or has been moved.
                    </p>
                </div>
                <Link href="/">
                    <Button className="bg-linear-to-r from-xdl-cyan to-xdl-violet text-black font-bold hover:opacity-90 transition-all">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Home
                    </Button>
                </Link>
            </div>
        </div>
    );
}
