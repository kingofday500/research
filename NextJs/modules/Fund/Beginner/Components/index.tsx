import routes, { navigateTo, navigateToFundScreener } from 'config/routes';
import { mergeClass } from 'helpers/utils/string';
import CustomLink from 'modules/Shared/Components/CustomLink';
import InfoTooltip from 'modules/Shared/Components/InfoTooltip';
import PageWrapper from 'modules/Shared/Components/PageWrapper';
import Title from 'modules/Shared/Components/Title';
import { TPreDefinedValue } from 'modules/Shared/Models/Screener';
import Image from 'next/image';
import { useRouter } from 'next/router';
import FundBeginnerImage from 'public/img/fund-beginner.png';
import styles from 'public/styles/app/fund/beginner.module.scss';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Breadcrumb, Button, Col, Row, Select } from 'react-kod';
import useRecordCounts from '../Hooks/useRecordCounts';
import BeginnerResponse from '../models';
interface StrategyGroup {
  description: string;
  groupId: number;
  id: number;
  imageUrl: string | null;
  parentIds: number[] | null;
  preDefinedValues: TPreDefinedValue[];
  sortColumnId: number | null;
  sortType: number;
  title: string;
}
interface DropDowns {
  strategies: StrategyGroup[];
  id: number;
  title: string;
  info: string | null;
  viewType: number;
  order: number;
}
interface StateProps {
  loading: boolean;
  dropDowns: DropDowns[];
  activeIdx: number;
  selectedStrategies: StrategyGroup[];
}
const Beginner = ({ data }: { data: BeginnerResponse }) => {
  const { t } = useTranslation();
  data.fundStrategies = data.fundStrategies.map((x) => ({
    ...x,
    preDefinedValues: x.preDefinedValues.map((y: TPreDefinedValue) => ({
      ...y,
      value: y.value ? y.value : null,
    })),
  }));
  const res = {
    data: data.fundStrategyGroups.map((x) => {
      const relation = data.fundStrategyFundStrategyGroup.filter(
        (c) => c.strategyGroupModelId === x.id
      );
      const strategies = data.fundStrategies
        .filter((y) => relation.map((r) => r.strategyModelId).includes(y.id))
        .map((s) => {
          const ids = relation
            .filter(
              (r) => r.strategyModelId === s.id && !!r.parentStrategyModelId
            )
            .map((r) => r.parentStrategyModelId);
          return {
            ...s,
            parentIds: ids.length ? ids : null,
            groupId: x.id,
          };
        });
      return {
        ...x,
        strategies,
      };
    }),
  };
  const [redirecting, setRedirecting] = useState(false);
  const router = useRouter();
  // const firstRender = useRef(true);
  const [state, setState] = useState<StateProps>({
    loading: true,
    dropDowns: res.data,
    activeIdx: 0,
    selectedStrategies: [],
  });
  const [preDefinedValues, setPreDefinedValues] = useState<TPreDefinedValue[]>(
    []
  );
  // const [gettingCount, count] = useRecordCounts({
  //     filters: preDefinedValues,
  //     address: apiMaskAddresses.fundScreenerCount,
  //     initialCount: 0
  // });
  const [loadingCount, count] = useRecordCounts({
    preDefinedValues,
    columns: data.columns,
  });
  const confirm = () => {
    setRedirecting(true);
    if (
      state.selectedStrategies.length === 1 &&
      preDefinedValues.length === 0
    ) {
      router.push(`/${routes.fundScreener}`);
    } else {
      router.push(
        navigateToFundScreener({
          filters: preDefinedValues.map((x) => ({
            id: x.columnId.toString(),
            value: x.value,
          })),
        })
      );
    }
  };
  const onChange = (strategy: StrategyGroup, idx: number, id: number) => {
    if (!strategy) {
      setState((s) => ({
        ...s,
        activeIdx: id - 1,
        selectedStrategies: s.selectedStrategies.filter((c) => c.groupId < id),
      }));
      return;
    }
    setState((s) => {
      const dropDowns = res.data.map((x, didx: number) => ({
        ...x,
        strategies: x.strategies.filter((str: StrategyGroup) => {
          if (didx <= idx || str.parentIds === null) return true;
          let result = false;
          for (let i = 0; i < str.parentIds.length; i++) {
            result = [
              ...s.selectedStrategies.filter(
                (s: StrategyGroup) => s.groupId !== strategy.groupId
              ),
              strategy,
            ]
              .map((x) => x.id)
              .includes(str.parentIds[i]);
            if (result) return result;
          }
          return result;
        }),
      }));
      return {
        ...s,
        dropDowns,
        activeIdx: s.activeIdx < idx + 1 ? idx + 1 : s.activeIdx,
        selectedStrategies: [
          ...s.selectedStrategies.filter(
            (s: StrategyGroup) => s.groupId !== strategy.groupId
          ),
          strategy,
        ],
      };
    });
  };
  useEffect(() => {
    setPreDefinedValues(
      state.selectedStrategies.reduce(
        (acc: TPreDefinedValue[], x: StrategyGroup) => {
          return [...acc, ...x.preDefinedValues];
        },
        []
      )
    );
  }, [state.selectedStrategies]);
  return (
    <PageWrapper id={styles.beginner} className="page">
      <Row gutter={[20, 20]}>
        <Col className={mergeClass(styles[`breadcrumb-wrapper`], 'xs-24')}>
          <Breadcrumb
            items={[
              {
                key: 'home',
                label: (
                  <CustomLink href={navigateTo.home}>{t('home')}</CustomLink>
                ),
              },
              {
                key: 'investmentFunds',
                label: (
                  <CustomLink href={navigateTo.fundScreenerLanding}>
                    {t('investmentFunds')}
                  </CustomLink>
                ),
              },
              {
                key: 'stepByStepToChooseFund',
                label: t('stepByStepToChooseFund'),
              },
            ]}
          />
        </Col>
      </Row>
      <Title as="h1" size={'extra-large'}>
        {'fundBeginnerTitle'}
      </Title>
      <p>{t('fundBeginnerDescription')}</p>
      <div>
        <div className={mergeClass('text-center', styles['center-image'])}>
          <Image
            width={561}
            height={250}
            src={FundBeginnerImage}
            alt="Fund Beginner Image"
          />
        </div>
        <Row gutter={[10, 10]}>
          {state.dropDowns.map((x: DropDowns, idx: number) => {
            let value: StrategyGroup | null = null;
            value = state.selectedStrategies.find((x: StrategyGroup) =>
              x ? x.groupId === idx + 1 : null
            )!;
            return (
              <React.Fragment key={idx}>
                <Col className="xs-24 sm-11">
                  {x.viewType === 1 ? (
                    <>
                      <Select
                        key={idx}
                        label={
                          x.info ? (
                            <div className={styles['dropdown-info']}>
                              {x.title}
                              <InfoTooltip title={x.info} />
                            </div>
                          ) : (
                            <div className={styles['dropdown-info']}>
                              {x.title}
                            </div>
                          )
                        }
                        allowClear
                        disabled={!x.strategies.length || state.activeIdx < idx}
                        onChange={(v) =>
                          onChange(
                            x.strategies.find(
                              (x: StrategyGroup) => x.id === parseInt(v)
                            )!,
                            idx,
                            x.id
                          )
                        }
                        value={value?.id.toString() ?? ''}
                        placeholder={t('select')}
                        className={
                          !x.strategies.length || state.activeIdx < idx
                            ? styles.disabled
                            : ''
                        }
                      >
                        {x.strategies.map((s: StrategyGroup) => (
                          <Select.Option
                            key={s.id}
                            text={s.title}
                            value={s.id.toString()}
                          >
                            {s.title}
                          </Select.Option>
                        ))}
                      </Select>
                    </>
                  ) : (
                    <div className={styles['fund-beginner-bottom']}>
                      {/*<div>*/}
                      {/*    <Checkbox className="only-agah-fund-checkbox" value={x.id} onChange={(e) => { loadData(e, idx + 1) }}>{x.title}</Checkbox>*/}
                      {/*</div>*/}
                    </div>
                  )}
                </Col>
                {idx === 0 && (
                  <Col className="xs-24 sm-2">
                    <div className={styles['middle-text']}>{t('also')}</div>
                  </Col>
                )}
                {idx === 2 && (
                  <Col className="xs-24 sm-2">
                    <div className={styles['middle-text']}>{t('and')}</div>
                  </Col>
                )}
              </React.Fragment>
            );
          })}
        </Row>
        <div className="text-center">
          <Button
            onClick={confirm}
            // loading={redirecting || gettingCount}
            loading={redirecting}
            disabled={!state.selectedStrategies.length}
            className={styles['view-funds-btn']}
          >
            {t('viewFunds')}
            {!loadingCount && count && <span>({count})</span>}
          </Button>
        </div>
      </div>
    </PageWrapper>
  );
};
export default Beginner;
