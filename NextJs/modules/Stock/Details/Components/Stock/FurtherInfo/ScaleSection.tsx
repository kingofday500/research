import nullValueChecker from 'helpers/utils/nullValueChecker';
import { thousondSeparator } from 'helpers/utils/string';
import { Building4, ChartCircle } from 'iconsax-react';
import BoxItem from 'modules/Shared/Components/BoxItem';
import context from 'modules/Stock/Details/Context';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, Col, Row } from 'react-kod';

const ScaleSection = () => {
  const { t } = useTranslation();
  const { scale } = useContext(context) ?? {};

  return (
    <Col className="lg-24 w-100">
        <Row className="further-info-summary only-mobile" gutter={[10, 10]}>
          <Col className="xs-12 ">
            <BoxItem
              value={nullValueChecker(scale?.scaleTitle)}
              title={t('scale')}
              icon={<Building4 size={30} />}
              // tooltip={scale?ToolTip!}
            />
          </Col>
          <Col className="xs-12 ">
            <BoxItem
              value={thousondSeparator(scale?.instrumentOfIndustryPercentage)}
              title={t('shareOfIndustryPercent')}
              icon={<ChartCircle size={30} />}
            />
          </Col>
        </Row>
        <Card className="further-detail only-desktop">
          <Row className="further-info-summary" gutter={[10, 10]}>
            <Col className="xs-24 sm-24 lg-6 ">
              <BoxItem
                value={nullValueChecker(scale?.scaleTitle)}
                title={t('scale')}
                icon={<Building4 size={30} />}
                // tooltip={scale?ToolTip!}
              />
            </Col>
            <Col className="xs-24 sm-24 lg-6">
              <BoxItem
                value={thousondSeparator(scale?.instrumentOfIndustryPercentage)}
                title={t('shareOfIndustryPercent')}
                icon={<ChartCircle size={30} />}
              />
            </Col>
          </Row>
        </Card>
    </Col>
  );
};

export default ScaleSection;
