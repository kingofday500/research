import Table from "modules/Shared/Components/Table";

describe('Table Component', () => {
  const mockData = [
    { id: 1, name: 'فخاس', price: 100 },
    { id: 2, name: 'فسرب', price: 150 },
    { id: 3, name: 'فرآور', price: 200 },
    { id: 4, name: 'فماک', price: 50 },
  ];

  it('should render the table with data', () => {
    cy.mount(
      <Table
        data={mockData}
        columns={[
          { key: 'name', title: 'Name' },
          { key: 'price', title: 'Price', sortable: true },
        ]}
      />
    );

 
    cy.get('table').should('be.visible');
 
    cy.get('tbody tr').should('have.length', mockData.length);
  });

 it('should sort the table by "price" in ascending order', () => {
   const mockData = [
     { name: 'فخاس', price: 120 },
     { name: 'فرآور', price: 220 },
     { name: 'فسرب', price: 150 },
   ];

   cy.mount(
     <Table
       data={mockData}
       columns={[
         { key: 'name', title: 'Name' },
         { key: 'price', title: 'Price', sortable: true },
       ]}
       sortable
     />
   );

   // Click the "Price" column header to sort by price
   cy.get('th').contains('Price').click();

   // Wait for sorting to complete and ensure data is updated
   cy.wait(500);

   // Log the rows content
   cy.get('tbody tr').each((row) => {
     cy.wrap(row)
       .invoke('text')
       .then((text) => {
         cy.log(text); // Log the text of each row
       });
   });

   // Ensure that the rows are sorted in ascending order
   cy.get('tbody tr').first().should('contain', 'فخاس');
   cy.get('tbody tr').last().should('contain', 'فرآور');
 });

  it('should sort the table by "price" in descending order', () => {
       const mockData = [
         { name: 'فخاس', price: 120 },
         { name: 'فرآور', price: 220 },
         { name: 'فسرب', price: 150 },
       ];
    cy.mount(
      <Table
        data={mockData}
        columns={[
          { key: 'name', title: 'Name' },
          { key: 'price', title: 'Price', sortable: true },
        ]}
        sortable
      />
    );

    cy.get('th').contains('Price').click();

    cy.get('th').contains('Price').click();

    cy.get('tbody tr').first().contains('فرآور');
    cy.get('tbody tr').last().contains('فخاس');
  });


it('should display the empty list message when no data is provided', () => {
  cy.mount(
    <Table
      data={[]} 
      columns={[{ key: 'name', title: 'Name' }]}
      loading={false} 
    />
  );

  cy.get('[class*="emptyList"]').should('be.visible');

  cy.get('[class*="emptyList"]')
    .should('be.visible');
});


  it('should trigger row click event when a row is clicked', () => {
    const handleRowClick = cy.stub().as('rowClick');

    cy.mount(
      <Table
        data={mockData}
        columns={[
          { key: 'name', title: 'Name' },
          { key: 'price', title: 'Price' },
        ]}
        handleRowClick={handleRowClick}
      />
    );

    cy.get('tbody tr').first().click();

    cy.get('@rowClick').should('have.been.calledOnce');
  });
});
