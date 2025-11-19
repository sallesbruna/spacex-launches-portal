describe("Launches page", () => {
  it("navigates from home to launches and loads cards", () => {
    cy.intercept("POST", "https://spacex-production.up.railway.app/", (req) => {
      if (typeof req.body?.query === "string" && req.body.query.includes("launchesPast")) {
        req.reply({
          data: {
            launchesPast: [
              {
                id: "1",
                mission_name: "FalconSat",
                launch_date_utc: "2006-03-24T22:30:00.000Z",
                launch_success: false,
                rocket: { rocket_name: "Falcon 1" },
                links: { mission_patch_small: null },
              },
            ],
          },
        });
      }
    }).as("getLaunches");

    cy.visit("http://localhost:3000/");
    cy.contains("Ver lançamentos").click();
    cy.url().should("include", "/launches");

    cy.wait("@getLaunches");

    cy.contains("Lançamentos SpaceX").should("be.visible");
    cy.contains("FalconSat").should("be.visible");
  });
});
