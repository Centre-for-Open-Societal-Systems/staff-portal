'use client';

import { createContext, useContext, ReactNode } from 'react';
import type { Brand } from '@/shared/config/brand';

const BrandContext = createContext<Brand | null>(null);

// The layout reads the brand from the server's environment and passes it down,
// so client components get the deployment's values, not build-time ones.
export function BrandProvider({ brand, children }: { brand: Brand; children: ReactNode }) {
    return <BrandContext.Provider value={brand}>{children}</BrandContext.Provider>;
}

export function useBrand(): Brand {
    const brand = useContext(BrandContext);
    if (!brand) {
        throw new Error('useBrand must be used inside BrandProvider');
    }
    return brand;
}
