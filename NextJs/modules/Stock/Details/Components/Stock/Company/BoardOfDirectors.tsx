import Table from 'modules/Shared/Components/Table';
import { IBoardAuditors } from 'modules/Stock/Details/Models';
import { useTranslation } from 'react-i18next';

const BoardOfDirectors = ({ data }: { data: IBoardAuditors[] | undefined }) => {
  const { t } = useTranslation();

  const boardOfDirectorsColumns = [
    {
      title: 'firstname',
      key: 'newBoardMemberName',
    },
    {
      title: 'agent',
      key: 'agentBoardMemberName',
    },
    {
      title: 'position',
      key: 'position',
      render: (key: string, item: any) => (
        <div>
          {item.position === '' ? <span>-</span> : <span>{item.position}</span>}
        </div>
      ),
    },
    {
      title: 'membershipType',
      key: 'hasDuty',
      render: (key: string, item: any) => (
        <div>
          {item.hasDuty === 'True' ? (
            <span>{t('hasDuty')}</span>
          ) : (
            <span>{t('noDuty')}</span>
          )}
        </div>
      ),
    },
    {
      title: 'degreeOfEducation',
      key: 'degree',
    },
  ];
  return (
    <div id="board-of-directors" className="vertical-scroll-bar">
      <Table
        headerTextAlign="right"
        contentTextAlign="right"
        columns={boardOfDirectorsColumns}
        data={data!}
      />
    </div>
  );
};

export default BoardOfDirectors;
