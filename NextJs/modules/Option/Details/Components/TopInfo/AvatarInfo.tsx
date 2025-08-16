import { toPersianDate } from 'helpers/utils/date';
import { mergeClass } from 'helpers/utils/string';
import { UserNoteType } from 'modules/MyNotes/Model';
import CustomImage from 'modules/Shared/Components/CustomImage';
import InstrumentState from 'modules/Shared/Components/InstrumentState';
import UserNoteReview from 'modules/Shared/Components/UserNoteReview';
import { TStatus } from 'modules/Shared/Models';
import styles from 'public/styles/app/option/details/avatar-Info.module.scss';
import { Dispatch, SetStateAction } from 'react';
import { useTranslation } from 'react-i18next';
import { Col, Row } from 'react-kod';
interface IProps {
  data: {
    name: string | undefined;
    imgUrl: string | undefined;
    alt: string | undefined;
    status: TStatus | undefined;
    id: string | undefined;
    companyName: string | undefined;
    marketName: string | undefined;
    updateTime: string | undefined;
    type: string | undefined;
  };
  userNote: UserNoteType;
  setUserNote: Dispatch<SetStateAction<UserNoteType>>;
}

const AvatarInfo = ({ data, userNote, setUserNote }: IProps) => {
  const { t } = useTranslation();
  return (
    <Row className={styles.wrapper}>
      <Col className="xs-24 sm-24">
        <Row gutter={10}>
          <Col className={styles.logo}>
            <CustomImage
              avatar
              size="medium"
              avatarCharacter={data?.name ?? ''}
              src={data?.imgUrl ?? null}
              width={38}
              height={38}
              alt={data.alt!}
              loading="eager"
              priority
            />
          </Col>
          <Col className={styles.info}>
            <h1 className={styles.header}>{data?.name}</h1>
            <span className={styles.divider}>|</span>
            <span className={styles.header}>{data?.type}</span>

            <InstrumentState data={data?.status} />{' '}
            <UserNoteReview
              userNote={userNote}
              setUserNote={setUserNote}
              id={data?.id as string}
              title={data?.name as string}
            />
          </Col>
        </Row>
      </Col>
      <Col className={mergeClass(styles.companyName, 'xs-24 sm-24')}>
        <div className={styles.bottomNameInfo}>
          <span data-e2e-id="companyName">{data?.companyName}</span>
          <span className={styles.divider}>|</span>
          <span data-e2e-id="marketName">{data?.marketName ?? '-'}</span>
          {data?.updateTime && (
            <>
              <span className={styles.divider}>|</span>
              <span className={styles.textWrapper}>
                <span className={styles.updateDate}>{t('updateDate')}</span>{' '}
                <span data-e2e-id="dateTime">
                  <span>
                    ”
                    {toPersianDate(data?.updateTime!, {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                  {` | `}<span>{toPersianDate(data?.updateTime!)}</span>
                </span>
              </span>
            </>
          )}
        </div>
      </Col>
    </Row>
  );
};

export default AvatarInfo;
