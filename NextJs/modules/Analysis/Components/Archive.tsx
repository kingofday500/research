import { navigateTo, navigateToPostDetails } from 'config/routes';
import {
  Breadcrumb,
  Card,
  Col,
  Row,
  Select,
  Spinner,
  Tab,
  Tabs,
} from 'react-kod';

import addreses from 'config/api/addresses';
import { mergeClass } from 'helpers/utils/string';
import PostCard from 'modules/Shared/Components/Card/PostCard';
import CustomLink from 'modules/Shared/Components/CustomLink';
import EmptyList from 'modules/Shared/Components/EmptyList';
import PageWrapper from 'modules/Shared/Components/PageWrapper';
import Title from 'modules/Shared/Components/Title';
import { TArchiveBaseInfo } from 'modules/Shared/Models/Posts';
import styles from 'public/styles/app/shared/posts/content-archive.module.scss';
import { useTranslation } from 'react-i18next';
import useControlArchive from '../Hooks/useControlArchive';

const AnalysisArchive = ({ data }: { data: TArchiveBaseInfo }) => {
  const { t } = useTranslation();

  const {
    loading,
    listCategories,
    category,
    filterFields,
    handleDataFilter,
    statusShowStockFilter,
    queryState,
  } = useControlArchive(data);

  return (
    <PageWrapper
      id={'content-archive-page'}
      className={mergeClass(styles['content-archive-page'], 'page')}
    >
      <Row gutter={[20, 20]}>
        <Col className="xs-24 sm-24">
          <Breadcrumb
            rtl
            items={[
              {
                key: 'home',
                label: (
                  <CustomLink href={navigateTo.home}>{t('home')}</CustomLink>
                ),
              },
              {
                key: 'analyticalBulletins',
                label: (
                  <CustomLink href={navigateTo.analysis}>
                    {t('analyticalBulletins')}
                  </CustomLink>
                ),
              },
              {
                key: category?.id?.toString(),
                label: category?.name,
              },
            ]}
          />
        </Col>
        <Col className="xs-24 sm-24 lg-18">
          <Title as="h1" size={'extra-large'}>
            {category?.name}
          </Title>
          <div className={styles.dropdowns}>
            {(statusShowStockFilter.find((item) => item.id === category.id)
              ?.showStockFilters
              ? filterFields
              : filterFields.slice(2, 3)
            )?.map((filed) => (
              <Select
                label={filed.label}
                placeholder={t('select')}
                onChange={(value) =>
                  handleDataFilter({
                    [filed.key]: value,
                  })
                }
                disabled={filed.options.length === 0}
                value={decodeURI(queryState[filed.key])}
                searchable
              >
                {filed.options.map((x) => (
                  <Select.Option key={x.key} value={x.key}>
                    {x.value}
                  </Select.Option>
                ))}
              </Select>
            ))}
          </div>
          <div className={styles['archive-container']}>
            <Tabs
              activeTab={queryState.subCategoryId?.toString() ?? ''}
              variant="pill"
              onChange={(tab) => handleDataFilter({ subCategoryId: tab })}
            >
              {category?.subCategories?.map((tab, index) => (
                <Tab
                  title={tab.name}
                  key={tab.id.toString() ?? index}
                  tabKey={tab.id.toString() ?? index}
                >
                  <div className={styles.wrapper_list_subCategory}>
                    {loading ? (
                      <div className={styles.wrapper_loading}>
                        <Spinner />
                      </div>
                    ) : tab.posts?.length === 0 ? (
                      <EmptyList />
                    ) : (
                      tab.posts?.map((item) => (
                        <>
                          <PostCard
                            handelNavigate={() =>
                              navigateToPostDetails({
                                baseUrl: addreses.analysis,
                                id: item.id,
                              })
                            }
                            key={item.id}
                            data={item}
                            mode="tinyAlign"
                            lineWrapDescription={1}
                          />
                          <hr />
                        </>
                      ))
                    )}
                  </div>
                </Tab>
              ))}
            </Tabs>
          </div>
        </Col>
        <Col className="xs-24 sm-24 lg-6">
          <div className={styles.side}>
            <Card title={t('analyticalBulletins')}>
              <ul className={`${styles.listCategories}`}>
                {listCategories.map((item) => (
                  <li
                    onClick={() => {
                      handleDataFilter(
                        {
                          categoryId: item.id.toString(),
                          subCategoryId: item.firstSubCategoryId.toString(),
                        },
                        true
                      );
                    }}
                    className={
                      item.id === parseFloat(queryState.categoryId?.toString()!)
                        ? styles.selected
                        : ''
                    }
                  >
                    {item.name}
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </Col>
      </Row>
    </PageWrapper>
  );
};

export default AnalysisArchive;
