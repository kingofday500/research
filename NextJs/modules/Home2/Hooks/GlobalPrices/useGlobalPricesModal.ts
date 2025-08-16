import { useCallback, useEffect } from 'react';
import { TGlobalPricesItem } from '../../Models';

interface UseGlobalPricesModalProps {
    tabs: Array<{ tabKey: string; data: TGlobalPricesItem[] }>;
    addQueryParams: (params: { type: string; code: string }) => void;
    deleteQueryParams: (keys: string[]) => void;
}

export const useGlobalPricesModal = ({
    addQueryParams,
    deleteQueryParams,
}: UseGlobalPricesModalProps) => {

    const openModal = useCallback(
        (e: React.MouseEvent<HTMLDivElement>, data: TGlobalPricesItem, type: string) => {
            e.stopPropagation();
            addQueryParams({ type, code: data.code });
        },
        [addQueryParams]
    );

    const handleModalClose = useCallback(
        () => deleteQueryParams(['type', 'code', 'compareValue']),
        [deleteQueryParams]
    );

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') handleModalClose();
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [handleModalClose]);

    return {  openModal, handleModalClose };
};