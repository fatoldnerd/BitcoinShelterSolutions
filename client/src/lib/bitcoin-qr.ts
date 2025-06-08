// Simple Bitcoin QR code generator using a public API
export function generateBitcoinQR(address: string, amount?: string): string {
  const baseUrl = "https://api.qrserver.com/v1/create-qr-code/";
  const size = "200x200";
  
  let data = `bitcoin:${address}`;
  if (amount) {
    data += `?amount=${amount}`;
  }
  
  return `${baseUrl}?size=${size}&data=${encodeURIComponent(data)}`;
}

export const BITCOIN_ADDRESSES = {
  main: "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh",
  emergency: "bc1qabcdefghijklmnopqrstuvwxyz123456789abcd",
  lightning: "lnbc1..."
};
