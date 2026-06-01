describe('Gestión de Candidatos en el Tablero de la Posición', () => {
  beforeEach(() => {
    // Restaurar el estado inicial de Carlos García mediante una petición directa a la API
    // antes de que el frontend cargue los datos, garantizando la idempotencia del test.
    cy.request('PUT', 'http://localhost:3010/candidates/3', {
      applicationId: 4,
      currentInterviewStep: 1 // Initial Screening
    });

    // Interceptar las llamadas de la API para la carga del frontend
    cy.intercept('GET', '**/positions/1/interviewFlow').as('getInterviewFlow');
    cy.intercept('GET', '**/positions/1/candidates').as('getCandidates');
    cy.intercept('PUT', '**/candidates/*').as('updateStage');

    // Visitar la página de la posición
    cy.visit('/positions/1');

    // Esperar a que los datos estén cargados
    cy.wait('@getInterviewFlow');
    cy.wait('@getCandidates');
  });

  it('debe mostrar el título de la posición y las columnas de fase con sus candidatos correctos', () => {
    // 1. Verificar el título
    cy.get('h2.text-center')
      .should('be.visible')
      .and('contain.text', 'Senior Full-Stack Engineer');

    // 2. Verificar columnas de fases
    cy.get('.card-header').should('contain.text', 'Initial Screening');
    cy.get('.card-header').should('contain.text', 'Technical Interview');
    cy.get('.card-header').should('contain.text', 'Manager Interview');

    // 3. Verificar que los candidatos estén en sus respectivas columnas
    cy.contains('.card', 'Initial Screening').within(() => {
      cy.contains('.card-title', 'Carlos García').should('be.visible');
    });

    cy.contains('.card', 'Technical Interview').within(() => {
      cy.contains('.card-title', 'John Doe').should('be.visible');
      cy.contains('.card-title', 'Jane Smith').should('be.visible');
    });
  });

  it('debe actualizar la fase del candidato en la interfaz y en el backend al arrastrarlo', () => {
    // 1. Simular arrastre por teclado (Space -> ArrowRight -> Space) compatible con react-beautiful-dnd
    cy.contains('.card', 'Initial Screening').within(() => {
      cy.contains('.card-title', 'Carlos García')
        .closest('.card')
        .as('carlosCard');
    });

    cy.get('@carlosCard')
      .focus()
      .trigger('keydown', { keyCode: 32, key: ' ', which: 32 }) // Space (Levantar)
      .wait(200)
      .trigger('keydown', { keyCode: 39, key: 'ArrowRight', which: 39, force: true }) // ArrowRight (Mover)
      .wait(200)
      .trigger('keydown', { keyCode: 32, key: ' ', which: 32, force: true }) // Space (Soltar)
      .wait(200);

    // 2. Verificar que se muestre en la columna de destino
    cy.contains('.card', 'Technical Interview').within(() => {
      cy.contains('.card-title', 'Carlos García').should('be.visible');
    });

    // 3. Verificar que se actualice la fase en el backend mediante el endpoint PUT
    cy.wait('@updateStage').then((interception) => {
      expect(interception.response.statusCode).to.equal(200);
      expect(interception.request.body.applicationId).to.equal(4);
      expect(interception.request.body.currentInterviewStep).to.equal(2); // ID de Technical Interview
    });
  });
});
