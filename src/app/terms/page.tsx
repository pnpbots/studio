import { termsOfService } from "@/lib/legal";

export default function TermsPage() {
    return (
        <div className="container mx-auto px-4 py-12">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl font-headline mb-8">
                    Terms of Service
                </h1>
                <div className="prose dark:prose-invert max-w-none">
                    <pre className="whitespace-pre-wrap font-body text-sm">
                        {termsOfService}
                    </pre>
                </div>
            </div>
        </div>
    );
}
