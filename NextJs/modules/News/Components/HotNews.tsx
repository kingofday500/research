import addreses from 'config/api/addresses';
import { navigateToPostDetails } from 'config/routes';
import PostCard from 'modules/Shared/Components/Card/PostCard';
import { TPost } from 'modules/Shared/Models/Posts';
import { Col, Row } from 'react-kod';

const HotNews = ({ data }: { data: TPost[] }) => {
  return (
    <Row gutter={[20, 20]}>
      {data?.map(
        (item, index) =>
          index === 0 && (
            <Col key={index} className="xs-24 sm-24 lg-16">
              <PostCard
                data={item}
                mode="huge"
                direction="row"
                handelNavigate={() =>
                  navigateToPostDetails({
                    baseUrl: addreses.news,
                    id: item.id,
                  })
                }
              />
            </Col>
          )
      )}
      <Col className="xs-24 lg-8">
        <Row gutter={[10, 20]}>
          {data?.slice(1, 4).map((item, index) => (
            <Col className="xs-24 sm-24">
              <PostCard
                data={item}
                mode="tiny"
                handelNavigate={() =>
                  navigateToPostDetails({
                    baseUrl: addreses.news,
                    id: item.id,
                  })
                }
              />
            </Col>
          ))}
        </Row>
      </Col>
    </Row>
  );
};
export default HotNews;
