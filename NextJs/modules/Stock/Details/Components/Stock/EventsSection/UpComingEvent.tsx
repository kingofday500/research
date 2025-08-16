import { toPersianDate } from 'helpers/utils/date';
import { mergeClass } from 'helpers/utils/string';
import CustomImage from 'modules/Shared/Components/CustomImage';
import CustomLink from 'modules/Shared/Components/CustomLink';
import EmptyList from 'modules/Shared/Components/EmptyList';
import Calendar2Icon from 'modules/Shared/Components/Icons/Calendar2Icon';
import ClockIcon from 'modules/Shared/Components/Icons/ClockIcon';
import TextIcon from 'modules/Shared/Components/Icons/TextIcon';
import { TUpComingEvent } from 'modules/Stock/Details/Models';
import styles from 'public/styles/app/shared/upcoming-events.module.scss';
import { useTranslation } from 'react-i18next';


const UpComingEvent = ({ data }: { data: TUpComingEvent | undefined }) => {
  const { t } = useTranslation();
  return (
    <div className={styles.wrapper}>
      {data ? (
        <>
          {' '}
          <div className={mergeClass(styles.img, 'only-desktop')}>
            <CustomImage
              src="/img/upcoming-events.png"
              width={158}
              height={80}
              alt="upcoming-events"
            />
          </div>
          <div className={styles.content_wrapper}>
            <div className={styles.date}>
              <span>
                <Calendar2Icon />
                {toPersianDate(data?.sessionTime!)}
              </span>
              <span>|</span>
              <span>
                <ClockIcon />{' '}
                {toPersianDate(data?.sessionTime!, {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
            </div>
            <div className={styles.link_wrapper}>
              <TextIcon />
              <CustomLink
                href={data?.url ?? '#'}
                target={'_self'}
                className={styles.link}
              >
                {data?.title}
              </CustomLink>
            </div>
          </div>
        </>
      ) : (
        <div className={styles.nostate}>
          {' '}
          <EmptyList
            text={t('NoUpComingEvent')}
            icon={
              <svg
                width="102"
                height="58"
                viewBox="0 0 102 58"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M57.4017 1C67.9972 1 76.666 10.8563 76.666 22.9005V34.8803H62.602H39.514H28.5364H0.986328V22.9005C0.986328 10.8544 9.65514 1 20.2507 1C30.7156 1 46.9367 1 57.4027 1H57.4017Z"
                  stroke="#E0E3EB"
                  strokeMiterlimit="2.61313"
                />
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M20.2497 1C9.65414 1 0.985352 10.8544 0.985352 22.9005V34.8803H39.513V22.9005C39.513 10.8544 30.8442 1 20.2487 1H20.2497Z"
                  fill="#E0E3EB"
                  stroke="#E0E3EB"
                  strokeMiterlimit="2.61313"
                />
                <path
                  d="M54.4928 34.8804H30.7156V57.4144H54.4928V34.8804Z"
                  stroke="#E0E3EB"
                  strokeMiterlimit="2.61313"
                />
                <path
                  d="M64.9539 16.5175H101.014"
                  stroke="#E0E3EB"
                  stroke-miterlimit="2.61313"
                />
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M88.5845 16.5175H97.9915V32.9796L92.9649 27.9539L88.5845 32.3344V16.5175Z"
                  fill="#E0E3EB"
                />
                <path
                  d="M93.5197 26.1472C95.1023 26.1472 96.3853 24.8643 96.3853 23.2816C96.3853 21.699 95.1023 20.416 93.5197 20.416C91.937 20.416 90.6541 21.699 90.6541 23.2816C90.6541 24.8643 91.937 26.1472 93.5197 26.1472Z"
                  fill="#FEFEFE"
                />
                <path
                  d="M95.0611 23.2812L93.5208 21.7408L91.9804 23.2812L93.5208 24.8215L95.0611 23.2812Z"
                  fill="#E0E3EB"
                />
              </svg>
            }
          />
        </div>
      )}
    </div>
  );
};

export default UpComingEvent;
