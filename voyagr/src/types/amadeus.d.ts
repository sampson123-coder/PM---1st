declare module "amadeus" {
  interface AmadeusConfig {
    clientId: string;
    clientSecret: string;
    hostname?: string;
  }

  interface AmadeusResponse {
    data: unknown[];
    meta?: { count: number; links?: Record<string, string> };
  }

  interface GetParams {
    [key: string]: string | number | boolean | undefined;
  }

  interface SearchEndpoint {
    get(params: GetParams): Promise<AmadeusResponse>;
  }

  class Amadeus {
    constructor(config: AmadeusConfig);
    shopping: {
      flightOffersSearch: SearchEndpoint;
      hotelOffersSearch: SearchEndpoint;
      activities: SearchEndpoint;
    };
    referenceData: {
      locations: {
        get(params: GetParams): Promise<AmadeusResponse>;
        hotels: {
          byCity: SearchEndpoint;
        };
      };
    };
  }

  export default Amadeus;
}
