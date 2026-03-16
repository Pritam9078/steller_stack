const sdk = require('@stellar/stellar-sdk');
try {
  sdk.TransactionBuilder.fromXDR(undefined, "TESTNET");
} catch(e) {
  console.log("Error passing undefined:", e.message);
}
try {
  sdk.TransactionBuilder.fromXDR("{}", "TESTNET");
} catch(e) {
  console.log("Error passing object string:", e.message);
}
