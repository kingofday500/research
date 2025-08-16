import { TPostByCategory } from 'modules/Shared/Models/Posts';
import DesktopMode from './DesktopMode';
import ResponsiveMode from './ResponsiveMode';

const NewsAndAnalysisSection = ({
  news,
  analysis,
  symbol,
}: {
  news: TPostByCategory;
  analysis: TPostByCategory;
  symbol: string;
}) => {

  return (
    <section
    // id="firstSection-overView"
    >
        <ResponsiveMode  news={news} analysis={analysis} symbol={symbol} />
        <DesktopMode news={news} analysis={analysis} symbol={symbol} />
    </section>
  );
};

export default NewsAndAnalysisSection;
