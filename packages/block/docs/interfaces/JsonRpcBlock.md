[@ethereumjs/block](../README.md) / JsonRpcBlock

# Interface: JsonRpcBlock

## Table of contents

### Properties

- [baseFeePerGas](JsonRpcBlock.md#basefeepergas)
- [blobGasUsed](JsonRpcBlock.md#blobgasused)
- [difficulty](JsonRpcBlock.md#difficulty)
- [excessBlobGas](JsonRpcBlock.md#excessblobgas)
- [executionWitness](JsonRpcBlock.md#executionwitness)
- [extraData](JsonRpcBlock.md#extradata)
- [gasLimit](JsonRpcBlock.md#gaslimit)
- [gasUsed](JsonRpcBlock.md#gasused)
- [hash](JsonRpcBlock.md#hash)
- [logsBloom](JsonRpcBlock.md#logsbloom)
- [miner](JsonRpcBlock.md#miner)
- [mixHash](JsonRpcBlock.md#mixhash)
- [nonce](JsonRpcBlock.md#nonce)
- [number](JsonRpcBlock.md#number)
- [parentBeaconBlockRoot](JsonRpcBlock.md#parentbeaconblockroot)
- [parentHash](JsonRpcBlock.md#parenthash)
- [receiptsRoot](JsonRpcBlock.md#receiptsroot)
- [sha3Uncles](JsonRpcBlock.md#sha3uncles)
- [size](JsonRpcBlock.md#size)
- [stateRoot](JsonRpcBlock.md#stateroot)
- [timestamp](JsonRpcBlock.md#timestamp)
- [totalDifficulty](JsonRpcBlock.md#totaldifficulty)
- [transactions](JsonRpcBlock.md#transactions)
- [transactionsRoot](JsonRpcBlock.md#transactionsroot)
- [uncles](JsonRpcBlock.md#uncles)
- [withdrawals](JsonRpcBlock.md#withdrawals)
- [withdrawalsRoot](JsonRpcBlock.md#withdrawalsroot)

## Properties

### baseFeePerGas

• `Optional` **baseFeePerGas**: `string`

#### Defined in

[types.ts:245](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/block/src/types.ts#L245)

---

### blobGasUsed

• `Optional` **blobGasUsed**: `string`

#### Defined in

[types.ts:248](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/block/src/types.ts#L248)

---

### difficulty

• **difficulty**: `string`

#### Defined in

[types.ts:236](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/block/src/types.ts#L236)

---

### excessBlobGas

• `Optional` **excessBlobGas**: `string`

#### Defined in

[types.ts:249](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/block/src/types.ts#L249)

---

### executionWitness

• `Optional` **executionWitness**: `null` \| [`VerkleExecutionWitness`](VerkleExecutionWitness.md)

#### Defined in

[types.ts:251](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/block/src/types.ts#L251)

---

### extraData

• **extraData**: `string`

#### Defined in

[types.ts:238](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/block/src/types.ts#L238)

---

### gasLimit

• **gasLimit**: `string`

#### Defined in

[types.ts:240](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/block/src/types.ts#L240)

---

### gasUsed

• **gasUsed**: `string`

#### Defined in

[types.ts:241](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/block/src/types.ts#L241)

---

### hash

• **hash**: `string`

#### Defined in

[types.ts:226](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/block/src/types.ts#L226)

---

### logsBloom

• **logsBloom**: `string`

#### Defined in

[types.ts:231](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/block/src/types.ts#L231)

---

### miner

• **miner**: `string`

#### Defined in

[types.ts:235](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/block/src/types.ts#L235)

---

### mixHash

• `Optional` **mixHash**: `string`

#### Defined in

[types.ts:228](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/block/src/types.ts#L228)

---

### nonce

• **nonce**: `string`

#### Defined in

[types.ts:229](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/block/src/types.ts#L229)

---

### number

• **number**: `string`

#### Defined in

[types.ts:225](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/block/src/types.ts#L225)

---

### parentBeaconBlockRoot

• `Optional` **parentBeaconBlockRoot**: `string`

#### Defined in

[types.ts:250](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/block/src/types.ts#L250)

---

### parentHash

• **parentHash**: `string`

#### Defined in

[types.ts:227](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/block/src/types.ts#L227)

---

### receiptsRoot

• **receiptsRoot**: `string`

#### Defined in

[types.ts:234](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/block/src/types.ts#L234)

---

### sha3Uncles

• **sha3Uncles**: `string`

#### Defined in

[types.ts:230](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/block/src/types.ts#L230)

---

### size

• **size**: `string`

#### Defined in

[types.ts:239](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/block/src/types.ts#L239)

---

### stateRoot

• **stateRoot**: `string`

#### Defined in

[types.ts:233](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/block/src/types.ts#L233)

---

### timestamp

• **timestamp**: `string`

#### Defined in

[types.ts:242](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/block/src/types.ts#L242)

---

### totalDifficulty

• **totalDifficulty**: `string`

#### Defined in

[types.ts:237](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/block/src/types.ts#L237)

---

### transactions

• **transactions**: (`string` \| `JsonRpcTx`)[]

#### Defined in

[types.ts:243](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/block/src/types.ts#L243)

---

### transactionsRoot

• **transactionsRoot**: `string`

#### Defined in

[types.ts:232](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/block/src/types.ts#L232)

---

### uncles

• **uncles**: `string`[]

#### Defined in

[types.ts:244](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/block/src/types.ts#L244)

---

### withdrawals

• `Optional` **withdrawals**: `JsonRpcWithdrawal`[]

#### Defined in

[types.ts:246](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/block/src/types.ts#L246)

---

### withdrawalsRoot

• `Optional` **withdrawalsRoot**: `string`

#### Defined in

[types.ts:247](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/block/src/types.ts#L247)
