'use client';

import { useLanguage } from '@/lib/i18n';

export default function Footer() {
    const { t } = useLanguage();

    return (
        <footer className="py-8 px-6 bg-background">
            <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                <p>&copy; {new Date().getFullYear()} Nattaphonh Phitsavath</p>
                <p className="flex items-center gap-2">
                    <span className="text-alert">06/06</span>
                    {t.footer.builtWith}
                </p>
            </div>
        </footer>
    );
}
