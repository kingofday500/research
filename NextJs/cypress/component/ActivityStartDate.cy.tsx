import { toPersianDate } from "helpers/utils/date";
import ActivityStartDateTimeLine from "modules/Fund/Compare/Components/ActivityStartDate";

describe('<ActivityStartDate />', () => {
  const items = [
    {
      date: "2015-11-22",
      color: "#9575cd",
      name: "زمرد آگاه"
    },
    {
      date: "2021-08-30",
      color: "#26c6da",
      name: "آگاس"
    }
  ];

  it('renders correctly and displays the correct values', () => {
    cy.mount(<ActivityStartDateTimeLine items={items} />);

    cy.getByTestId("activity-item").should('have.length', items.length);

    items.forEach(({ name, date }, index) => {
      cy.getByTestId("activity-item")
        .eq(index).findByTestId("activity-name")
        .should('contain.text', name)
      cy.getByTestId("activity-item")
        .eq(index).findByTestId("activity-date").should('contain.text', toPersianDate(date))
    });
  });
});
