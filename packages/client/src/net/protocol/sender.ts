import { EthereumJSErrorWithoutCode } from '@ethereumjs/util';
import { EventEmitter } from 'eventemitter3';

/**
 * Base class for transport specific message sender/receiver. Subclasses should
 * emit a message event when the sender receives a new message, and they should
 * emit a status event when the sender receives a handshake status message
 * @emits message
 * @emits status
 * @memberof module:net/protocol
 */
export class Sender extends EventEmitter {
  private _status: unknown;

  constructor() {
    super();
    this._status = null;
  }

  get status(): unknown {
    return this._status;
  }

  set status(status: unknown) {
    this._status = status;
    this.emit('status', status);
  }

  /**
   * Send a status to peer
   * @param status
   */
  sendStatus(_status: unknown) {
    throw EthereumJSErrorWithoutCode('Unimplemented');
  }

  /**
   * Send a message to peer
   * @param code message code
   * @param rlpEncodedData rlp encoded message payload
   */
  sendMessage(_code: number, _rlpEncodedData: unknown[] | Uint8Array) {
    throw EthereumJSErrorWithoutCode('Unimplemented');
  }
}
