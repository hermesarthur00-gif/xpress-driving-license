export default function ApplyLoading() {
    return (
        <div className="min-h-screen bg-xdl-dark px-4 py-12">
            <div className="max-w-2xl mx-auto animate-pulse">
                {/* Header skeleton */}
                <div className="flex items-center gap-3 mb-8">
                    <div className="w-5 h-5 rounded bg-xdl-cyan/10" />
                    <div className="w-8 h-8 rounded-lg bg-xdl-cyan/10" />
                    <div className="space-y-1.5">
                        <div className="h-4 w-48 rounded bg-xdl-cyan/10" />
                        <div className="h-3 w-32 rounded bg-xdl-cyan/5" />
                    </div>
                </div>

                {/* Step indicator skeleton */}
                <div className="flex items-center gap-2 mb-8">
                    {[1, 2, 3, 4].map((s, i) => (
                        <div key={s} className="flex items-center gap-2 flex-1">
                            <div className="w-8 h-8 rounded-full bg-xdl-cyan/10 shrink-0" />
                            {i < 3 && <div className="h-px flex-1 bg-xdl-cyan/10" />}
                        </div>
                    ))}
                </div>

                {/* Card skeleton */}
                <div className="bg-xdl-card/60 border border-xdl-cyan/15 rounded-2xl p-8">
                    <div className="h-5 w-40 rounded bg-xdl-cyan/10 mb-6" />
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <div className="h-3 w-20 rounded bg-xdl-cyan/10" />
                                <div className="h-10 rounded-lg bg-xdl-cyan/5" />
                            </div>
                            <div className="space-y-2">
                                <div className="h-3 w-20 rounded bg-xdl-cyan/10" />
                                <div className="h-10 rounded-lg bg-xdl-cyan/5" />
                            </div>
                        </div>
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="space-y-2">
                                <div className="h-3 w-28 rounded bg-xdl-cyan/10" />
                                <div className="h-10 rounded-lg bg-xdl-cyan/5" />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Button skeleton */}
                <div className="flex justify-end mt-6">
                    <div className="h-10 w-28 rounded-lg bg-xdl-cyan/10" />
                </div>
            </div>
        </div>
    );
}
