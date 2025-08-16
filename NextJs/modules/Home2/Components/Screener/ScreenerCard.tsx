import CustomLink from 'modules/Shared/Components/CustomLink';
import ShortArrowLeft from 'modules/Shared/Components/Icons/ShortArrowLeft';
import styles from 'public/styles/app/home2/screener.module.scss';
import { ReactNode } from 'react';

export interface IScreenerCardData {
    icon: ReactNode,
    title: string,
    description: string,
    textLink: string;
    href: string;
}
interface Props {
    data: IScreenerCardData
}


const ScreenerCard = ({ data }: Props) => {
    return (
        <div className={styles.screenerCard}>
            {data.icon}
            <div className={styles.content}>
                <h5 className={styles.title}>
                    {data.title}
                </h5>
                <p>
                    {data.description}
                </p>
            </div>
            <div className={styles.link}>
                <ShortArrowLeft color='var(--blue)' size={16}/>
                <CustomLink href={data.href}>
                    {data.textLink}
                </CustomLink>
            </div>
        </div>
    )
}

export default ScreenerCard