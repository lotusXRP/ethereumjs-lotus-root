[@ethereumjs/evm](../README.md) / EVMErrorMessage

# Enumeration: EVMErrorMessage

## Table of contents

### Enumeration Members

- [AUTHCALL_NONZERO_VALUEEXT](EVMErrorMessage.md#authcall_nonzero_valueext)
- [AUTHCALL_UNSET](EVMErrorMessage.md#authcall_unset)
- [AUTH_INVALID_S](EVMErrorMessage.md#auth_invalid_s)
- [BLS_12_381_FP_NOT_IN_FIELD](EVMErrorMessage.md#bls_12_381_fp_not_in_field)
- [BLS_12_381_INPUT_EMPTY](EVMErrorMessage.md#bls_12_381_input_empty)
- [BLS_12_381_INVALID_INPUT_LENGTH](EVMErrorMessage.md#bls_12_381_invalid_input_length)
- [BLS_12_381_POINT_NOT_ON_CURVE](EVMErrorMessage.md#bls_12_381_point_not_on_curve)
- [CODESIZE_EXCEEDS_MAXIMUM](EVMErrorMessage.md#codesize_exceeds_maximum)
- [CODESTORE_OUT_OF_GAS](EVMErrorMessage.md#codestore_out_of_gas)
- [CREATE_COLLISION](EVMErrorMessage.md#create_collision)
- [INITCODE_SIZE_VIOLATION](EVMErrorMessage.md#initcode_size_violation)
- [INSUFFICIENT_BALANCE](EVMErrorMessage.md#insufficient_balance)
- [INTERNAL_ERROR](EVMErrorMessage.md#internal_error)
- [INVALID_BEGINSUB](EVMErrorMessage.md#invalid_beginsub)
- [INVALID_BYTECODE_RESULT](EVMErrorMessage.md#invalid_bytecode_result)
- [INVALID_COMMITMENT](EVMErrorMessage.md#invalid_commitment)
- [INVALID_EOF_FORMAT](EVMErrorMessage.md#invalid_eof_format)
- [INVALID_INPUTS](EVMErrorMessage.md#invalid_inputs)
- [INVALID_INPUT_LENGTH](EVMErrorMessage.md#invalid_input_length)
- [INVALID_JUMP](EVMErrorMessage.md#invalid_jump)
- [INVALID_JUMPSUB](EVMErrorMessage.md#invalid_jumpsub)
- [INVALID_OPCODE](EVMErrorMessage.md#invalid_opcode)
- [INVALID_PROOF](EVMErrorMessage.md#invalid_proof)
- [INVALID_RETURNSUB](EVMErrorMessage.md#invalid_returnsub)
- [OUT_OF_GAS](EVMErrorMessage.md#out_of_gas)
- [OUT_OF_RANGE](EVMErrorMessage.md#out_of_range)
- [REFUND_EXHAUSTED](EVMErrorMessage.md#refund_exhausted)
- [REVERT](EVMErrorMessage.md#revert)
- [STACK_OVERFLOW](EVMErrorMessage.md#stack_overflow)
- [STACK_UNDERFLOW](EVMErrorMessage.md#stack_underflow)
- [STATIC_STATE_CHANGE](EVMErrorMessage.md#static_state_change)
- [STOP](EVMErrorMessage.md#stop)
- [VALUE_OVERFLOW](EVMErrorMessage.md#value_overflow)

## Enumeration Members

### AUTHCALL_NONZERO_VALUEEXT

• **AUTHCALL_NONZERO_VALUEEXT** = `"attempting to execute AUTHCALL with nonzero external value"`

#### Defined in

[exceptions.ts:27](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/evm/src/exceptions.ts#L27)

---

### AUTHCALL_UNSET

• **AUTHCALL_UNSET** = `"attempting to AUTHCALL without AUTH set"`

#### Defined in

[exceptions.ts:26](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/evm/src/exceptions.ts#L26)

---

### AUTH_INVALID_S

• **AUTH_INVALID_S** = `"invalid Signature: s-values greater than secp256k1n/2 are considered invalid"`

#### Defined in

[exceptions.ts:28](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/evm/src/exceptions.ts#L28)

---

### BLS_12_381_FP_NOT_IN_FIELD

• **BLS_12_381_FP_NOT_IN_FIELD** = `"fp point not in field"`

#### Defined in

[exceptions.ts:34](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/evm/src/exceptions.ts#L34)

---

### BLS_12_381_INPUT_EMPTY

• **BLS_12_381_INPUT_EMPTY** = `"input is empty"`

#### Defined in

[exceptions.ts:33](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/evm/src/exceptions.ts#L33)

---

### BLS_12_381_INVALID_INPUT_LENGTH

• **BLS_12_381_INVALID_INPUT_LENGTH** = `"invalid input length"`

#### Defined in

[exceptions.ts:31](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/evm/src/exceptions.ts#L31)

---

### BLS_12_381_POINT_NOT_ON_CURVE

• **BLS_12_381_POINT_NOT_ON_CURVE** = `"point not on curve"`

#### Defined in

[exceptions.ts:32](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/evm/src/exceptions.ts#L32)

---

### CODESIZE_EXCEEDS_MAXIMUM

• **CODESIZE_EXCEEDS_MAXIMUM** = `"code size to deposit exceeds maximum code size"`

#### Defined in

[exceptions.ts:4](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/evm/src/exceptions.ts#L4)

---

### CODESTORE_OUT_OF_GAS

• **CODESTORE_OUT_OF_GAS** = `"code store out of gas"`

#### Defined in

[exceptions.ts:3](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/evm/src/exceptions.ts#L3)

---

### CREATE_COLLISION

• **CREATE_COLLISION** = `"create collision"`

#### Defined in

[exceptions.ts:13](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/evm/src/exceptions.ts#L13)

---

### INITCODE_SIZE_VIOLATION

• **INITCODE_SIZE_VIOLATION** = `"initcode exceeds max initcode size"`

#### Defined in

[exceptions.ts:23](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/evm/src/exceptions.ts#L23)

---

### INSUFFICIENT_BALANCE

• **INSUFFICIENT_BALANCE** = `"insufficient balance"`

#### Defined in

[exceptions.ts:17](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/evm/src/exceptions.ts#L17)

---

### INTERNAL_ERROR

• **INTERNAL_ERROR** = `"internal error"`

#### Defined in

[exceptions.ts:12](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/evm/src/exceptions.ts#L12)

---

### INVALID_BEGINSUB

• **INVALID_BEGINSUB** = `"invalid BEGINSUB"`

#### Defined in

[exceptions.ts:18](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/evm/src/exceptions.ts#L18)

---

### INVALID_BYTECODE_RESULT

• **INVALID_BYTECODE_RESULT** = `"invalid bytecode deployed"`

#### Defined in

[exceptions.ts:21](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/evm/src/exceptions.ts#L21)

---

### INVALID_COMMITMENT

• **INVALID_COMMITMENT** = `"kzg commitment does not match versioned hash"`

#### Defined in

[exceptions.ts:37](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/evm/src/exceptions.ts#L37)

---

### INVALID_EOF_FORMAT

• **INVALID_EOF_FORMAT** = `"invalid EOF format"`

#### Defined in

[exceptions.ts:22](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/evm/src/exceptions.ts#L22)

---

### INVALID_INPUTS

• **INVALID_INPUTS** = `"kzg inputs invalid"`

#### Defined in

[exceptions.ts:38](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/evm/src/exceptions.ts#L38)

---

### INVALID_INPUT_LENGTH

• **INVALID_INPUT_LENGTH** = `"invalid input length"`

#### Defined in

[exceptions.ts:24](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/evm/src/exceptions.ts#L24)

---

### INVALID_JUMP

• **INVALID_JUMP** = `"invalid JUMP"`

#### Defined in

[exceptions.ts:7](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/evm/src/exceptions.ts#L7)

---

### INVALID_JUMPSUB

• **INVALID_JUMPSUB** = `"invalid JUMPSUB"`

#### Defined in

[exceptions.ts:20](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/evm/src/exceptions.ts#L20)

---

### INVALID_OPCODE

• **INVALID_OPCODE** = `"invalid opcode"`

#### Defined in

[exceptions.ts:8](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/evm/src/exceptions.ts#L8)

---

### INVALID_PROOF

• **INVALID_PROOF** = `"kzg proof invalid"`

#### Defined in

[exceptions.ts:39](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/evm/src/exceptions.ts#L39)

---

### INVALID_RETURNSUB

• **INVALID_RETURNSUB** = `"invalid RETURNSUB"`

#### Defined in

[exceptions.ts:19](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/evm/src/exceptions.ts#L19)

---

### OUT_OF_GAS

• **OUT_OF_GAS** = `"out of gas"`

#### Defined in

[exceptions.ts:2](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/evm/src/exceptions.ts#L2)

---

### OUT_OF_RANGE

• **OUT_OF_RANGE** = `"value out of range"`

#### Defined in

[exceptions.ts:9](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/evm/src/exceptions.ts#L9)

---

### REFUND_EXHAUSTED

• **REFUND_EXHAUSTED** = `"refund exhausted"`

#### Defined in

[exceptions.ts:15](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/evm/src/exceptions.ts#L15)

---

### REVERT

• **REVERT** = `"revert"`

#### Defined in

[exceptions.ts:10](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/evm/src/exceptions.ts#L10)

---

### STACK_OVERFLOW

• **STACK_OVERFLOW** = `"stack overflow"`

#### Defined in

[exceptions.ts:6](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/evm/src/exceptions.ts#L6)

---

### STACK_UNDERFLOW

• **STACK_UNDERFLOW** = `"stack underflow"`

#### Defined in

[exceptions.ts:5](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/evm/src/exceptions.ts#L5)

---

### STATIC_STATE_CHANGE

• **STATIC_STATE_CHANGE** = `"static state change"`

#### Defined in

[exceptions.ts:11](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/evm/src/exceptions.ts#L11)

---

### STOP

• **STOP** = `"stop"`

#### Defined in

[exceptions.ts:14](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/evm/src/exceptions.ts#L14)

---

### VALUE_OVERFLOW

• **VALUE_OVERFLOW** = `"value overflow"`

#### Defined in

[exceptions.ts:16](https://github.com/ethereumjs/ethereumjs-monorepo/blob/master/packages/evm/src/exceptions.ts#L16)
