/**
 * Future Integration Layer — Section 17 Architecture Readiness
 * Clean adapter interfaces for future GDS/Airline APIs (Amadeus, Sabre, Duffel),
 * Online Payment Gateways (PayHere, Stripe), and Hotel Channel Managers.
 */

export interface FlightSearchQuery {
  originIata: string;
  destinationIata: string;
  departureDate: string;
  returnDate?: string;
  adults: number;
  children?: number;
  infants?: number;
  cabinClass: "ECONOMY" | "PREMIUM_ECONOMY" | "BUSINESS" | "FIRST";
}

export interface FlightOffer {
  offerId: string;
  airlineCode: string;
  airlineName: string;
  price: number;
  currency: "USD" | "LKR";
  stops: number;
  durationMinutes: number;
}

export interface FlightProviderAdapter {
  readonly providerName: string;
  searchFlights(query: FlightSearchQuery): Promise<FlightOffer[]>;
}

export interface PaymentCheckoutRequest {
  bookingRef: string;
  amount: number;
  currency: "USD" | "LKR";
  customerEmail: string;
  customerName: string;
  returnUrl: string;
  cancelUrl: string;
}

export interface PaymentGatewayAdapter {
  readonly gatewayName: "payhere" | "stripe" | "manual";
  createCheckoutSession(
    req: PaymentCheckoutRequest
  ): Promise<{ checkoutUrl: string; transactionId: string }>;
}
