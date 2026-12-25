"use client";
import { useBrand } from '@/context/BrandContext';
import Image from "next/image";
import { useLocale, useTranslations } from 'next-intl';
import Link from 'next/link';

import { ProfileDropdown } from '@/components';

export default function Header() {
    const t = useTranslations();
    const brand = useBrand();
    const locale = useLocale();

    return (
        <header className="w-full bg-white flex items-center justify-between p-3 fixed top-0 left-0 right-0 z-20 h-17.5">
            <Link href={`/${locale}`} className="flex items-center gap-2">
                <Image
                    src={brand.logo}
                    alt={brand.name}
                    width={187}
                    height={40}
                    className="h-10 w-auto max-w-50 object-contain"
                    unoptimized
                />
                <div className="flex items-center gap-3">
                    <span className="text-[20px] text-black font-medium font-roboto">
                        {"Staff Portal"}
                    </span>
                </div>
            </Link>

            <div className="items-center gap-8">
                <ProfileDropdown />
            </div>
        </header>
    );
}
