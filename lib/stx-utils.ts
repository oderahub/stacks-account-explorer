export function abbreviateAddress(address: string) {
  return `${address.substring(0, 5)}...${address.substring(36)}`
}

export function abbreviateTxnId(txnId: string) {
  return `${txnId.substring(0, 5)}...${txnId.substring(62)}`
}
//A Stacks address is 41 characters long, so abbreviateAddress takes the first 5 (0 to 5) and the last 5 (36 to 41), and truncate the rest.

// A Stacks transaction hash (or transaction id) is 67 characters long, so we similarly take the first 5 (0 to 5) and the last 5 (62 to 67) and truncate the rest.
