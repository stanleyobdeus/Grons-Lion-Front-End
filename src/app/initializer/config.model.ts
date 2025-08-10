export interface Config {
  name: string;
  version: string;
  'sigerh-core': SigerhCore;
  keycloak: Keycloak;
}

interface Keycloak {
  config: KeycloakConfig;
  bearerExcludedUrls: string[];
}

interface KeycloakConfig {
  realm: string;
  url: string;
  clientId: string;
}

interface SigerhCore {
  endpoint: string;
}
