import { TravelPreferences, TripOption } from "./travel";

export interface ParseRequestBody {
  query: string;
}

export interface ParseRequestResponse {
  success: boolean;
  preferences: TravelPreferences;
  clarifications?: string[];
}

export interface GenerateTripsBody {
  preferences: TravelPreferences;
  variation: number;
}

export interface GenerateTripsResponse {
  success: boolean;
  trips: TripOption[];
  metadata: {
    generatedAt: string;
    variation: number;
    destinations: string[];
  };
}

export interface ApiError {
  success: false;
  error: string;
  code?: string;
}
