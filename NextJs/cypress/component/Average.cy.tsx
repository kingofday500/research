import Average from 'modules/Fund/Compare/Components/Content/Avrage';

describe('<Average />', () => {
  const data = [
    {
      average: -0.024830085736554954,
      color: "#9575cd",
      name: "زمرد آگاه"
    },
    {
      average: 0.8899982306104398,
      color: "#26c6da",
      name: "آگاس"
    }
  ];

  it('renders correctly and displays the correct values', () => {
    cy.mount(<Average data={data} />);

    cy.getByTestId("average-item").should('have.length', data.length);

    data.forEach(({ name, average }, index) => {
      cy.getByTestId("average-item")
        .eq(index).findByTestId("text-ellipsis").should('contain.text', name)
      cy.getByTestId("average-item")
        .eq(index).findByTestId("manage-number").invoke('attr', 'data-value')
        .then((value) => {
          const numValue = Number(value);
          expect(numValue).to.be.eq(average);
        });
    });
  });
});
