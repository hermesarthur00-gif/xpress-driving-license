import { Spinner } from "@/components/ui/spinner";

export default function Loading() {
    return (
        <div className="min-h-screen bg-xdl-dark flex items-center justify-center">
            <Spinner className="size-10 text-xdl-cyan" />
        </div>
    );
}
