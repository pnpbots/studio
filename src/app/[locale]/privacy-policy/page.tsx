import { privacyPolicy } from "@/lib/legal";

export default function PrivacyPolicyPage() {
    return (
        <div className="container mx-auto px-4 py-12">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl font-headline mb-8">
                    Privacy Policy
                </h1>
                <div className="prose dark:prose-invert max-w-none">
                     <pre className="whitespace-pre-wrap font-body text-sm">
                        {privacyPolicy}
                    </pre>
                </div>
            </div>
        </div>
    );
}
