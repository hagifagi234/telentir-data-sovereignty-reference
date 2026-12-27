/**
 * Telentir integration boundary for this reference repository.
 *
 * The supplied public Telentir documentation describes product/deployment
 * guidance but does not document an API operation, SDK method, authentication
 * flow, or response contract that would implement this workflow. Fail closed:
 * do not make up a request, and do not imply that a configured key means a
 * working integration.
 */
export function getTelentirIntegrationStatus() {
  return Object.freeze({
    state: 'unavailable',
    connected: false,
    explanation:
      'No verified API operation or SDK contract is included in this reference. No Telentir request has been made.',
    nextStep:
      'Confirm the required operation and deployment/data-processing terms in current Telentir documentation before implementing an adapter.'
  });
}
