import InstrumentState from "modules/Shared/Components/InstrumentState"

describe('InstrumentState', () => {
  it('playground', () => {
    cy.mount(<InstrumentState data={{
      isOkToTrade: true,
      key: "A",
      title: "مجاز",
      color: "Green"
    }} />)

  })
})