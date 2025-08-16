import CategoryTabs from 'modules/MarketInfo/Components/CategoryTabs';
import { ObjectTabsEnum } from 'modules/MarketInfo/models';
import { EQueueTypeEnum } from 'modules/Shared/Models/Fund';
import { mountComponent } from '../support/mountComponent';

describe('CategoryTabs Component', () => {
  let mockSetActiveTab: (tab: string) => void;
  let mockOnSelectQueueType: (type: string) => void;
  let mockOnSelectFundType: (type: string) => void;

  const mockTabs = [
    {
      key: 'stocks',
      children: [
        { key: 'tab1', title: 'Tab 1' },
        { key: 'tab2', title: 'Tab 2' },
      ],
    },
    {
      key: 'options',
      children: [
        { key: 'tab3', title: 'Tab 3' },
        { key: 'tab4', title: 'Tab 4' },
      ],
    },
  ];

  const mockQueueTypes = [
    { label: 'type1', value: EQueueTypeEnum.all },
    { label: 'type2', value: EQueueTypeEnum.buy },
    { label: 'type3', value: EQueueTypeEnum.sell },
  ];

  const mockFundType = [
    { value: 'fund1', label: 'Fund 1' },
    { value: 'fund2', label: 'Fund 2' },
  ];

  beforeEach(() => {
    // Set up the stubs only once before each test
    mockSetActiveTab = cy.stub();
    mockOnSelectQueueType = cy.stub();
    mockOnSelectFundType = cy.stub();
  });

  it('renders correct tabs based on activeObjectTab', () => {
    cy.mount(
      <CategoryTabs
        activeObjectTab={ObjectTabsEnum.stocks}
        optionTypes={[]}
        onSelectOptionType={()=>{}}
        defaultTab="tab1"
        tabs={mockTabs}
        id="category-tabs"
        activeTab="tab1"
        setActiveTab={mockSetActiveTab}
        queueTypes={mockQueueTypes}
        onSelectQueueType={mockOnSelectQueueType}
        fundTypes={mockFundType}
        onSelectFundType={mockOnSelectFundType}
      />
    );

    cy.get('button').should('have.length', 2);
    cy.get('button').eq(0).should('have.text', 'Tab 1');
    cy.get('button').eq(1).should('have.text', 'Tab 2');
  });

  it('updates activeTab when a new tab is clicked', () => {
    cy.mount(
      <CategoryTabs

        activeObjectTab={ObjectTabsEnum.stocks}
        optionTypes={[]}
        onSelectOptionType={()=>{}}
        defaultTab="tab1"
        tabs={mockTabs}
        id="category-tabs"
        activeTab="tab1"
        setActiveTab={mockSetActiveTab}
        queueTypes={mockQueueTypes}
        onSelectQueueType={mockOnSelectQueueType}
        fundTypes={mockFundType}
        onSelectFundType={mockOnSelectFundType}
      />
    );

    cy.get('button').eq(1).click();
    cy.wrap(mockSetActiveTab).should('have.been.calledWith', 'tab2');
  });

  it('does not render QueueTypes on mobile', () => {
    cy.mount(
      <CategoryTabs
       optionTypes={[]}
        onSelectOptionType={()=>{}}
        activeObjectTab={ObjectTabsEnum.stocks}
        defaultTab="tab1"
        tabs={mockTabs}
        id="category-tabs"
        activeTab="buySellQueues"
        setActiveTab={mockSetActiveTab}
        queueTypes={mockQueueTypes}
        onSelectQueueType={mockOnSelectQueueType}
        fundTypes={mockFundType}
        onSelectFundType={mockOnSelectFundType}
      />
    );

    cy.getByTestId('queue-types-select').should('not.exist');
  });

  it('renders QueueTypes component when conditions are met', () => {
    mountComponent(
      <CategoryTabs
       optionTypes={[]}
        onSelectOptionType={()=>{}}
        activeObjectTab={ObjectTabsEnum.stocks}
        defaultTab="tab1"
        tabs={mockTabs}
        id="category-tabs"
        activeTab="buySellQueues"
        setActiveTab={mockSetActiveTab}
        queueTypes={mockQueueTypes}
        onSelectQueueType={mockOnSelectQueueType}
        fundTypes={mockFundType}
        onSelectFundType={mockOnSelectFundType}
      />
    );

    cy.getByTestId('queue-types-select').should('exist');
    cy.getByTestId('queue-types-select').click();
    cy.getByTestId('queue-types-select-item').should('have.length', 3);
    cy.getByTestId('queue-types-select-item')
      .eq(0)
      .should('contain.text', 'type1');
    cy.getByTestId('queue-types-select-item')
      .eq(1)
      .should('contain.text', 'type2');
    cy.getByTestId('queue-types-select-item')
      .eq(2)
      .should('contain.text', 'type3');
  });

  it('does not render FundTypes on mobile', () => {
    cy.mount(
      <CategoryTabs
       optionTypes={[]}
        onSelectOptionType={()=>{}}
        activeObjectTab={ObjectTabsEnum.fund}
        defaultTab="tab1"
        tabs={mockTabs}
        id="category-tabs"
        activeTab="someTab"
        setActiveTab={mockSetActiveTab}
        queueTypes={mockQueueTypes}
        onSelectQueueType={mockOnSelectQueueType}
        fundTypes={mockFundType}
        onSelectFundType={mockOnSelectFundType}
      />
    );

    cy.getByTestId('fund-types-select').should('not.exist');
  });

  it('renders FundTypes component when activeObjectTab is fund and not mobile', () => {
    mountComponent(
      <CategoryTabs
       optionTypes={[]}
        onSelectOptionType={()=>{}}
        activeObjectTab={ObjectTabsEnum.fund}
        defaultTab="tab1"
        tabs={mockTabs}
        id="category-tabs"
        activeTab="someTab"
        setActiveTab={mockSetActiveTab}
        queueTypes={mockQueueTypes}
        onSelectQueueType={mockOnSelectQueueType}
        fundTypes={mockFundType}
        onSelectFundType={mockOnSelectFundType}
      />
    );

    cy.getByTestId('fund-types-select').should('exist');
    cy.getByTestId('fund-types-select').click();
    cy.getByTestId('fund-types-select-item').should('have.length', 2);
    cy.getByTestId('fund-types-select-item')
      .eq(0)
      .should('contain.text', 'Fund 1');
    cy.getByTestId('fund-types-select-item')
      .eq(1)
      .should('contain.text', 'Fund 2');
  });
});
